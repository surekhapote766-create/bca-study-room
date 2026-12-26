const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
function storage() {
  const data = new Map();
  return {getItem:k => data.get(k) || null, setItem:(k,v) => data.set(k,v)};
}
const handlers = {};
const main = {innerHTML:"", addEventListener:(name,fn) => handlers[name] = fn, querySelector:() => null, focus:() => {}};
const other = {addEventListener:() => {}};
const document = {
  getElementById:id => id === "main" ? main : other,
  querySelectorAll:() => [],
  querySelector:() => other
};
const location = {hash:"#/home",hostname:"example.test",search:""};
const localStorage = storage(), sessionStorage = storage();
const window = {addEventListener:(name,fn) => handlers[name] = fn, scrollTo:() => {}, CS50Lab:{stats:()=>({count:0,total:1})}};
const ctx = vm.createContext({window,document,location,localStorage,sessionStorage,URLSearchParams,console});
for (const f of ["core","math","computers","problem","management","english"]) {
  vm.runInContext(fs.readFileSync(path.join(root,"content",f + ".js"),"utf8"),ctx);
  ctx.STUDY = window.STUDY;
  ctx.registerCourse = window.registerCourse;
}
ctx.STUDY = window.STUDY;
ctx.registerCourse = window.registerCourse;
vm.runInContext(fs.readFileSync(path.join(root,"app.js"),"utf8"),ctx);
function navigate(hash) { location.hash = hash; handlers.hashchange(); }
function click(action) { handlers.click({target:{closest:() => ({dataset:{action}})}}); }
assert.match(main.innerHTML,/Learn one week/);
navigate("#/subjects");
assert.match(main.innerHTML,/Computer Essentials/);
for (const l of window.STUDY.lessons) {
  for (const page of ["lesson","practice","exam"]) {
    navigate("#/" + page + "/" + l.subject + "/" + l.week);
    assert(!main.innerHTML.includes("Page not found"));
  }
}
navigate("#/lesson/math/2"); click("read");
assert.match(main.innerHTML,/Lesson read/);
for (const mode of ["practice","exam"]) {
  navigate("#/" + mode + "/math/2"); click("start");
  const storageKey = "bca-quiz-v1-" + mode + "-math/2";
  for (let i = 0; i < (mode === "exam" ? 5 : 3); i++) {
    const a = JSON.parse(sessionStorage.getItem(storageKey));
    const q = window.STUDY.lessons.find(l => l.subject === "math" && l.week === 2).questions[a.order[i]];
    handlers.change({target:{name:"answer",value:String(a.options[i].indexOf(q[1]))}});
    if (mode === "practice") { click("check"); assert.match(main.innerHTML,/Correct!/); }
    click("next");
  }
  assert.match(main.innerHTML,/correct/);
}
navigate("#/progress");
assert.match(main.innerHTML,/1 of 30 exams passed/);
assert.equal(JSON.parse(localStorage.getItem("bca-study-progress-v1"))["math/2"].exam,100);
navigate("#/search?q=Python");
assert.match(main.innerHTML,/Search results/);
console.log("Passed: navigation, practice feedback, exam scoring, progress and search flows.");
