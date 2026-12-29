function sampleUpdates() {
  return "Jo | Tested sign-up | Fix the welcome page | Needs final copy\nAri | Reviewed the guide | Update screenshots | -\nKai | Built the checklist | Run the pilot | Waiting for test devices";
}
function standupDigest(text) {
  if (typeof text !== "string") throw new TypeError("Expected standup text.");
  const rows = [],
    issues = [];
  const names = new Set();
  text.split(/\r\n?|\n/u).forEach((line, i) => {
    if (!line.trim()) return;
    const values = line.split("|").map((value) => value.trim());
    if (values.length !== 4 || values.some((value) => !value)) {
      issues.push("Line " + (i + 1) + " needs four fields.");
      return;
    }
    const [name, done, next, dependency] = values;
    const key = name.toLowerCase();
    if (names.has(key)) {
      issues.push("Repeated name on line " + (i + 1) + ".");
      return;
    }
    names.add(key);
    rows.push({ name, done, next, blocker: dependency === "-" ? "" : dependency });
  });
  return { rows, issues, blocked: rows.filter((row) => row.blocker) };
}

if (typeof module !== "undefined") module.exports = { standupDigest, sampleUpdates };
