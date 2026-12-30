// Plain text only. An asterisk within a pattern stands for a variable name.
function normalize(text) {
  return text.replace(/\x1b\[[0-9;]*m/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

function findClues(entries, input) {
  const query = normalize(input);
  if (!query) return { kind: "browse", items: entries };

  const lines = input.split(/\r?\n/).map(normalize);
  const hits = entries.filter(entry => entry.match.some(phrase => {
    const [before, after] = normalize(phrase).split("*");
    if (!after) return query.includes(before);
    return lines.some(line => {
      const start = line.indexOf(before);
      return start >= 0 && line.includes(after, start + before.length + 1);
    });
  }));
  if (hits.length) return { kind: "match", items: hits };

  // Don't treat an unrecognized log as a bag of weak keyword matches.
  const words = [...new Set(query.split(" "))];
  if (words.length > 8) return { kind: "search", items: [] };
  const items = entries.filter(entry => {
    const index = normalize([entry.category, entry.title, entry.example,
      entry.why, entry.check, ...entry.match].join(" "));
    return words.every(word => index.includes(word));
  });
  return { kind: "search", items };
}

if (typeof module !== "undefined") module.exports = { findClues, normalize };
