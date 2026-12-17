// For maintainers: points every activity tag at the commit whose `Activity:` trailer names it.
//
// Usage: node scripts/retag.mts            move the tags to match the trailers
//        node scripts/retag.mts --check    only report the tags that do not match
//
// Rebasing makes new commits, which leaves the tags on the old ones. Each commit that starts
// an activity, or ends a chapter, carries a trailer such as `Activity: ch04.3`, and rebasing
// keeps it. This script creates or moves each tag to match the trailers on the current branch,
// and deletes any activity tag that no trailer names. See MAINTAINING.md.

import { execFileSync } from "node:child_process";

/** The form of an activity tag, such as `ch04.3` or `ch04.end`. */
const TAG = /^ch\d{2}\.(\d+|end)$/;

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
 * Reads the `Activity:` trailers on every commit of the current branch.
 * @returns {Map<string, string>} Each activity tag, mapped to the commit that names it.
 * @throws {Error} When a trailer is not an activity tag, or two commits name the same activity.
 */
function trailerTags(): Map<string, string> {
	const log = git(["log", "--format=%H %(trailers:key=Activity,valueonly,separator=%x20)"]);
	const tags = new Map<string, string>();
	for (const line of log.split("\n")) {
		const [commit, ...names] = line.trim().split(/\s+/);
		for (const name of names) {
			if (!TAG.test(name)) {
				throw new Error(`Commit ${commit.slice(0, 7)} has the trailer "Activity: ${name}", which is not an activity.`);
			}
			const other = tags.get(name);
			if (other !== undefined) {
				throw new Error(`Commits ${other.slice(0, 7)} and ${commit.slice(0, 7)} both start ${name}.`);
			}
			tags.set(name, commit);
		}
	}
	return tags;
}

/**
 * Moves, creates, and deletes tags to match the trailers, and reports each change.
 * With `--check`, only reports what would change, and fails if anything would.
 */
function main(): void {
	const checkOnly = process.argv.includes("--check");
	const wanted = trailerTags();
	const existing = git(["tag", "--list", "ch*"])
		.split("\n")
		.filter((tag) => TAG.test(tag));
	let changes = 0;

	for (const [tag, commit] of wanted) {
		const current = existing.includes(tag) ? git(["rev-list", "-n", "1", tag]) : undefined;
		if (current !== commit) {
			if (!checkOnly) {
				git(["tag", "--force", tag, commit]);
			}
			console.log(`${current === undefined ? "New" : "Moved"}: ${tag}`);
			changes++;
		}
	}
	for (const tag of existing) {
		if (!wanted.has(tag)) {
			if (!checkOnly) {
				git(["tag", "--delete", tag]);
			}
			console.log(`Named by no commit${checkOnly ? "" : ", so deleted"}: ${tag}`);
			changes++;
		}
	}
	if (changes === 0) {
		console.log("Every tag matches its trailer.");
	} else if (checkOnly) {
		console.log(`${changes} tags do not match their trailers. Run node scripts/retag.mts to fix them.`);
		process.exitCode = 1;
	} else {
		console.log(`${changes} tags changed. Push them with --force.`);
	}
}

try {
	main();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
