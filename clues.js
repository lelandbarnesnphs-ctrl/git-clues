// Each example doubles as a test case. Use distinctive phrases from the error.
const clues = [
  {
    category: "Sync",
    title: "Your push would leave out remote commits",
    example: "! [rejected] main -> main (non-fast-forward)",
    match: ["(non-fast-forward)", "(fetch first)", "non-fast-forward updates were rejected"],
    why: "The remote branch has commits that your push would remove from its history. Someone else may have pushed, or you may have rewritten a local commit.",
    check: "git branch -vv",
    next: "Confirm the branch and its upstream. Fetch from that remote, then compare the two histories. Integrate the remote work using your team's merge or rebase process before pushing again. Avoid forcing the push.",
    docs: "https://docs.github.com/en/get-started/using-git/dealing-with-non-fast-forward-errors"
  },
  {
    category: "Files",
    title: "A file has a merge conflict",
    example: "CONFLICT (content): Merge conflict in README.md",
    match: ["merge conflict in", "automatic merge failed", "you have unmerged files", "you have unmerged paths"],
    why: "Git could not combine every change automatically. The operation is paused so you can decide what the final files should contain.",
    check: "git status",
    next: "Review the unmerged paths. For a text conflict, edit each marked section into the version you want and remove the conflict markers. Test the result, stage only the resolved files, then follow the continuation instructions in git status.",
    docs: "https://git-scm.com/docs/git-merge"
  },
  {
    category: "Setup",
    title: "The server rejected SSH authentication",
    example: "git@github.com: Permission denied (publickey).",
    match: ["permission denied (publickey"],
    why: "The SSH server did not accept a key for the requested account. The wrong host, account, or key can cause this.",
    check: "ssh-add -l",
    next: "Compare the agent's key fingerprints with the public key on the hosting account. If the agent lists no identities, check how your SSH client loads keys. Verify the username and host in the remote URL. Keep private keys private.",
    docs: "https://docs.github.com/en/authentication/troubleshooting-ssh/error-permission-denied-publickey"
  },
  {
    category: "Branches",
    title: "Your branch has no upstream",
    example: "fatal: The current branch main has no upstream branch.",
    match: ["has no upstream branch", "there is no tracking information for the current branch"],
    why: "The current branch has no default remote branch for Git to pull from or push to.",
    check: "git branch -avv",
    next: "If the remote branch exists, link it with git branch --set-upstream-to=origin/main. To publish a new branch, use git push -u origin main. Replace origin and main with the intended remote and branch before running either command.",
    docs: "https://git-scm.com/docs/git-branch"
  },
  {
    category: "Setup",
    title: "Git cannot find a repository here",
    example: "fatal: not a git repository (or any of the parent directories): .git",
    match: ["not a git repository"],
    why: "Git could not find repository metadata in the current location. This often happens one folder above a clone or inside a downloaded ZIP.",
    check: "pwd",
    next: "Check the printed path. In Windows Command Prompt, use cd with no arguments instead. Enter the cloned project directory and try git status. If you downloaded a ZIP, clone the repository separately to get its history.",
    docs: "https://git-scm.com/docs/git-clone"
  },
  {
    category: "Sync",
    title: "The push source does not exist locally",
    example: "error: src refspec main does not match any",
    match: ["src refspec * does not match any"],
    why: "Git cannot resolve the source name in your push. You may have typed a different branch name, or this repository may have no commits yet.",
    check: "git status --short --branch",
    next: "Compare the branch name with your push command. If the status says there are no commits yet, review and stage the intended files, make the first commit, then push the actual branch name.",
    docs: "https://git-scm.com/docs/git-push"
  },
  {
    category: "Files",
    title: "Local edits would be overwritten",
    example: "error: Your local changes to the following files would be overwritten by checkout:",
    match: ["your local changes to the following files would be overwritten", "would be overwritten by merge. cannot merge"],
    why: "Switching branches or merging would replace files you have edited. Git stopped to preserve those changes.",
    check: "git status --short",
    next: "Inspect unstaged edits with git diff and staged edits with git diff --cached. Save the changes in a commit or a named stash before retrying. If you stash them, remember to reapply and verify them later.",
    docs: "https://git-scm.com/docs/git-stash"
  },
  {
    category: "Branches",
    title: "HEAD points directly to a commit",
    example: "You are in 'detached HEAD' state.",
    match: ["detached head", "head detached at", "head detached from", "you are not currently on a branch"],
    why: "You are viewing a commit without a local branch following your work. This is fine for inspection. New commits here can become hard to find after you switch away.",
    check: "git status --branch",
    next: "To keep new commits, create a branch at the current commit before leaving, for example with git switch -c keep-work. If you were only looking around, check for edits and switch back to the branch you want.",
    docs: "https://git-scm.com/docs/git-switch"
  },
  {
    category: "Setup",
    title: "Git needs a commit identity",
    example: "Author identity unknown",
    match: ["author identity unknown", "committer identity unknown", "unable to auto-detect email address", "please tell me who you are"],
    why: "Git needs a name and email address to record in a commit. Signing into a Git hosting service does not automatically configure these values.",
    check: "git config --get user.name",
    next: "From the project folder, set the missing values with git config user.name \"Your Name\" and git config user.email \"you@example.com\". Use an address you are comfortable including in public commits, such as your host's no-reply address.",
    docs: "https://git-scm.com/docs/git-config"
  },
  {
    category: "Sync",
    title: "That remote name is already taken",
    example: "error: remote origin already exists.",
    match: ["remote * already exists"],
    why: "The repository already has a remote with this name. Cloning normally creates one called origin.",
    check: "git remote -v",
    next: "If the URL is correct, use the existing remote. To keep both destinations, add the new one under a different name. To correct an existing destination, use git remote set-url with the verified name and URL. Keep any credentials in the output private.",
    docs: "https://git-scm.com/docs/git-remote"
  },
  {
    category: "Files",
    title: "Git cannot match a path or branch name",
    example: "error: pathspec 'notes.txt' did not match any file(s) known to git",
    match: ["did not match any file(s) known to git", "did not match any files"],
    why: "Git could not find what you named. The argument might be a file path, a pattern, or a branch name depending on the command.",
    check: "git status --short --branch",
    next: "Check the spelling, capitalization, and current directory. Use git ls-files to find tracked paths or git branch -a to see known branches. Quote paths containing spaces.",
    docs: "https://git-scm.com/docs/gitglossary#def_pathspec"
  },
  {
    category: "Branches",
    title: "That local branch already exists",
    example: "fatal: a branch named 'feature' already exists",
    match: ["a branch named * already exists"],
    why: "You asked Git to create a branch with a name that is already in use.",
    check: "git branch -vv",
    next: "Check the commit on the existing branch. If that is the branch you want, switch to it without the creation flag, for example with git switch feature. Otherwise choose a fresh name.",
    docs: "https://git-scm.com/docs/git-switch"
  },
  {
    category: "Setup",
    title: "The clone destination contains files",
    example: "fatal: destination path 'project' already exists and is not an empty directory.",
    match: ["already exists and is not an empty directory"],
    why: "Cloning into this location could mix the new checkout with files already on disk.",
    check: "git -C project status",
    next: "Substitute the folder from the error for project. If it is the clone you wanted, work from that folder. Otherwise choose a fresh destination with git clone URL NEW_FOLDER and leave the old contents intact.",
    docs: "https://git-scm.com/docs/git-clone"
  },
  {
    category: "Sync",
    title: "Pull needs a strategy for diverging histories",
    example: "fatal: Need to specify how to reconcile divergent branches.",
    match: ["how to reconcile divergent branches", "you have divergent branches"],
    why: "Your branch and its upstream each have commits that the other lacks. A fast-forward alone cannot join them.",
    check: "git log --oneline --left-right \"HEAD...@{upstream}\"",
    next: "Check which commits are local and which came from upstream. With a clean working tree, follow the project convention for merging or rebasing. Rebase rewrites local commit IDs, so check with collaborators before rebasing shared work.",
    docs: "https://git-scm.com/docs/git-pull"
  },
  {
    category: "Files",
    title: "An untracked file is in the way",
    example: "error: The following untracked working tree files would be overwritten by merge:",
    match: ["untracked working tree files would be overwritten", "untracked working tree file would be overwritten"],
    why: "The incoming version wants to write a path that already contains an untracked local file. Git has no recorded version of your copy.",
    check: "git status --untracked-files=all",
    next: "Back up the listed files outside the repository and verify the backup. Move the originals out of the way or commit them if they belong in the project. Retry, then compare the incoming files with the copies you saved.",
    docs: "https://git-scm.com/docs/git-status"
  },
  {
    category: "Branches",
    title: "Two histories have no common ancestor",
    example: "fatal: refusing to merge unrelated histories",
    match: ["refusing to merge unrelated histories"],
    why: "Git cannot find a shared starting commit. A common cause is creating a local repository and independently initializing the remote with a README.",
    check: "git log --graph --oneline --decorate --all -n 24",
    next: "Confirm the remote URL, branch names, and whether the clone has limited history. If the remote is the intended base, a fresh clone in a separate folder lets you copy in the files you need while preserving the original repository.",
    docs: "https://git-scm.com/docs/git-merge"
  }
];

if (typeof module !== "undefined") module.exports = clues;
