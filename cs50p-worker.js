let runtime;
const base="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
self.onmessage=async e=>{
  try {
    if(!runtime) {
      self.postMessage({type:"status",text:"Downloading Python runtime…"});
      importScripts(base+"pyodide.js");
      runtime=await loadPyodide({indexURL:base});
    }
    let lines=[];
    const write=s=>{if(lines.length<150)lines.push(String(s).slice(0,2000));};
    runtime.setStdout({batched:write});
    runtime.setStderr({batched:write});
    runtime.setStdin({stdin:()=>null});
    self.postMessage({type:"status",text:"Running tests…"});
    const scope=runtime.runPython("dict()");
    try {
      const {code,name,cases,kind}=e.data;
      scope.set("__lab_payload",JSON.stringify({name,cases,kind}));
      await runtime.runPythonAsync(code,{globals:scope});
      const result=await runtime.runPythonAsync(
        "import json, math\n"+
        "__lab_data = json.loads(__lab_payload)\n"+
        "__lab_fn = globals()[__lab_data['name']]\n"+
        "__lab_results = []\n"+
        "if __lab_data['kind'] == 'tests':\n"+
        "    def good(n): return n % 2 == 0\n"+
        "    def bad(n): return True\n"+
        "    def bad2(n): return False\n"+
        "    __lab_fn(good)\n"+
        "    for fn in (bad, bad2):\n"+
        "        try:\n"+
        "            __lab_fn(fn)\n"+
        "            __lab_results.append(False)\n"+
        "        except AssertionError:\n"+
        "            __lab_results.append(True)\n"+
        "else:\n"+
        "    for args, expected in __lab_data['cases']:\n"+
        "        try:\n"+
        "            if __lab_data['kind'] == 'class':\n"+
        "                actual = __lab_fn(args[0]).add(args[1])\n"+
        "            else:\n"+
        "                actual = __lab_fn(*args)\n"+
        "                if __lab_data['kind'] == 'iter': actual = list(actual)\n"+
        "            ok = math.isclose(actual, expected) if isinstance(actual, (int, float)) and isinstance(expected, (int, float)) else actual == expected\n"+
        "            __lab_results.append(bool(ok))\n"+
        "        except Exception as exc:\n"+
        "            __lab_results.append(str(type(exc).__name__) + ': ' + str(exc))\n"+
        "json.dumps(__lab_results)",{globals:scope});
      const checks=JSON.parse(result);
      const passed=checks.filter(x=>x===true).length;
      self.postMessage({type:"result",passed:passed===checks.length,text:(lines.length?"Output:\n"+lines.join("\n")+"\n\n":"")+
        passed+" / "+checks.length+" tests passed.\n"+checks.map((x,i)=>"Test "+(i+1)+": "+(x===true?"PASS":x===false?"FAIL":x)).join("\n")});
    } finally {scope.destroy();}
  } catch(err) {self.postMessage({type:"result",text:String(err.message||err)});}
};
