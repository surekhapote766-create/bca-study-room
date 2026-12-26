const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
global.window = global;
for (const file of ["core","math","computers","problem","management","english"]) require(path.join(root,"content",file + ".js"));
assert.equal(STUDY.subjects.length, 5);
assert.equal(STUDY.lessons.length, 30);
const keys = new Set();
let questions = 0;
for (const l of STUDY.lessons) {
  const key = l.subject + "/" + l.week;
  assert(!keys.has(key), "Duplicate " + key);
  keys.add(key);
  assert(STUDY.subjects.some(s => s.id === l.subject));
  assert(l.sections.length >= 3 && l.sections.every(s => s.length === 3 && s.every(Boolean)), "Invalid sections " + key);
  assert(l.questions.length >= 5, "Insufficient questions " + key);
  for (const q of l.questions) {
    assert(q.length === 5 && q.every(Boolean), "Invalid question " + key);
    assert.equal(new Set(q.slice(1,4)).size, 3, "Duplicate choices " + key);
    questions++;
  }
  if ((l.subject === "math" && l.week >= 2) || (l.subject === "english" && l.week >= 2 && l.week <= 3)) {
    const folder = l.subject === "math" ? "Mathematics" : "Communicative English";
    for (const ext of ["pdf","pptx"]) assert(fs.existsSync(path.join(root,"assets",folder,"Week " + l.week + "." + ext)), "Missing slide " + key);
  }
}
for (const s of STUDY.subjects) for (let w = 1; w <= 6; w++) assert(keys.has(s.id + "/" + w));
console.log("Passed: 5 subjects, " + STUDY.lessons.length + " weekly units, " + questions + " questions and all slide files.");
