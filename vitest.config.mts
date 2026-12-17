import { execFile } from "node:child_process";
import { join } from "node:path";
import type {} from "vitest"; // needed for the ProvidedContext declaration below
import { defineConfig, type Plugin } from "vitest/config";

declare module "vitest" {
	export interface ProvidedContext {
		/** Compiler output if the type check failed, "" if it passed. */
		typeErrors: string;
	}
}

/** Runs tsc over the project; resolves to its error output, or "" if there are none. */
function typeCheck(root: string): Promise<string> {
	// Calling the binary directly is about 2s faster per run than going through npx.
	const tsc = join(root, "node_modules", ".bin", "tsc");
	return new Promise((resolve) => {
		execFile(tsc, ["--pretty", "false"], { cwd: root }, (error, stdout, stderr) => {
			resolve(error === null ? "" : `${stdout}${stderr}`.trim() || String(error));
		});
	});
}

// A setup file that exists only in this config. It fails every test file with the
// compiler output when the type check did not pass.
const GUARD_ID = "virtual:typecheck-guard";
const GUARD_CODE = `
import { beforeAll, inject } from "vitest";
beforeAll(() => {
	const typeErrors = inject("typeErrors");
	if (typeErrors !== "") {
		const error = new Error("Tests cannot run due to build failures, fix these then try again.\\n\\n" + typeErrors);
		error.stack = "";
		throw error;
	}
});
`;

/** Type-checks the project before every test run, so tests never run on code that does not build. */
function typeCheckBeforeTests(): Plugin {
	let guardPath = "";
	return {
		name: "typecheck-before-tests",
		configResolved(config) {
			// Vitest looks setup files up by absolute path.
			guardPath = join(config.root, GUARD_ID);
		},
		resolveId(id) {
			return id.endsWith(GUARD_ID) ? guardPath : undefined;
		},
		load(id) {
			return id === guardPath ? GUARD_CODE : undefined;
		},
		configureVitest({ project, vitest }) {
			const root = project.config.root;
			// Checked as each run starts. Not in onTestsRerun: that comes before Vitest
			// announces the run, so a second Play can spin forever.
			vitest.config.reporters.push({
				async onTestRunStart(specifications) {
					// A run with no tests, which Vitest starts whenever a file is saved.
					if (specifications.length === 0) return;
					project.provide("typeErrors", await typeCheck(root));
				},
			});
		},
	};
}

/** How often Vitest is asked again to stop, once Stop has been pressed. */
const STOP_RETRY_MS = 50;
/** A run requested this soon after Stop is stopped as well. */
const STOP_LINGER_MS = 250;
/** How long to keep asking after Stop, at most. */
const STOP_GIVE_UP_MS = 30_000;
/** The longest a requested run may take to begin. Its type check comes after that. */
const PREPARE_LIMIT_MS = 60_000;

/**
 * Makes Stop (and Ctrl+C) end a test run that is stuck, for example in an infinite loop.
 *
 * Vitest's first stop request only asks the test process to finish, which a stuck process
 * never does; a second request kills it. Vitest also drops a stop request that arrives
 * during the type check. So after Stop is pressed, the request is repeated until no run
 * is left. Pressing Play while an older run is still going ends that run first.
 */
function stopMeansStop(): Plugin {
	return {
		name: "stop-means-stop",
		configureVitest({ project, vitest }) {
			// When the latest run was requested; 0 once it has begun.
			let preparingSince = 0;
			// Runs that have begun and not ended, oldest first; a run begins with its type
			// check. False for a run with no tests, which Vitest starts whenever a file is saved.
			const runs: boolean[] = [];
			const runInFlight = () => runs.includes(true) || Date.now() - preparingSince < PREPARE_LIMIT_MS;

			let runsEnded = 0;
			const stopOnce = vitest.cancelCurrentRun.bind(vitest);

			project.onTestsRerun((specifications) => {
				if (specifications.length === 0) return;
				// Play is only offered when the Testing view believes nothing is running, so a
				// run still going here is one it lost track of. End it, or the new run waits forever.
				if (runs.includes(true)) {
					const ended = runsEnded;
					stopOnce("keyboard-input").catch(() => {});
					const again = setInterval(() => {
						if (runsEnded !== ended) clearInterval(again);
						else stopOnce("keyboard-input").catch(() => {});
					}, STOP_RETRY_MS);
				}
				preparingSince = Date.now();
			});
			vitest.config.reporters.push({
				onTestRunStart(specifications) {
					if (specifications.length > 0) preparingSince = 0;
					runs.push(specifications.length > 0);
				},
				onTestRunEnd() {
					runs.shift();
					runsEnded++;
				},
			});

			let pressedAt = 0;
			let retry: ReturnType<typeof setInterval> | undefined;
			vitest.cancelCurrentRun = (reason) => {
				pressedAt = Date.now();
				retry ??= setInterval(() => {
					const sincePress = Date.now() - pressedAt;
					if (runInFlight() && sincePress < STOP_GIVE_UP_MS) {
						stopOnce(reason).catch(() => {});
					} else if (sincePress > STOP_LINGER_MS) {
						clearInterval(retry);
						retry = undefined;
					}
				}, STOP_RETRY_MS);
				return stopOnce(reason);
			};
		},
	};
}

export default defineConfig({
	plugins: [typeCheckBeforeTests(), stopMeansStop()],
	// "localhost" does not resolve inside the PrairieLearn container.
	server: {
		host: "127.0.0.1",
	},
	test: {
		setupFiles: [GUARD_ID],
		// Tests live in test/ only; inline tests in src/ break coverage.
		include: ["test/**/*.{js,ts}"],
		// The workspace has little memory: run every test file in one process, one at a time.
		pool: "forks",
		maxWorkers: 1,
		fileParallelism: false,
		isolate: false,
		coverage: {
			provider: "v8",
			// Costly in memory, so only on request (`pnpm test:cover`, or Run with Coverage).
			enabled: false,
			include: ["src/**/*.{ts,tsx}"],
		},
	},
});
