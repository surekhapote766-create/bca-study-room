// Weekly explanations are independent of the worked-example cards.
window.WeeklyReading = (() => {
  const readings={};
  for(const subject of ["MATH","COMPUTER","PROBLEM","MANAGEMENT","ENGLISH"]) {
    for(const text of window["DEEP_READ_"+subject]) {
      const [key,...paragraphs]=text.split("\n");
      readings[key]=[...paragraphs,window.DEEP_READ_EXTENSIONS[key]];
    }
  }
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const supplements=window.StudySupplements || {};
  const words=s=>s.trim().split(/\s+/).length;
  const supplementCount=key=>(supplements[key]||[]).reduce((n,p)=>n+words(p.text),0);
  const wordCount=key=>words(readings[key].join(" "))+supplementCount(key);
  let completed={};
  try { completed=JSON.parse(localStorage.getItem("bca-reading-sections-v1")||"{}"); } catch {}
  function progress(key,total) {
    const n=Array.from({length:total},(_,i)=>completed[key+"-"+i]).filter(Boolean).length;
    return '<div class="reading-meter" role="progressbar" aria-label="Further reading progress" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'"><span style="width:'+(total?100*n/total:0)+'%"></span></div><p class="reading-count">'+n+' of '+total+' reading sections complete</p>';
  }
  function supplementalReading(key) {
    const groups=[];
    for(const p of supplements[key]||[]) {
      const last=groups[groups.length-1];
      if(last && last.book===p.book && last.section===p.section && last.paragraphs.length<5) last.paragraphs.push(p.text);
      else groups.push({book:p.book,section:p.section,paragraphs:[p.text]});
    }
    if(!groups.length) return "";
    return '<section class="supplement-reading" data-reading-key="'+esc(key)+'" data-reading-total="'+groups.length+'"><h2>Further reading</h2>' +
      '<p>These selected textbook passages expand the lesson. They are credited below and may use more advanced language. Worked examples and practice follow separately.</p>' +
      '<div class="reading-progress">'+progress(key,groups.length)+'</div>' +
      groups.map((g,i)=>{
        const source=(window.StudySources||{})[g.book];
        return '<section class="supplement-section"><h3>'+esc(g.section)+'</h3>' +
          g.paragraphs.map(p=>'<p class="reading-paragraph">'+esc(p)+'</p>').join("") +
          (source?'<p class="source-credit">'+esc(source.credit)+' · <a href="'+esc(source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(source.title)+'</a> · <a href="'+esc(source.license)+'" target="_blank" rel="noopener noreferrer">License</a> · Selected and reformatted</p>':"") +
          '<button type="button" class="button outline" data-reading-mark="'+i+'" aria-pressed="'+Boolean(completed[key+"-"+i])+'">'+(completed[key+"-"+i]?"✓ Read · undo":"Mark section read")+'</button>' +
          '</section>';
      }).join("") + '</section>';
  }
  document.addEventListener?.("click",e=>{
    const button=e.target.closest?.("[data-reading-mark]");
    if(!button) return;
    const section=button.closest("[data-reading-key]"), key=section.dataset.readingKey;
    const id=key+"-"+button.dataset.readingMark;
    completed[id]=!completed[id];
    try {localStorage.setItem("bca-reading-sections-v1",JSON.stringify(completed));} catch {}
    button.textContent=completed[id]?"✓ Read · undo":"Mark section read";
    button.setAttribute("aria-pressed",String(completed[id]));
    section.querySelector(".reading-progress").innerHTML=progress(key,Number(section.dataset.readingTotal));
  });
  function render(subject,week) {
    const key=subject+"-"+week, paragraphs=readings[key];
    if(!paragraphs) return "";
    return '<section class="weekly-reading"><p class="eyebrow">FULL WEEKLY EXPLANATION</p><h2>Understand the topic</h2>' +
      '<p class="reading-count">' + wordCount(key).toLocaleString() + ' words including credited further reading · worked examples follow separately</p>' +
      paragraphs.map(p=>'<p class="reading-paragraph">' + esc(p.trim()) + '</p>').join("") + '</section>' + supplementalReading(key);
  }
  return {render,readings,wordCount,supplementCount};
})();
