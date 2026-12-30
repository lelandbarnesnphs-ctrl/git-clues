# Git Clues

Paste a Git error to find out what happened, what to check first, and how to proceed without losing work. The guide runs in your browser, even offline.

**[Download the ZIP](https://github.com/lelandbarnesnphs-ctrl/git-clues/archive/refs/heads/main.zip)**, extract the folder, then open **`index.html`**. No install or local server required.

## Try it

Paste this example or click **Try an example** in the app.

```text
fatal: The current branch feature/docs has no upstream branch.
```

Git Clues recognizes the message even if the branch is named something else. It suggests `git branch -avv` to see your local and remote branches, then explains how to link an existing branch or publish a new one.

## How it works

- Paste a whole log or search by keyword. A log can match several entries.
- Browse by **Files**, **Branches**, **Setup**, or **Sync**. Press Escape in the input to start over.
- The page compares text with a small set of English error phrases. It never executes commands, sends your input anywhere, or stores a history. External documentation opens only when you follow a link.

Each result describes a possible cause. Read the first check and verify that it applies to your repository before making changes. Keep private URLs, tokens and other sensitive details out of public issues.

## Add an error you have solved

Each entry lives in [clues.js](clues.js). Its example is also a test. The [contributor guide](CONTRIBUTING.md) walks through a one-file change.

Have Node.js 20 or newer? Run `node --test` from this folder. No packages to install.

[MIT license](LICENSE)
