const test = require("node:test");
const assert = require("node:assert/strict");
const { standupDigest, sampleUpdates } = require("./model.js");

test("digest separates work from dependencies", () => {
  const data = standupDigest(sampleUpdates());
  assert.deepEqual(
    data.blocked.map((row) => row.name),
    ["Jo", "Kai"],
  );
  assert.equal(data.rows[1].blocker, "");
});
test("duplicate names and malformed lines stay visible as warnings", () => {
  const data = standupDigest(
    "Jo|Finished|Review|-\njo|Other|Write|-\nAri|Three|Fields\nKai|Task|Day|",
  );
  assert.equal(data.rows.length, 1);
  assert.equal(data.issues.length, 3);
  assert.match(data.issues[0], /line 2/);
});
test("empty and untrusted text remains plain data", () => {
  assert.equal(standupDigest("").rows.length, 0);
  assert.equal(standupDigest("Ari|Task|Today|<sample>").blocked[0].blocker, "<sample>");
  assert.throws(() => standupDigest(null));
});
