# Add a clue

Start with a Git error you can reproduce. Check the [existing entries](clues.js) and open pull requests to avoid duplicating an explanation. If a slightly different message has the same fix, extend the existing entry.

## A first contribution

One useful addition would be a guide to an unfinished merge. Reproduce it in a temporary repository, then check how `git status` distinguishes pending conflicts from a merge that only needs its final commit. A sanitized example could be `fatal: You have not concluded your merge (MERGE_HEAD exists).`

1. Fork this project. Copy an object inside the array in `clues.js` and keep the commas between entries.
2. Choose **Files**, **Branches**, **Sync**, or **Setup**. Make the title explain the problem without repeating the error verbatim.
3. Include an actual error in `example`. Replace private names, email addresses and repository URLs. Use short, distinctive phrases in `match`. Matching ignores case and repeated spaces. A single `*` can stand for a variable part on one line, as in `remote * already exists`.
4. In `why`, explain the cause without assuming you know the user's intent. In `check`, give one read-only command. In `next`, describe how the result affects the decision. Avoid destructive shortcuts. Link to the relevant Git or GitHub reference in `docs`.
5. Open `index.html`, paste the example and verify that the correct entry opens. Try another name or file path too. Run `node --test` with Node.js 20+ if available.
6. In the pull request, explain how you reproduced the issue and what you tested. Keep the change focused on the problem you solved.

For improvements to matching, add a failing case to `clues.test.js` first. UI changes should still work when the page is opened directly from disk, with a keyboard and on a narrow screen.
