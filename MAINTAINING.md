# Maintaining the companion code

This guide is for the people who write and fix the activities. To work through the activities, see the [README](README.md).

## How the code is organized

The history of `main` is the only copy of the activities. Each commit is one state of the shop, so a fix made in an early commit carries forward to every later one when you rebase.

- **Two commits per activity.** One commit sets up an activity's starting code, and the next adds its solution. When the solution to one activity is also the starting code for the next, one commit does both.
- **Trailers name the activities.** The commit that starts an activity ends its message with a trailer such as `Activity: ch04.3`. The last commit of a chapter has `Activity: ch04.end`. Rebasing keeps trailers, so `scripts/retag.mts` can always put the tags back on the right commits. Don't move tags by hand.
- **Everything outside `src`, `test`, and `activities` is the same at every commit.** Students run `pnpm goto` from whatever activity they're on, so `scripts/goto.mts`, the README, and the config files have to match everywhere. To change one of them, change the first commit (see [Fix an earlier activity](#fix-an-earlier-activity)).
- **Later activities never depend on extensions.** In each chapter, activities 1 to 3 are core and activities 4 and 5 are extensions. Students may skip extensions, so later code can't rely on what they add.

The GitHub workflow in `.github/workflows/check.yml` runs on every push to `main`. It checks that:

- every commit builds and lints without errors;
- every commit that doesn't start an activity passes all its tests;
- the files outside `src`, `test`, and `activities` are the same at every commit;
- the tags match the trailers.

## Set up the code

Before you begin, install Node 24 LTS and VS Code.

1. Open VS Code, then choose Terminal > New Terminal.
2. Turn on the version of pnpm that the code uses:

   ```
   corepack enable
   ```

3. Copy the code with all its tags, then go to its folder:

   ```
   git clone https://github.com/ubccpsc/210-textbook-activities.git
   cd 210-textbook-activities
   ```

4. Install the packages the code needs:

   ```
   pnpm install
   ```

## Add a chapter

Start on `main`, which is the previous chapter's end.

1. Write the starting code for activity 1, including the chapter's instructions in `activities/chNN.md`. Follow the existing activity files: a short introduction, one `##` heading per activity labelled core or extension, numbered steps, and a **Done when** line. Give one test that fails until the student finishes the activity.
2. Commit the starting code with a trailer that names the activity:

   ```
   git add --all
   git commit --message "Ch05 activity 1: price a sundae" --trailer "Activity: ch05.1"
   ```

3. Write the solution, then commit it:

   ```
   git add --all
   git commit --message "Ch05 activity 1 solution"
   ```

4. Repeat for each activity. Give the last solution the trailer `Activity: ch05.end`.
5. [Check, tag, and push](#check-tag-and-push) the chapter.

## Fix an earlier activity

You fix an activity by changing the commit where the mistake starts, and letting git carry the fix through every later commit. For example, to fix a mistake that first appears in ch02.3:

1. Start a rebase from just before the activity:

   ```
   git rebase --interactive --exec "pnpm --silent build && pnpm --silent lint" ch02.3~1
   ```

   To change a file outside `src`, `test`, and `activities`, use `--root` in place of `ch02.3~1`, and edit the first commit.

2. In the list of commits that opens, change `pick` to `edit` on the commit to fix, then save and close the file.
3. Make the fix, then amend the commit:

   ```
   git add --all
   git commit --amend --no-edit
   ```

4. Continue the rebase:

   ```
   git rebase --continue
   ```

   Git replays each later commit on top of your fix, then builds and lints it.

5. If the rebase stops, fix the commit it stopped at, then enter `git rebase --continue` again:
   - **A conflict:** a later commit changed the same lines as your fix. Edit the files git lists so that they keep both changes, then enter `git add --all`.
   - **A failed build or lint:** your fix broke a later commit. Fix that commit, then enter `git add --all` and `git commit --amend --no-edit`.

6. [Check, tag, and push](#check-tag-and-push), checking from the activity you fixed.

To give up on a rebase and go back to where you started, enter `git rebase --abort`.

## Check, tag, and push

1. Check the commits. To check only the commits after an activity, add its tag:

   ```
   node scripts/check.mts ch02.3~1
   ```

   With no tag, it checks every commit, which takes several minutes.

2. Move the tags to match the trailers:

   ```
   node scripts/retag.mts
   ```

3. Push `main` and the tags together:

   ```
   git push --atomic --force --prune origin main "refs/tags/ch*:refs/tags/ch*"
   ```

   `--force` replaces the old history, and `--prune` deletes any tag that no longer exists.

## What students see after a fix

- Students who go to an activity after the fix get it: `pnpm goto` fetches the moved tags first.
- Students who already started the activity keep their own branch, without the fix. To get it, they can start the activity over with `pnpm goto ch02.3 --fresh`, which keeps their earlier work on a branch named `saved/ch02.3`.
- Anything built from an earlier copy of this repository, such as a workspace image, keeps that copy until it's rebuilt.
