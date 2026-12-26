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
  const wordCount=key=>readings[key].join(" ").trim().split(/\s+/).length;
  function render(subject,week) {
    const key=subject+"-"+week, paragraphs=readings[key];
    if(!paragraphs) return "";
    return '<section class="weekly-reading"><p class="eyebrow">FULL WEEKLY EXPLANATION</p><h2>Understand the topic</h2>' +
      '<p class="reading-count">' + wordCount(key) + ' words · worked examples follow separately</p>' +
      paragraphs.map(p=>'<p class="reading-paragraph">' + esc(p.trim()) + '</p>').join("") + '</section>';
  }
  return {render,readings,wordCount};
})();
