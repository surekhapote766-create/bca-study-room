const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const handlers={}, storage=new Map();
const document={addEventListener:(name,fn)=>{handlers[name]=fn;},getElementById:()=>({innerHTML:""})};
const window={addEventListener:()=>{}};
const context=vm.createContext({window,document,location:{hash:"#/cs50p/week/0"},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},console});
for(const file of ["content/cs50p.js","content/cs50p-advanced.js","content/cs50p-more.js","content/cs50p-extras.js","cs50p.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),context,{filename:file});
}
const weeks=window.CS50_TRACK, lab=window.CS50Lab;
assert.equal(weeks.length,11);
assert.equal(window.CS50_EXTRAS.length,11);
assert.equal(weeks.reduce((n,w)=>n+w.tasks.length,0),41);
assert.match(lab.page(),/Course progress/);
assert.equal(lab.stats().count,0);
const slugs=new Set();
weeks.forEach((w,i)=>{
  assert(w.topics.length>=4 && w.checks.length>=4);
  assert.match(lab.page("week",String(i)),/Section progress/);
  assert.match(lab.page("review",String(i)),/Revision quiz/);
  w.tasks.forEach(t=>{
    assert(!slugs.has(t[0]));slugs.add(t[0]);
    assert.match(lab.page("task",t[0]),/Open problem specification/);
  });
});
function action(data) {handlers.click({target:{closest:()=>({dataset:data})}});}
action({labAction:"lesson",week:"0",index:"0"});
assert.equal(lab.stats().count,1);
action({labAction:"taskdone",slug:"indoor"});
assert.equal(lab.stats().count,2);
assert(storage.size>0);
console.log("Passed: 11 CS50P sections, 41 problem guides, routes and saved progress.");
