// CS50P companion. All progress and drafts remain in this browser.
window.CS50Lab = (() => {
  const weeks = window.CS50_TRACK;
  const root = "https://cs50.harvard.edu/python/";
  const key = "bca-cs50p-lab-v1";
  const names = ["Functions","Decisions","Loops","Exceptions","Libraries","Tests","Files","Patterns","Classes","More Python","Project"];
  const esc = x => String(x).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read = () => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };
  let state = Object.assign({done:{}, hints:{}, drafts:{}, scores:{}, rounds:{}, visited:{}}, read());
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} };
  const date = () => new Date().toLocaleDateString("en-CA");
  const link = (url, label, cls="lab-link") => '<a class="' + cls + '" href="' + esc(url) + '">' + esc(label) + '</a>';
  const ext = (url, label) => '<a class="lab-link" target="_blank" rel="noopener noreferrer" href="' + esc(url) + '">' + esc(label) + ' ↗</a>';
  const weekUrl = i => "#/cs50p/week/" + i;
  const taskUrl = slug => "#/cs50p/task/" + slug;
  const reviewUrl = i => "#/cs50p/review/" + i;
  const label = i => i === 10 ? "Final project" : "Week " + i;
  const official = i => i === 10 ? root + "project/" : root + "weeks/" + i + "/";
  const items = i => [
    ...weeks[i].topics.map((_,j)=>"lesson-"+i+"-"+j),
    ...weeks[i].tasks.map(t=>"task-"+t[0]),
    "practice-"+i, "quiz-"+i
  ];
  const progress = i => {
    const all=items(i);
    return {count:all.filter(k=>state.done[k]).length,total:all.length};
  };
  const completed = i => progress(i).count === progress(i).total;
  const meter = (count,total,label) => '<div class="lab-progress"><div class="lab-meter" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + count + '"><span style="width:' + (100*count/total) + '%"></span></div><small>' + esc(label) + ' · ' + count + '/' + total + ' · ' + Math.round(100*count/total) + '%</small></div>';
  const weekMeter = i => {const p=progress(i);return meter(p.count,p.total,"Section progress");};
  const totalProgress = () => {
    const all=weeks.flatMap((_,i)=>items(i));
    return meter(all.filter(k=>state.done[k]).length,all.length,"Course progress");
  };
  const stats = () => {
    const all=weeks.flatMap((_,i)=>items(i));
    return {count:all.filter(k=>state.done[k]).length,total:all.length};
  };
  const findTask = slug => {
    for (let i=0;i<weeks.length;i++) {
      const t = weeks[i].tasks.find(x => x[0] === slug);
      if (t) return [i,t];
    }
    return null;
  };
  function shell(body) {
    return '<div class="lab"><div class="lab-top"><a href="#/cs50p">⌘ Python Lab</a><span>CS50P · Study track</span><a href="#/cs50p/review">Daily review</a></div>' + body +
      '<footer class="lab-footer">Independent study companion for Harvard CS50P. Official course materials © Harvard University and the CS50 team. ' +
      ext(root+"license/","Course license") + ' · ' + ext(root+"honesty/","Academic honesty") + '. Original practice and explanations are written for this lab.</footer></div>';
  }
  function home() {
    const n = weeks.filter((_,i)=>completed(i)).length;
    const next = weeks.findIndex((_,i)=>!completed(i));
    return shell('<section class="lab-hero"><p class="lab-kicker">PYTHON / LEARNING TERMINAL</p><h1>Python Lab</h1><p>Start with tiny steps. Learn each idea, try code, then tackle the official CS50P problems.</p>' +
      link(weekUrl(next < 0 ? 0 : next),"Continue learning →","lab-button") + ' ' + link("#/cs50p/review","Start daily review","lab-button secondary") +
      totalProgress() + '<small>' + n + ' of 11 sections complete · saved on this device</small></section>' +
      '<h2>Course map</h2><div class="lab-grid">' + weeks.map((w,i)=>'<article class="lab-card"><p class="lab-kicker">' + label(i) + (completed(i) ? ' · COMPLETE' : '') + '</p><h3>' + link(weekUrl(i),w.title) + '</h3><p>' + esc(w.goal) + '</p><small>' + w.topics.length + ' lessons · ' + w.tasks.length + ' problems</small>' + weekMeter(i) + '</article>').join("") + '</div>' +
      '<section class="lab-card"><h2>How to study</h2><p>Read one lesson, trace the example by hand, then change a value and predict the result. Use the editor and the review quiz to check your understanding. Visit the official course for full lectures, notes, slides and submissions.</p><p>Follow CS50’s rules for help. The hints here are conceptual reminders. Write and submit your own solutions.</p></section>');
  }
  function resources(i) {
    return '<section class="lab-card"><h2>Official course materials</h2><p>The weekly page includes the lecture, slides, source code and shorts when available. The notes link provides the full official reading.</p><div class="lab-links">' +
      ext(official(i),i===10?"Project instructions":"Lecture and weekly resources") +
      (i===10 ? "" : ext(root+"notes/"+i+"/","Full lecture notes")) +
      ext(root+"psets/","All problem sets") + '</div></section>';
  }
  function editor(i) {
    const p=weeks[i].practice, name=p[0], kind=p[3]||"function";
    const args=kind==="tests"?"check":Array.from({length:p[2][0][0].length},(_,j)=>"arg"+(j+1)).join(", ");
    const stub=kind==="class"?"class StepCounter:\n    def __init__(self, count):\n        self.count = count\n\n    def add(self, amount):\n        pass\n":"def " + name + "(" + args + "):\n    # Write your code here\n    pass\n";
    return '<section class="lab-card"><p class="lab-kicker">ORIGINAL PRACTICE</p><h2>Try Python</h2><p>' + esc(p[1]) + '</p>' +
      '<label for="lab-code">Your code</label><textarea id="lab-code" spellcheck="false" autocapitalize="off" autocomplete="off" class="lab-code" data-lab-editor="' + i + '">' + esc(state.drafts[i] ?? stub) + '</textarea>' +
      '<div class="lab-actions"><button class="lab-button" data-lab-action="run" data-week="' + i + '">Run tests</button><button class="lab-button secondary" data-lab-action="stop">Stop</button><button class="lab-button secondary" data-lab-action="reset" data-week="' + i + '">Reset code</button></div>' +
      '<p class="lab-muted">Runs locally in your browser with Python via Pyodide. First use downloads the runtime and needs internet.</p>' + meter(state.done["practice-"+i]?1:0,1,"Practice passed") + '<pre id="lab-output" role="status" aria-live="polite">Ready.</pre></section>';
  }
  function week(i) {
    if (!Number.isInteger(i) || !weeks[i]) return home();
    const w=weeks[i], x=window.CS50_EXTRAS[i];
    return shell('<p class="lab-crumb">' + link("#/cs50p","Course map") + ' / ' + label(i) + '</p><section class="lab-hero"><p class="lab-kicker">' + label(i) + ' / ' + esc(names[i]) + '</p><h1>' + esc(w.title) + '</h1><p>' + esc(w.goal) + '</p>' + weekMeter(i) + '</section>' +
      '<section class="lab-card"><h2>Study plan</h2><ol><li>Read the lessons below and run the examples in your head.</li><li>Try the original practice in the editor.</li><li>Review your answers and work through the official problems.</li></ol>' + link(reviewUrl(i),"Take this section’s quiz","lab-button") + '</section>' +
      '<section class="lab-card"><h2>Start here</h2><p>' + esc(x[0]) + '</p><h3>Walk through an example</h3><p>' + esc(x[1]) + '</p><h3>Words to know</h3><p>' + esc(x[4]) + '</p><h3>Try on paper</h3><p>' + esc(x[2]) + '</p><details><summary>Check your thinking</summary><p>' + esc(x[3]) + '</p></details></section>' +
      '<h2>Read the lessons</h2>' + w.topics.map((t,j)=>'<article class="lab-card lab-lesson"><p class="lab-kicker">LESSON ' + (j+1) + ' / ' + w.topics.length + '</p><h3>' + esc(t[0]) + '</h3><p>' + esc(t[1]) + '</p><pre><code>' + esc(t[2]) + '</code></pre><p class="lab-tip"><strong>Watch for:</strong> ' + esc(t[3]) + '</p>' + meter(state.done["lesson-"+i+"-"+j]?1:0,1,"Lesson read") + '<button class="lab-button secondary" data-lab-action="lesson" data-week="' + i + '" data-index="' + j + '">' + (state.done["lesson-"+i+"-"+j]?"✓ Read · undo":"Mark lesson read") + '</button></article>').join("") +
      editor(i) + resources(i) + '<section class="lab-card"><h2>' + (i===10?"Project checklist":"Official problem sets") + '</h2>' +
      (i===10?'<p>Choose an original idea, write and test your code, document it, then follow the official submission and video instructions.</p>': i===9?'<p>This week has no separate graded problem set. Use the practice editor and prepare for the final project.</p>':'<ul class="lab-task-list">' + w.tasks.map(t=>'<li>' + link(taskUrl(t[0]),t[1]) + '<span>' + esc(t[2]) + '</span>' + meter(state.done["task-"+t[0]]?1:0,1,"Problem solved") + '</li>').join("") + '</ul>') +
      weekMeter(i) + '</section>' +
      '<div class="lab-actions">' + (i>0?link(weekUrl(i-1),"← Previous section","lab-button secondary"):"") + (i<10?link(weekUrl(i+1),"Next section →","lab-button"):"") + '</div>');
  }
  function task(slug) {
    const found=findTask(slug); if (!found) return home();
    const [i,t]=found, count=state.hints[slug]||0;
    return shell('<p class="lab-crumb">' + link("#/cs50p","Course map") + ' / ' + link(weekUrl(i),label(i)) + '</p><section class="lab-hero"><p class="lab-kicker">PROBLEM GUIDE</p><h1>' + esc(t[1]) + '</h1><p>Focus: ' + esc(t[2]) + '</p></section>' +
      '<section class="lab-card"><h2>Read the official prompt</h2><p>Check the exact input, output and submission requirements. Work out an example on paper first.</p>' +
      ext(root+"psets/"+i+"/"+t[0]+"/","Open problem specification") + '</section>' +
      '<section class="lab-card"><h2>Small hints</h2><p>Reveal one reminder at a time. Follow the course’s academic honesty rules and write your own code.</p>' + meter(count,2,"Hints revealed") +
      t.slice(3,3+count).map((h,j)=>'<p class="lab-tip"><strong>Hint ' + (j+1) + '</strong> · ' + esc(h) + '</p>').join("") +
      (count<2?'<button class="lab-button" data-lab-action="hint" data-slug="' + esc(slug) + '">Reveal hint ' + (count+1) + '</button>':"") +
      meter(state.done["task-"+slug]?1:0,1,"Problem solved by you") + '<p><button class="lab-button secondary" data-lab-action="taskdone" data-slug="' + esc(slug) + '">' + (state.done["task-"+slug]?"Mark unfinished":"Mark solved by me") + '</button></p></section>');
  }
  function shuffle(items, seed) {
    const a=items.slice(); let s=seed>>>0;
    for(let i=a.length-1;i>0;i--){s=(Math.imul(s,1664525)+1013904223)>>>0;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]];} return a;
  }
  function reviewQuestions(i,seed) {
    const w=weeks[i];
    const extra=shuffle(w.topics,seed+7).slice(0,2).map((t,j)=>{
      const others=shuffle(w.topics.filter(x=>x!==t),seed+j+29).slice(0,2);
      return ["Which topic best matches this description? " + t[1],t[0],others[0][0],others[1][0],"This description explains " + t[0] + "."];
    });
    return shuffle(w.checks.concat(extra),seed);
  }
  function review(i) {
    if (!Number.isInteger(i) || !weeks[i]) { const n=weeks.findIndex((_,j)=>!completed(j)); i=n<0?0:n; }
    const w=weeks[i], x=window.CS50_EXTRAS[i], round=state.rounds[i]||0;
    const seed=Array.from(date()).reduce((a,c)=>a+c.charCodeAt(0),0)+round*31;
    const questions=reviewQuestions(i,seed);
    const focus=w.topics[Array.from(date()).reduce((a,c)=>a+c.charCodeAt(0),i)%w.topics.length];
    const result=state.scores[i];
    return shell('<p class="lab-crumb">' + link("#/cs50p","Course map") + ' / Daily review</p><section class="lab-hero"><p class="lab-kicker">DAILY REVISION</p><h1>Review and practice</h1><p>Choose a section, read today’s recap, then answer the quiz. Questions and choices shuffle each round.</p>' + weekMeter(i) + '</section>' +
      '<label for="lab-select">Section</label><select id="lab-select">' + weeks.map((x,j)=>'<option value="' + j + '"' + (i===j?" selected":"") + '>' + label(j) + ' · ' + esc(x.title) + '</option>').join("") + '</select>' +
      '<section class="lab-card"><h2>Today’s reading</h2><p>' + esc(x[0]) + '</p><p>' + esc(w.goal) + '</p><div class="lab-tip"><strong>Today’s focus · ' + esc(focus[0]) + '</strong><p>' + esc(focus[1]) + '</p><pre><code>' + esc(focus[2]) + '</code></pre></div><details><summary>Read the full section recap</summary>' + w.topics.map(t=>'<p><strong>' + esc(t[0]) + '</strong> · ' + esc(t[1]) + '</p>').join("") + '</details>' +
      (result && result.missed?.length?'<p class="lab-tip"><strong>Revisit:</strong> ' + esc(result.missed.join(" · ")) + '</p>':"") + '</section>' +
      '<section class="lab-card"><h2>Revision quiz</h2>' + meter(result?result.score:0,result?result.total:questions.length,"Quiz score") + (result?'<p class="lab-tip">Last score: ' + result.score + '/' + result.total + '</p>':"") +
      '<form data-lab-quiz="' + i + '">' + questions.map((q,j)=>{
        const opts=shuffle([q[1],q[2],q[3]],seed+j+17);
        return '<fieldset><legend>' + (j+1) + '. ' + esc(q[0]) + '</legend>' + opts.map(o=>'<label class="lab-option"><input required type="radio" name="q' + j + '" value="' + esc(o) + '"> ' + esc(o) + '</label>').join("") + '</fieldset>';
      }).join("") + '<button class="lab-button" type="submit">Check answers</button></form><div id="lab-quiz-result" role="status"></div>' +
      '<button class="lab-button secondary" data-lab-action="reshuffle" data-week="' + i + '">New round</button></section>');
  }
  function page(kind, value) {
    if(kind==="week") return week(Number(value));
    if(kind==="task") return task(value);
    if(kind==="review") return review(value===undefined?NaN:Number(value));
    return home();
  }
  function refresh() {
    const p=location.hash.replace(/^#\/?/,"").split("/");
    if(p[0]!=="cs50p") return;
    document.getElementById("main").innerHTML=page(p[1],p[2]);
  }
  let worker=null, timer=null;
  function stop() { if(worker) worker.terminate(); worker=null; clearTimeout(timer); }
  function output(s) { const el=document.getElementById("lab-output"); if(el) el.textContent=s; }
  function run(i) {
    stop();
    const code=document.getElementById("lab-code")?.value; if(code===undefined) return;
    const p=weeks[i].practice;
    output("Loading Python runtime…");
    try {
      worker=new Worker("cs50p-worker.js");
      worker.onmessage=e=>{
        if(e.data.type==="status") {output(e.data.text); return;}
        clearTimeout(timer); output(e.data.text);
        if(e.data.passed) {
          state.done["practice-"+i]=true;save();
          const text=e.data.text;stop();refresh();output(text);return;
        } stop();
      };
      worker.onerror=()=>{output("Python could not load. Check your internet connection and try again.");stop();};
      worker.postMessage({code,name:p[0],cases:p[2],kind:p[3]||"function"});
      timer=setTimeout(()=>{stop();output("Execution timed out. Check for an infinite loop or a slow connection.");},120000);
    } catch(e) {output("Unable to start Python: " + e.message);stop();}
  }
  document.addEventListener("input",e=>{
    if(e.target.matches("[data-lab-editor]")) {state.drafts[e.target.dataset.labEditor]=e.target.value;save();}
  });
  document.addEventListener("change",e=>{if(e.target.id==="lab-select") location.hash=reviewUrl(Number(e.target.value));});
  document.addEventListener("keydown",e=>{
    if(e.target.id==="lab-code" && e.key==="Tab") {
      e.preventDefault(); const t=e.target; t.setRangeText("    ",t.selectionStart,t.selectionEnd,"end");t.dispatchEvent(new Event("input",{bubbles:true}));
    }
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-lab-action]"); if(!b) return;
    const a=b.dataset.labAction, i=Number(b.dataset.week), slug=b.dataset.slug;
    if(a==="run") return run(i);
    if(a==="stop") {stop();output("Stopped.");return;}
    if(a==="reset") {delete state.drafts[i];delete state.done["practice-"+i];save();stop();refresh();return;}
    if(a==="hint") state.hints[slug]=Math.min(2,(state.hints[slug]||0)+1);
    if(a==="lesson") {const k="lesson-"+i+"-"+b.dataset.index;state.done[k]=!state.done[k];}
    if(a==="taskdone") state.done["task-"+slug]=!state.done["task-"+slug];
    if(a==="reshuffle") state.rounds[i]=(state.rounds[i]||0)+1;
    save();refresh();
  });
  document.addEventListener("submit",e=>{
    if(!e.target.matches("[data-lab-quiz]")) return;
    e.preventDefault(); const i=Number(e.target.dataset.labQuiz), w=weeks[i], round=state.rounds[i]||0;
    const seed=Array.from(date()).reduce((a,c)=>a+c.charCodeAt(0),0)+round*31;
    const qs=reviewQuestions(i,seed), form=new FormData(e.target);
    let score=0, missed=[], feedback=[];
    qs.forEach((q,j)=>{const ok=form.get("q"+j)===q[1];if(ok)score++;else missed.push(q[0]);feedback.push('<p class="lab-tip"><strong>' + (ok?"Correct":"Review") + '</strong> · ' + esc(q[4]) + '</p>');});
    state.scores[i]={score,total:qs.length,missed,date:date()};
    if(score/qs.length>=0.8) state.done["quiz-"+i]=true;
    save();
    const resultEl=document.getElementById("lab-quiz-result");
    resultEl.parentElement.querySelector(".lab-progress").outerHTML=meter(score,qs.length,"Quiz score");
    resultEl.innerHTML='<h3>' + score + '/' + qs.length + ' correct</h3>' + feedback.join("");
  });
  window.addEventListener("hashchange",stop);
  return {page,stats};
})();
