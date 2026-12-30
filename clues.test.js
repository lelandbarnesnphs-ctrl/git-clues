const test = require("node:test");
const assert = require("node:assert/strict");
const clues = require("./clues");
const { findClues, normalize } = require("./match");

const lookup = input => findClues(clues, input);
for (const clue of clues) {
  test(clue.title, () => {
    for (const field of ["title", "example", "why", "check", "next", "docs"]) {
      assert.ok(clue[field]?.trim(), "Missing " + field);
    }
    assert.match(clue.category, /^(Branches|Setup|Sync|Files)$/);
    assert.match(clue.docs, /^https:\/\/(git-scm\.com|docs\.github\.com)\//);
    assert.ok(clue.match.length > 0);
    for (const phrase of clue.match) {
      assert.ok(normalize(phrase).length >= 8, "Use a distinctive error phrase");
      assert.ok(phrase.split("*").length <= 2, "Use at most one wildcard");
      assert.ok(phrase.split("*").every(part => part.trim()));
    }
    assert.deepEqual(lookup(clue.example), { kind: "match", items: [clue] });
    assert.deepEqual(lookup("log\r\n\x1b[31m" + clue.example.toUpperCase() + "\x1b[0m\r\n"), lookup(clue.example));
  });
}

test("remote and branch names vary without matching unrelated lines", () => {
  assert.deepEqual(lookup("error: remote ci-fork already exists."), lookup("error: remote origin already exists."));
  assert.deepEqual(lookup("error: src refspec topic/a does not match any"), lookup("error: src refspec main does not match any"));
  assert.equal(lookup("remote is fine\nbut something already exists").items.length, 0);
});

test("a multiline log finds each clue only once", () => {
  const text = "Automatic merge failed\nCONFLICT (content): Merge conflict in demo.txt\nAuthor identity unknown";
  assert.equal(lookup(text).items.length, 2);
});

test("empty input browses, keywords search, unknown messages stay unknown", () => {
  assert.deepEqual(lookup("  "), { kind: "browse", items: clues });
  assert.equal(lookup("merge conflict").kind, "search");
  assert.ok(lookup("merge conflict").items.some(c => c.example.includes("CONFLICT")));
  assert.equal(lookup("fatal: never-seen-before-message").items.length, 0);
});
