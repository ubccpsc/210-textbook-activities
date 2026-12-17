// Goes to an activity: back to your own work on it if you have started it, or to its starting code if not.
//
// Usage: pnpm goto <activity>          for example `pnpm goto ch04.3`
//        pnpm goto <activity> --fresh  start the activity over from its starting code
//        pnpm goto                     list the activities, and ask which one to go to
//
// Tag `chNN.A` is the starting code for activity A of chapter NN, and `chNN.end` is the
// chapter with every activity done. Each activity you go to gets its own branch, `work/chNN.A`.
// Before leaving a branch, goto commits your changes to it, so nothing is lost and going
// back to an activity brings back your work.

import { execFileSync } from "node:child_process";
import { createInterface } from "node:readline/promises";

/** The form of an activity tag, such as `ch04.3` or `ch04.end`. */
const TAG = /^ch\d{2}\.(\d+|end)$/;

/** The start of the name of every branch that holds work on one activity. */
const WORK_PREFIX = "work/";

/**
 * Runs git and returns what it prints.
 * @param {string[]} args The arguments to git.
 * @returns {string} Git's output, without the trailing newline.
 * @throws {Error} When git exits with an error.
 */
function git(args: string[]): string {
	return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

/**
 * Says whether git knows who you are, so it can make a commit.
 * @returns {boolean} True if `user.email` is set.
 */
function hasIdentity(): boolean {
	try {
		return git(["config", "user.email"]).length > 0;
	} catch {
		// git config exits with an error when the setting is missing.
		return false;
	}
}

/**
 * Commits all of your changes, including new files, to the current branch.
 * @param {string} message The commit message.
 */
function commitAll(message: string): void {
	git(["add", "--all"]);
	// A workspace may have no git identity set; give the commit one so it never fails.
	const identity = hasIdentity() ? [] : ["-c", "user.name=CPSC 210 Student", "-c", "user.email=student@cpsc210.invalid"];
	git([...identity, "commit", "--quiet", "--message", message]);
}

/**
 * Fetches the latest activity tags from GitHub, so an activity that was fixed after this
 * copy was made comes down too. Carries on with the local tags if GitHub cannot be reached.
 */
function fetchTags(): void {
	try {
		// GIT_TERMINAL_PROMPT=0 makes git fail instead of asking for a password, and the timeout
		// stops a slow network from holding up the switch.
		execFileSync("git", ["fetch", "--quiet", "--tags", "--force", "origin"], {
			stdio: "ignore",
			timeout: 10_000,
			env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
		});
	} catch {
		console.log("Could not reach GitHub, so using the activities already in this folder.");
	}
}

/**
 * Lists the activity tags in this repository, in chapter and activity order.
 * @returns {string[]} Every tag of the form `chNN.A` or `chNN.end`.
 */
function activityTags(): string[] {
	const tags = git(["tag", "--list", "ch*"])
		.split("\n")
		.filter((tag) => TAG.test(tag));
	return tags.sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

/**
 * Lists the branches whose names start with a prefix.
 * @param {string} prefix The start of the names, such as `work/`.
 * @returns {Set<string>} The names of the branches.
 */
function branchesStartingWith(prefix: string): Set<string> {
	return new Set(git(["branch", "--list", `${prefix}*`, "--format=%(refname:short)"]).split("\n"));
}

/**
 * Picks a branch name that is not taken yet.
 * @param {string} name The name to use if it is free, such as `saved/ch04.3`.
 * @returns {string} The name, with `-2`, `-3`, and so on added if it is taken.
 */
function freeBranchName(name: string): string {
	const taken = branchesStartingWith(name);
	let free = name;
	for (let n = 2; taken.has(free); n++) {
		free = `${name}-${n}`;
	}
	return free;
}

/**
 * Gives the branch you are on.
 * @returns {string} The branch's name, or an empty string if you are not on a branch.
 */
function currentBranch(): string {
	return git(["branch", "--show-current"]);
}

/**
 * Says whether your current commit holds work of your own: commits that no activity tag includes.
 * @returns {boolean} True if the current commit is not part of any activity.
 */
function hasOwnCommits(): boolean {
	return git(["tag", "--list", "ch*", "--contains", "HEAD"]).length === 0;
}

/**
 * Saves your work before going to another activity. Work on an activity's branch is committed
 * to that branch. Work anywhere else is committed to a new branch, `saved/before-<tag>`.
 * @param {string} tag The activity being gone to, for naming the new branch.
 */
function saveWork(tag: string): void {
	const branch = currentBranch();
	const changed = git(["status", "--porcelain"]).length > 0;
	if (branch.startsWith(WORK_PREFIX)) {
		if (changed) {
			commitAll(`My work on ${branch.slice(WORK_PREFIX.length)}`);
		}
		return;
	}
	if (changed || hasOwnCommits()) {
		const saved = freeBranchName(`saved/before-${tag}`);
		git(["switch", "--quiet", "--create", saved]);
		if (changed) {
			commitAll(`My work before going to ${tag}`);
		}
		console.log(`Your work is saved on the branch ${saved}. To go back to it, enter: git switch ${saved}`);
	}
}

/**
 * Goes to an activity's branch, creating it from the activity's starting code if needed.
 * @param {string} tag The activity to go to, such as `ch04.3`.
 * @param {boolean} fresh Whether to start the activity over, even if you have started it before.
 * @param {string[]} tags Every activity tag.
 * @throws {Error} When the activity does not exist.
 */
function goTo(tag: string, fresh: boolean, tags: string[]): void {
	if (!tags.includes(tag)) {
		const chapter = tag.slice(0, 4);
		const known = tags.filter((t) => t.startsWith(chapter));
		const hint = known.length > 0 ? ` The activities in ${chapter} are ${known.join(", ")}.` : "";
		throw new Error(`There is no activity ${tag}.${hint}`);
	}

	saveWork(tag);
	const branch = `${WORK_PREFIX}${tag}`;
	const started = branchesStartingWith(branch).has(branch);

	if (started && !fresh) {
		if (currentBranch() !== branch) {
			git(["switch", "--quiet", branch]);
		}
		console.log(`You are back at your work on ${tag}, on the branch ${branch}.`);
		return;
	}
	if (started) {
		const saved = freeBranchName(`saved/${tag}`);
		git(["branch", "--move", branch, saved]);
		console.log(`Your earlier work on ${tag} is saved on the branch ${saved}.`);
	}
	git(["switch", "--quiet", "--create", branch, tag]);
	console.log(`You are at the start of ${tag}, on the branch ${branch}.`);
}

/**
 * Prints the activities, one line per chapter, marking each one you have started.
 * @param {string[]} tags Every activity tag.
 */
function listActivities(tags: string[]): void {
	if (tags.length === 0) {
		console.log("There are no activities yet.");
		return;
	}
	const started = branchesStartingWith(WORK_PREFIX);
	const chapters = new Map<string, string[]>();
	for (const tag of tags) {
		const chapter = tag.slice(0, 4);
		const shown = started.has(`${WORK_PREFIX}${tag}`) ? `${tag}*` : tag;
		chapters.set(chapter, [...(chapters.get(chapter) ?? []), shown]);
	}
	for (const activities of chapters.values()) {
		console.log(`  ${activities.join("  ")}`);
	}
	if (tags.some((tag) => started.has(`${WORK_PREFIX}${tag}`))) {
		console.log("* You have started this activity.");
	}
	const branch = currentBranch();
	if (branch.startsWith(WORK_PREFIX)) {
		console.log(`You are at ${branch.slice(WORK_PREFIX.length)}.`);
	}
}

/**
 * Asks which activity to go to, when goto runs in a terminal someone can type in.
 * @returns {Promise<string | undefined>} The activity entered, or undefined if none was.
 */
async function askForActivity(): Promise<string | undefined> {
	if (!process.stdin.isTTY) {
		return undefined;
	}
	const prompt = createInterface({ input: process.stdin, output: process.stdout });
	const answer = (await prompt.question("Enter an activity, such as ch01.2, or leave it blank to cancel: ")).trim();
	prompt.close();
	return answer.length > 0 ? answer : undefined;
}

/**
 * Reads the activity from the command line and goes to it, or lists the activities and asks.
 */
async function main(): Promise<void> {
	const args = process.argv.slice(2);
	const fresh = args.includes("--fresh");
	const others = args.filter((arg) => arg !== "--fresh");
	if (others.length > 1 || others.some((arg) => arg.startsWith("-"))) {
		throw new Error("Usage: pnpm goto <activity> [--fresh], for example pnpm goto ch04.3");
	}

	fetchTags();
	const tags = activityTags();
	let tag: string | undefined = others[0];
	if (tag === undefined) {
		listActivities(tags);
		tag = await askForActivity();
		if (tag === undefined) {
			return;
		}
	}
	if (!TAG.test(tag)) {
		throw new Error(`${tag} is not an activity. Activities look like ch04.3 or ch04.end.`);
	}
	goTo(tag, fresh, tags);
}

try {
	await main();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
