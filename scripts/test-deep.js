const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"..");
const window={}, original=[];
const context=vm.createContext({window,document:{},localStorage:{getItem:()=>null},registerCourse:(s,ls)=>original.push(...ls.map(l=>[s.id,...l]))});
function load(file) {vm.runInContext(fs.readFileSync(path.join(root,"content",file+".js"),"utf8"),context,{filename:file});}
for(const file of ["math","computers","problem","management","english"]) load(file);
for(const file of ["deep-math","deep-computer","deep-problem","deep-management","deep-english","deep-foundation-a","deep-foundation-b","deep-foundation-c","deep-final","deep"]) load(file);
for(const file of ["reading-math","reading-computer","reading-problem","reading-management","reading-english","reading-extensions","reading"]) load(file);
assert.equal(Object.keys(window.DeepStudy.lessons).length,30);
for(const lesson of original) {
  const key=lesson[0]+"-"+lesson[1], cards=window.DeepStudy.lessons[key];
  assert(window.WeeklyReading.wordCount(key)>=300,key+" needs 300 explanation words");
  assert.match(window.WeeklyReading.render(lesson[0],lesson[1]),/FULL WEEKLY EXPLANATION/);
  assert(cards && cards.length>=4,key);
  assert(cards.every(c=>c.length===6 && c.every(x=>x.trim())),key);
  const oldWords=lesson[4].flat().join(" ").split(/\s+/).length;
  const newWords=cards.flat().join(" ").split(/\s+/).length;
  assert(oldWords+newWords>=6*oldWords,key+" needs more detail");
  assert.match(window.DeepStudy.render(lesson[0],lesson[1]),/Detailed reading progress/);
}
console.log("Passed: 30 expanded weeks, sixfold reading length, worked examples and topic progress.");
