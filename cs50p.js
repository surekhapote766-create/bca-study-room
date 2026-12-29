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
    return '<div class="lab"><div class="lab-top"><a href="#/cs50p">⌘ Python Lab</a><span>CS50P · Study track</span><a href="#/cs50p/notes">Short notes</a><a href="#/cs50p/review">Daily review</a></div>' + body +
      '<footer class="lab-footer">Independent study companion for Harvard CS50P. Official course materials © Harvard University and the CS50 team. ' +
      ext(root+"license/","Course license") + ' · ' + ext(root+"honesty/","Academic honesty") + '. Original practice and explanations are written for this lab.</footer></div>';
  }
  function home() {
    const n = weeks.filter((_,i)=>completed(i)).length;
    const next = weeks.findIndex((_,i)=>!completed(i));
    return shell('<section class="lab-hero"><p class="lab-kicker">PYTHON / LEARNING TERMINAL</p><h1>Python Lab</h1><p>Start with tiny steps. Learn each idea, try code, then tackle the official CS50P problems.</p>' +
      link(weekUrl(next < 0 ? 0 : next),"Continue learning →","lab-button") + ' ' + link("#/cs50p/review","Start daily review","lab-button secondary") +
      link("#/cs50p/notes","Read short notes","lab-button secondary") + totalProgress() + '<small>' + n + ' of 11 sections complete · saved on this device</small></section>' +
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
      '<p>' + link("#/cs50p/notes/"+i,"Short notes for this section →") + '</p>' +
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
  const shortNotes = [
  [
    "Functions and variables",
    [
      "Read → convert → calculate → return → display. input() always returns str; int(text) and float(text) convert numeric text. Names are case-sensitive; indentation defines blocks.",
      "Strings are immutable: save the result of strip(), lower(), upper(), title(), replace(old, new), or split(). split() separates whitespace; split(\",\") uses a literal delimiter. Use sep= and end= to control print output.",
      "Index from 0; text[-1] is the last character; text[start:stop] excludes stop. len(text) counts characters. Join strings with separator.join(parts).",
      "Arithmetic: + - * /; // is floor division, % remainder, ** exponentiation. Parentheses control order. Floating-point values can be approximate; round(x, n) rounds and f\"{x:.2f}\" displays two decimals.",
      "def names a function; parameters receive arguments. return gives the caller a value and exits; print only displays. No return means None. Keep calculation separate from input/output."
    ],
    "def label(name=\"friend\"):\n    return f\"Welcome, {name.strip()}\"\n\ndef main():\n    print(label(input(\"Name: \")))\n\nif __name__ == \"__main__\":\n    main()",
    "Do not overwrite built-in names such as str, list, or input. A variable assigned inside a function is normally local."
  ],
  [
    "Conditionals",
    [
      "Use if / elif / else for mutually exclusive outcomes; separate if statements can all run. Test narrow or specific conditions before broad ones.",
      "Comparisons: == != < <= > >=. = assigns; == compares. Combine complete comparisons with and, or, not. Use x in collection for membership; use is None for a missing result.",
      "0, empty strings/collections, None and False are falsy. and/or short-circuit; guard empty strings before indexing. Chained comparisons such as 0 <= score <= 100 are valid.",
      "match/case selects patterns; case _ is the fallback. Use % to reason about divisibility. Normalize case or whitespace only when the specification allows it."
    ],
    "def category(score):\n    if not 0 <= score <= 100:\n        raise ValueError(\"Out of range\")\n    if score >= 80:\n        return \"high\"\n    return \"standard\"",
    "For each threshold test just below, exactly on, and just above it. x == \"a\" or \"b\" is wrong; use x in (\"a\", \"b\")."
  ],
  [
    "Loops and collections",
    [
      "for item in iterable visits values. range(n) gives 0 through n-1; range(start, stop, step) excludes stop. enumerate(items) provides index and value.",
      "while repeats while its condition is true. Update the state so it can stop. break leaves the nearest loop; continue skips the rest of this iteration. return leaves the whole function.",
      "list stores an ordered mutable sequence; append adds one item. tuple is an immutable sequence. dict maps unique keys to values; set stores unique elements. Use in to check membership.",
      "Loop through dictionary keys, .values(), or .items(). counts[key] = counts.get(key, 0) + 1 accumulates frequencies. sorted(data) returns a new list; list.sort() mutates and returns None.",
      "Use an accumulator for totals or output. Build a new collection rather than changing a list while iterating over it. Nested loops complete the inner loop for each outer iteration."
    ],
    "counts = {}\nfor word in [\"sun\", \"rain\", \"sun\"]:\n    counts[word] = counts.get(word, 0) + 1\nfor word in sorted(counts):\n    print(word, counts[word])",
    "Check empty input, a single item, repeats, and stopping conditions. Do not reset an accumulator inside its loop."
  ],
  [
    "Exceptions and validation",
    [
      "try contains an operation that may fail; except SpecificError handles it; else runs if try succeeds; finally performs cleanup. Keep try small so unrelated bugs remain visible.",
      "ValueError: suitable type but invalid value/conversion. TypeError: unsuitable type. ZeroDivisionError: division by zero. IndexError/KeyError: missing position/key. FileNotFoundError: unavailable path.",
      "Validate both format and meaning: successful numeric conversion does not prove a value is in range. raise ValueError(...) lets a caller handle invalid data.",
      "For repeated input, loop, try conversion, validate, and return/break on success. input() raises EOFError when input ends; a blank line is a string, not EOF. Handle KeyboardInterrupt separately when needed."
    ],
    "def read_count():\n    while True:\n        try:\n            n = int(input(\"Count: \"))\n        except ValueError:\n            continue\n        if n >= 0:\n            return n",
    "Catch only expected failures. Do not silently replace invalid input with a valid-looking answer."
  ],
  [
    "Libraries and command line",
    [
      "import module uses module.name; from module import name imports one name. Avoid naming your file random.py, csv.py, or another library name. Install third-party packages with python -m pip install PACKAGE.",
      "random.choice(sequence), randint(a, b) (both endpoints included), and shuffle(list) support random tasks; statistics.mean(values) calculates a mean. Keep a random target outside the guessing loop.",
      "sys.argv[0] is the script name; remaining entries are strings. Validate argument counts and options before indexing; sys.exit(message) reports an error and exits unsuccessfully.",
      "Read package documentation for exact functions and versions: emoji for aliases, pyfiglet for text fonts, inflect for natural-language lists. Validate requested choices before rendering.",
      "HTTP workflow: requests.get(url, timeout=10), response.raise_for_status(), response.json(), then validate expected fields/types. Catch requests.RequestException for request failures; handle malformed JSON/data separately. Never commit API keys."
    ],
    "import sys\n\ndef main():\n    if len(sys.argv) != 2:\n        sys.exit(\"Usage: python welcome.py NAME\")\n    print(f\"Welcome, {sys.argv[1]}\")\n\nif __name__ == \"__main__\":\n    main()",
    "A main guard prevents input prompts and other script actions from running when tests import your functions."
  ],
  [
    "Unit tests",
    [
      "Put reusable logic in functions that return values. In test_tools.py import from tools, then write test_ functions. Run python -m pytest. Test the public behavior required by the prompt.",
      "assert actual == expected checks a result. pytest.raises(ErrorType) verifies failure. pytest.approx(expected) helps compare approximate floating-point results.",
      "Cover normal values, empty input, zero, negatives, capitalization, punctuation, every boundary and invalid types/formats that the function contract covers. Isolate rules so a failure points to one cause.",
      "Each test must call the function under test, with an independently chosen expected result. Tests should not depend on execution order, interactive input, live networks, or uncontrolled randomness."
    ],
    "# tools.py\ndef triple(n):\n    return 3 * n\n\n# test_tools.py\nfrom tools import triple\n\ndef test_triple():\n    assert triple(4) == 12\n    assert triple(0) == 0\n    assert triple(-2) == -6",
    "A passing test proves only the cases it checks. Confirm that a deliberately wrong implementation would fail your tests."
  ],
  [
    "File I/O",
    [
      "with open(path, mode, encoding=\"utf-8\") as file closes the file automatically. r reads, w overwrites, a appends; rb/wb work with bytes. Relative paths start at the current working directory.",
      "Iterate over text files line by line; read() reads all content. rstrip(\"\\n\") removes a newline; strip() also removes surrounding whitespace. write() does not add newlines automatically.",
      "Use csv.reader/DictReader and csv.writer/DictWriter rather than splitting on commas: quoted fields may contain commas. Open CSV with newline=\"\". DictWriter requires fieldnames; writeheader() writes them.",
      "Use sorted(rows, key=...) for ordering. Validate input/output filenames, extensions and argument counts before writing. Do not overwrite the source by accident.",
      "Pillow: Image.open, ImageOps.fit, image.size, paste(overlay, position, mask), save. Use the appropriate alpha mask for transparent overlays. PDF tools such as fpdf2 create pages, place text/images and write output; check installed API documentation."
    ],
    "import csv\nwith open(\"scores.csv\", newline=\"\", encoding=\"utf-8\") as file:\n    rows = list(csv.DictReader(file))\nfor row in sorted(rows, key=lambda row: row[\"name\"]):\n    print(row[\"name\"], row[\"score\"])",
    "Handle missing files and unsupported formats with a useful error. CSV values are text until converted."
  ],
  [
    "Regular expressions",
    [
      "Use raw strings r\"...\". re.search finds anywhere; re.match starts at the beginning; re.fullmatch validates the whole string; re.findall collects matches; re.sub replaces matches.",
      ". matches most characters; \\. is a literal dot. [abc] chooses a character; [^abc] excludes; [0-9] is an ASCII digit; \\d, \\w, \\s cover digit, word and whitespace classes (often Unicode).",
      "* means zero or more; + one or more; ? optional; {m,n} bounds repetitions. ^ and $ mark boundaries; use fullmatch for whole-input validation. \\b marks a word boundary.",
      "(...) captures; (?:...) groups without capture; | gives alternatives. Check the match is not None before group(1). Use re.IGNORECASE for case-insensitive matching.",
      "A text shape is not a semantic check: validate numeric ranges and real dates separately. Test near-misses, extra prefix/suffix text, punctuation, spaces and mixed case."
    ],
    "import re\nmatch = re.fullmatch(r\"([A-Z]+)-([0-9]{2})\", \"AB-27\")\nif match:\n    prefix = match.group(1)\n    number = int(match.group(2))\n    print(prefix, number)",
    "Escape user text with re.escape when treating it literally. Greedy patterns can consume more than intended."
  ],
  [
    "Object-oriented programming",
    [
      "class defines a type; calling it constructs an instance. __init__ initializes instance attributes. self is the current instance; methods receive it automatically.",
      "Validate state in constructors or property setters. @property controls reading; @name.setter controls writing. Store data under a distinct name such as _name to avoid recursive setters.",
      "__str__ returns readable text; __repr__ is developer-oriented. __eq__ and __add__ customize equality and addition. Return NotImplemented for unsupported operand types when appropriate.",
      "Class attributes are shared; instance attributes belong to each object. @classmethod receives cls and can provide an alternative constructor. @staticmethod receives no implicit instance.",
      "Inheritance reuses behavior; super().__init__(...) initializes the parent. Prefer a small class with clear invariants to unnecessary inheritance."
    ],
    "class Notebook:\n    def __init__(self, title):\n        if not title.strip():\n            raise ValueError(\"Title required\")\n        self.title = title\n        self.pages = []\n\n    def __str__(self):\n        return f\"{self.title}: {len(self.pages)} pages\"",
    "Put mutable per-object lists inside __init__, so separate objects do not accidentally share them."
  ],
  [
    "Et cetera",
    [
      "set removes duplicates; sorted(set(values)) gives an ordered unique list. Uppercase names conventionally mark constants. Type hints document expectations; they do not enforce runtime validation.",
      "List/dict comprehensions transform/filter values: [x * 2 for x in values if x > 0]. Keep them readable. map transforms; filter selects; lambda is a small expression function.",
      "Unpack sequences with a, b = pair or first, *rest = values. *args collects positional arguments; **kwargs collects keyword arguments; * and ** can unpack values into calls.",
      "Generators use yield to produce values lazily; next(iterator, default) obtains one value. Iterators can be exhausted. Recursion needs a base case and progress toward it.",
      "argparse defines command-line flags and help. Docstrings explain purpose, arguments, results and errors. Use Python documentation and package documentation to resolve exact API behavior."
    ],
    "import argparse\nparser = argparse.ArgumentParser(description=\"Study timer\")\nparser.add_argument(\"--minutes\", type=int, default=20)\nargs = parser.parse_args()\nprint(args.minutes)",
    "Choose the simplest readable construct you can explain and test."
  ],
  [
    "Final project and submission",
    [
      "Choose a small original problem, define inputs/outputs, and build one working feature first. Separate core calculations from user interfaces, file access and network calls.",
      "Keep main and reusable functions importable; add independent pytest tests for core behavior, boundaries and errors. Record third-party dependencies in requirements.txt.",
      "Write a README describing purpose, files, setup, usage and design choices. Check the live project page for exact file layout, function/test requirements, video requirements and submission commands.",
      "Before submitting any problem: reread its current specification, preserve required filenames and function signatures, match output formatting, remove debugging prints, and run all required checks.",
      "Use style50, check50 and submit50 only with the exact commands given in the current official specification. Passing examples is not a substitute for your own tests."
    ],
    "# Suggested work cycle\n# 1. Write an input/output example on paper.\n# 2. Implement one small function.\n# 3. Test normal, boundary and invalid cases.\n# 4. Integrate, document and review.\n# 5. Follow the current official submission instructions.",
    "These notes support understanding and independent work; the official problem specifications determine exact requirements."
  ]
];
  function notes(value) {
    const selected = value === undefined ? null : Number(value);
    const indexes = Number.isInteger(selected) && weeks[selected] ? [selected] : weeks.map((_, i) => i);
    return shell('<section class="lab-hero"><p class="lab-kicker">QUICK REFERENCE</p><h1>Short notes</h1><p>CS50P essentials, from first program to final project. Read the recap, try the example, then apply the ideas to your own work. Use the official specifications for exact problem requirements.</p></section>' +
      '<nav aria-label="Short notes sections" class="lab-card"><h2>Jump to a section</h2><div class="lab-links">' + link('#/cs50p/notes', 'All notes') + weeks.map((w,i) => link('#/cs50p/notes/'+i, label(i)+' · '+w.title)).join('') + '</div></nav>' +
      '<section class="lab-card"><h2>Before coding any problem</h2><ol><li>Identify required inputs, outputs, types and constraints.</li><li>Work a small example by hand and write pseudocode.</li><li>Choose functions and data structures; implement one step at a time.</li><li>Test normal, boundary and invalid cases; read tracebacks from the last line upward.</li><li>Compare exact formatting and run the checks from the official prompt.</li></ol></section>' +
      indexes.map(i => { const n=shortNotes[i]; return '<article class="lab-card"><p class="lab-kicker">'+label(i)+'</p><h2>'+esc(n[0])+'</h2><ul>'+n[1].map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul><h3>Small example</h3><pre><code>'+esc(n[2])+'</code></pre><p class="lab-tip"><strong>Remember:</strong> '+esc(n[3])+'</p><div class="lab-links">'+link(weekUrl(i),'Full lessons and practice')+ext(i===10?official(i):root+'notes/'+i+'/', 'Official reference')+'</div></article>'; }).join(''));
  }
  function page(kind, value) {
    if(kind==="notes") return notes(value);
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
