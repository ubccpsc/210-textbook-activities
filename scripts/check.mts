// For maintainers: checks every commit of the current branch, as the GitHub workflow does on each push.
//
// Usage: node scripts/check.mts          check every commit from the first activity on
//        node scripts/check.mts <rev>    check only the commits after <rev>, such as ch04.1
//
// Every commit must build and lint without errors. Every commit that does not start an activity
// (a solution, or a chapter's end) must pass all its tests. A commit that starts an activity may
// fail tests, since its given tests fail until the student finishes the activity.
// Every file outside src/, test/, and activities/ must be the same at every commit as at the
// branch's last commit, so that students on any activity run the same scripts and settings.
// See MAINTAINING.md.

import { execFileSync } from "node:child_process";
import { mkdtempSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/** The folders whose files change from activity to activity; everything else stays the same. */
const ACTIVITY_FOLDERS = ["src", "test", "activities"];

/** A commit to check, with what its `Activity:` trailer says about it. */
type Commit = {
	/** The commit's full hash. */
	hash: string;
	/** The commit's subject line. */
	subject: string;
	/** True if the commit starts an activity, so its given tests may fail. */
	startsActivity: boolean;
	/** True if the commit has an `Activity:` trailer, naming a start or a chapter's end. */
	isActivity: boolean;
};

/**
 * Runs a command and returns what it prints.
 * @param {string} command The program to run.
 * @param {string[]} args Its arguments.
 * @param {string} cwd The folder to run it in.
 * @returns {string} Its output, without the trailing newline.
 * @throws {Error} When the command exits with an error; the error's `stdout` holds its output.
 */
function run(command: string, args: string[], cwd: string): string {
	// Vite warns about the config file on every run; the warning would bury real failures.
	const env = { ...process.env, VITE_CONFIG_NATIVE_IGNORE_WARNING: "true" };
	return execFileSync(command, args, { cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

/**
 * Lists the commits to check, oldest first: those after `since`, or else those from the first activity on.
 * @param {string} root The repository's top folder.
 * @param {string | undefined} since The commit to check after, or undefined to check from the first activity.
 * @returns {Commit[]} The commits, oldest first.
 */
function commitsToCheck(root: string, since: string | undefined): Commit[] {
	const range = since === undefined ? "HEAD" : `${since}..HEAD`;
	const format = "--format=%H%x00%s%x00%(trailers:key=Activity,valueonly,separator=%x20)";
	const log = run("git", ["log", "--reverse", format, range], root);
	const commits = log.split("\n").map((line): Commit => {
		const [hash, subject, trailer] = line.split("\0");
		const names = trailer.trim().split(/\s+/).filter((name) => name.length > 0);
		return {
			hash,
			subject,
			startsActivity: names.some((name) => !name.endsWith(".end")),
			isActivity: names.length > 0,
		};
	});
	if (since !== undefined) {
		return commits;
	}
	const first = commits.findIndex((commit) => commit.isActivity);
	return first === -1 ? [] : commits.slice(first);
}

/**
 * Runs one check, and records its output if it fails.
 * @param {string} name What the check is, for the report.
 * @param {string[]} args The pnpm script and its arguments.
 * @param {string} cwd The folder to run it in.
 * @returns {string | undefined} The failure report, or undefined if the check passed.
 */
function check(name: string, args: string[], cwd: string): string | undefined {
	try {
		run("pnpm", ["--silent", ...args], cwd);
		return undefined;
	} catch (error) {
		const output = error as { stdout?: string; stderr?: string };
		// Each stream gets its own tail, so warnings on one can't push the errors off the other.
		const tail = (text: string | undefined): string => (text ?? "").trim().split("\n").slice(-25).join("\n");
		return `${name} failed:\n${tail(output.stdout)}\n${tail(output.stderr)}`.trimEnd();
	}
}

/**
 * Checks one commit in the scratch worktree.
 * @param {Commit} commit The commit to check.
 * @param {string} root The repository's top folder.
 * @param {string} worktree The scratch worktree to check it out in.
 * @returns {string[]} The failure reports; empty if every check passed.
 */
function checkCommit(commit: Commit, root: string, worktree: string): string[] {
	const failures: string[] = [];
	const others = ACTIVITY_FOLDERS.map((folder) => `:(exclude)${folder}`);
	try {
		run("git", ["diff", "--quiet", commit.hash, "HEAD", "--", ".", ...others], root);
	} catch {
		const changed = run("git", ["diff", "--name-only", commit.hash, "HEAD", "--", ".", ...others], root);
		failures.push(`Files outside ${ACTIVITY_FOLDERS.join(", ")} differ from the last commit:\n${changed}`);
	}

	run("git", ["checkout", "--quiet", "--detach", commit.hash], worktree);
	run("git", ["clean", "-fdxq", "--exclude=node_modules"], worktree);
	const checks: [string, string[]][] = [
		["pnpm build", ["build"]],
		["pnpm lint", ["lint"]],
	];
	if (!commit.startsActivity) {
		checks.push(["pnpm test", ["test"]]);
	}
	for (const [name, args] of checks) {
		const failure = check(name, args, worktree);
		if (failure !== undefined) {
			failures.push(failure);
		}
	}
	return failures;
}

/**
 * Checks each commit in turn and reports the ones that fail.
 */
function main(): void {
	const root = run("git", ["rev-parse", "--show-toplevel"], process.cwd());
	const commits = commitsToCheck(root, process.argv[2]);
	const worktree = mkdtempSync(join(tmpdir(), "lecture-code-check-"));
	run("git", ["worktree", "add", "--quiet", "--detach", worktree, "HEAD"], root);
	symlinkSync(join(root, "node_modules"), join(worktree, "node_modules"));

	let failed = 0;
	try {
		for (const commit of commits) {
			const failures = checkCommit(commit, root, worktree);
			console.log(`${failures.length === 0 ? "ok  " : "FAIL"} ${commit.hash.slice(0, 7)} ${commit.subject}`);
			for (const failure of failures) {
				console.log(failure.replace(/^/gm, "     "));
			}
			if (failures.length > 0) {
				failed++;
			}
		}
	} finally {
		run("git", ["worktree", "remove", "--force", worktree], root);
	}
	console.log(failed === 0 ? `All ${commits.length} commits pass.` : `${failed} of ${commits.length} commits fail.`);
	if (failed > 0) {
		process.exitCode = 1;
	}
}

try {
	main();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
