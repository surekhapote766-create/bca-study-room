// Render the original, expanded weekly readings.
window.DeepStudy = (() => {
  const sets = ["MATH","COMPUTER","PROBLEM","MANAGEMENT","ENGLISH","FOUNDATION_A","FOUNDATION_B","FOUNDATION_C"];
  const lessons = {};
  function add(key, line) {
    const fields=line.split("|");
    if(fields.length!==6) throw new Error("Invalid study card: " + key + " / " + fields[0]);
    (lessons[key] ||= []).push(fields);
  }
  for(const set of sets) for(const text of window["DEEP_"+set] || []) {
    const [key,...lines]=text.split("\n");
    lines.filter(Boolean).forEach(line=>add(key,line));
  }
  for(let i=0;i<window.DEEP_FINAL.length;i+=2) add(window.DEEP_FINAL[i],window.DEEP_FINAL[i+1]);
  const esc = value => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const storageKey="bca-deep-reading-v1";
  let read={};
  try {read=JSON.parse(localStorage.getItem(storageKey)||"{}") || {};} catch {}
  const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(read));}catch{}};
  function count(key) {return (lessons[key]||[]).filter((_,i)=>read[key+"-"+i]).length;}
  function progress(key) {
    const total=lessons[key].length, done=count(key);
    return '<span class="meter" role="progressbar" aria-label="Detailed reading progress" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '"><span style="width:' + 100*done/total + '%"></span></span><small>' + done + ' of ' + total + ' topics read</small>';
  }
  function render(subject,week) {
    const key=subject+"-"+week, cards=lessons[key];
    if(!cards) return "";
    return '<section class="deep-study" data-deep-key="' + esc(key) + '"><header class="deep-head"><p class="eyebrow">PRACTICE SECTION</p><h2>Worked examples and practice</h2><p>Work through each example and try the question before opening the answer. Additional background is included with each topic.</p><div class="deep-progress">' + progress(key) + '</div></header>' +
      cards.map((c,i)=>'<article class="deep-card" id="deep-topic-' + i + '"><p class="section-index">TOPIC ' + (i+1) + ' / ' + cards.length + '</p><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + '</p><div class="example"><strong>Worked example</strong><p>' + esc(c[2]) + '</p></div><p class="deep-mistake"><strong>Common mistake</strong> · ' + esc(c[3]) + '</p><p><strong>Try it</strong> · ' + esc(c[4]) + '</p><details><summary>Show answer</summary><p>' + esc(c[5]) + '</p></details><button type="button" class="button outline deep-mark" data-deep-index="' + i + '" aria-pressed="' + Boolean(read[key+"-"+i]) + '">' + (read[key+"-"+i]?"✓ Read · undo":"Mark topic read") + '</button></article>').join("") + '</section>';
  }
  document.addEventListener?.("click",e=>{
    const button=e.target.closest?.("[data-deep-index]");
    if(!button) return;
    const section=button.closest("[data-deep-key]"), key=section.dataset.deepKey;
    const id=key+"-"+button.dataset.deepIndex;
    read[id]=!read[id];save();
    button.textContent=read[id]?"✓ Read · undo":"Mark topic read";
    button.setAttribute("aria-pressed",String(read[id]));
    section.querySelector(".deep-progress").innerHTML=progress(key);
  });
  return {render,lessons};
})();
