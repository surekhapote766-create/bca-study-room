(() => {
  const key="bca-reading-settings-v1";
  const defaults={theme:"system",accent:"green",size:"normal"};
  let prefs={...defaults};
  try {prefs={...prefs,...JSON.parse(localStorage.getItem(key)||"{}")};} catch {}
  const media=window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function apply() {
    const root=document.documentElement;
    root.dataset.theme=prefs.theme==="system"?(media?.matches?"dark":"light"):prefs.theme;
    root.dataset.accent=prefs.accent;
    root.dataset.readingSize=prefs.size;
  }
  function save() {try {localStorage.setItem(key,JSON.stringify(prefs));} catch {} apply();}
  apply();
  media?.addEventListener?.("change",apply);
  document.addEventListener("DOMContentLoaded",()=>{
    const dialog=document.getElementById("settings-dialog");
    const form=document.getElementById("settings-form");
    const sync=()=>{for(const name of Object.keys(defaults)) form.elements[name].value=prefs[name];};
    document.getElementById("settings-open").addEventListener("click",()=>{sync();dialog.showModal();});
    form.addEventListener("change",()=>{for(const name of Object.keys(defaults)) prefs[name]=form.elements[name].value;save();});
    form.addEventListener("submit",e=>e.preventDefault());
    document.getElementById("settings-close").addEventListener("click",()=>dialog.close());
    document.getElementById("settings-default").addEventListener("click",()=>{prefs={...defaults};save();sync();});
  });
})();
