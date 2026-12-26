(function () {
  "use strict";
  const main = document.getElementById("main");
  const subjects = STUDY.subjects;
  const lessons = STUDY.lessons;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const subject = id => subjects.find(s => s.id === id);
  const lesson = (id, week) => lessons.find(l => l.subject === id && l.week === Number(week));
  const key = l => l.subject + "/" + l.week;
  const route = (type, l) => "#/" + type + "/" + key(l);
  const readStore = (store, name, fallback) => {
    try { return JSON.parse(store.getItem(name)) || fallback; } catch (_) { return fallback; }
  };
  const writeStore = (store, name, value) => {
    try { store.setItem(name, JSON.stringify(value)); } catch (_) {}
  };
  let progress = readStore(localStorage, "bca-study-progress-v1", {});
  let currentAttempt = null;
  let currentAttemptKey = "";
  let currentMode = "";
  let currentLesson = null;
  const state = l => progress[key(l)] || {};
  const passed = l => (state(l).exam || 0) >= 80;
  const saveProgress = () => writeStore(localStorage, "bca-study-progress-v1", progress);
  const updateProgress = (l, field, value) => {
    progress[key(l)] = Object.assign({}, state(l), {[field]: value});
    saveProgress();
  };
  const revision = l => (l.subject === "english" && l.week >= 4) || (l.subject === "computer" && l.week === 6);
  const subjectLessons = id => lessons.filter(l => l.subject === id).sort((a,b) => a.week-b.week);
  const icons = {
    math: '<path d="M19 5H6l8 9-8 9h13"/>',
    computer: '<rect x="3" y="4" width="22" height="15" rx="2"/><path d="M9 24h10M14 19v5"/>',
    problem: '<rect x="10" y="2" width="8" height="6" rx="1"/><rect x="2" y="20" width="8" height="6" rx="1"/><rect x="18" y="20" width="8" height="6" rx="1"/><path d="M14 8v6M6 20v-6h16v6"/>',
    management: '<path d="m3 10 11-6 11 6-11 6zM3 15l11 6 11-6M3 20l11 6 11-6"/>',
    english: '<path d="M4 5h20v14H12l-6 5v-5H4zM8 10h12M8 14h8"/>'
  };
  const icon = id => '<svg viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (icons[id] || "") + '</svg>';
  const badge = id => '<span class="subject-icon ' + id + '">' + icon(id) + '</span>';
  const link = (href, label, cls = "button") => '<a class="' + cls + '" href="' + esc(href) + '">' + esc(label) + '</a>';
  const crumb = items => '<nav class="crumb" aria-label="Breadcrumb">' + items.map(i => i[0] ? '<a href="' + esc(i[0]) + '">' + esc(i[1]) + '</a>' : '<span aria-current="page">' + esc(i[1]) + '</span>').join('<span aria-hidden="true"> / </span>') + '</nav>';
  const weekStatus = l => passed(l) ? "Exam passed" : state(l).read ? "Lesson read" : "Not started";
  const progressBar = (n, total) => '<span class="meter" role="progressbar" aria-label="Exams passed" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + n + '"><span style="width:' + (total ? n / total * 100 : 0) + '%"></span></span>';
  function heroArt() {
    return '<svg class="hero-art" viewBox="0 0 340 245" aria-hidden="true">' +
      '<circle cx="182" cy="119" r="97" fill="#b5d5b5"/><circle cx="182" cy="119" r="78" fill="none" stroke="#85b69a" stroke-width="1.5" stroke-dasharray="3 5"/>' +
      '<g transform="rotate(-9 157 130)" stroke="#204b41" stroke-width="2.5" stroke-linejoin="round">' +
      '<path d="M62 155h172v31H62c-12 0-12-31 0-31z" fill="#e88860"/><path d="M67 162h162v17H67c-6 0-6-17 0-17z" fill="#fff1d5"/>' +
      '<path d="M76 121h170v31H76c-11 0-11-31 0-31z" fill="#609c83"/><path d="M81 128h160v17H81c-6 0-6-17 0-17z" fill="#f4ebcf"/>' +
      '<path d="M60 87h170v31H60c-11 0-11-31 0-31z" fill="#f0c670"/><path d="M65 94h160v17H65c-6 0-6-17 0-17z" fill="#fff1d5"/>' +
      '<path d="M87 101h115M97 136h125M82 170h130" stroke="#c1aa83" stroke-width="1.4"/>' +
      '<path d="M101 89v34l8-6 8 6V89" fill="#e88860"/></g>' +
      '<g transform="rotate(12 235 70)" stroke="#204b41" stroke-width="2.5"><rect x="209" y="40" width="47" height="59" rx="5" fill="#f8edcf"/><path d="m219 56 4 4 8-9m-12 20 4 4 8-9m-12 20 4 4 8-9m6-25h11m-11 15h11m-11 15h11" fill="none"/></g>' +
      '<g fill="#f1c673"><path d="m48 63 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><circle cx="279" cy="151" r="4"/><circle cx="76" cy="210" r="3"/></g></svg>';
  }
  function home() {
    const count = lessons.filter(passed).length;
    const next = lessons.find(l => state(l).read && !passed(l)) || lessons.find(l => !passed(l)) || lessons[0];
    return '<section class="hero"><div class="hero-copy"><p class="eyebrow light">YOUR BCA LEARNING SPACE</p>' +
      '<h1>Learn one week<br>at a time.</h1><p>Clear lessons, worked examples and quick quizzes. Finish each week with a practice exam.</p>' +
      '<div class="actions">' + link(route("lesson", next), "Continue learning →", "button primary") + link("#/subjects", "Browse subjects", "button ghost") + link("#/cs50p", "Python Lab", "button ghost") + '</div></div>' +
      '<div class="art-wrap">' + heroArt() + '</div></section>' +
      '<div class="overview"><div><strong>' + subjects.length + '</strong><span>Subjects</span></div><div><strong>' + lessons.length + '</strong><span>Weekly study units</span></div><div><strong>' + count + '/' + lessons.length + '</strong><span>Exams passed</span></div>' +
      '<div class="overview-progress">' + progressBar(count, lessons.length) + link("#/progress", "View progress →", "text-link") + '</div></div>' +
      '<section class="section"><div class="section-heading"><div><p class="eyebrow">YOUR COURSES</p><h2>Pick a subject</h2></div><span class="muted">Weeks 1–6</span></div>' + subjectGrid() + '</section>';
  }
  function subjectGrid() {
    return '<div class="subject-grid">' + subjects.map(s => {
      const list = subjectLessons(s.id), count = list.filter(passed).length;
      return '<a class="subject-card" href="#/subject/' + s.id + '">' + badge(s.id) +
        '<h3>' + esc(s.name) + '</h3><p>' + esc(s.description) + '</p><div class="card-bottom">' +
        '<span>' + list.length + ' units</span><span class="card-arrow" aria-hidden="true">→</span></div>' +
        progressBar(count, list.length) + '</a>';
    }).join("") + '</div>';
  }
  function subjectsPage() {
    return '<section class="page-head"><p class="eyebrow">COURSE LIBRARY</p><h1>Subjects</h1><p>Choose a subject to explore its weekly lessons and exams.</p></section>' + subjectGrid();
  }
  function subjectPage(s) {
    const list = subjectLessons(s.id);
    return crumb([["#/subjects","Subjects"],[null,s.name]]) +
      '<section class="page-head">' + badge(s.id) + '<p class="eyebrow">SUBJECT</p><h1>' + esc(s.name) + '</h1><p>' + esc(s.description) + '</p></section>' +
      '<div class="week-list">' + list.map(l => '<article class="week-card"><div class="week-number">W' + l.week + '</div><div class="week-info"><p class="eyebrow">WEEK ' + l.week +
        (revision(l) ? ' · OPTIONAL REVISION' : '') + '</p><h2>' + esc(l.title) + '</h2><p>' + esc(l.summary) + '</p><span class="status">' + weekStatus(l) + '</span></div>' +
        '<div class="week-actions">' + link(route("lesson",l),"Study lesson →","button solid") + link(route("exam",l),"Weekly exam","text-link") + '</div></article>').join("") + '</div>';
  }
  function resources(l) {
    const s = subject(l.subject);
    let files = ['<a class="file-link" href="assets/generated/' + l.subject + '-' + l.week + '.pptx" download>Download revision PPTX ↓</a>'];
    if ((l.subject === "math" && l.week >= 2) || (l.subject === "english" && l.week >= 2 && l.week <= 3)) {
      const folder = l.subject === "math" ? "Mathematics" : "Communicative English";
      ["pdf","pptx"].forEach(ext => files.push('<a class="file-link" href="assets/' + encodeURIComponent(folder) + '/Week%20' + l.week + '.' + ext + '" download>Download ' + ext.toUpperCase() + ' slides ↓</a>'));
    }
    const local = (window.LOCAL_LIBRARY || {})[key(l)] || [];
    local.forEach(f => files.push('<a class="file-link" href="' + esc(f.url) + '" download>' + esc(f.name) + ' ↓</a>'));
    return '<section class="resources"><h2>Study resources</h2><p>Review the lesson here or open your course materials.</p><div class="resource-links">' +
      files.join("") + '<a class="file-link" href="https://lms.onlineamrita.com/courses/' + s.course + '/modules" target="_blank" rel="noopener noreferrer">Open LMS course ↗</a></div></section>';
  }
  function lessonPage(l) {
    const s = subject(l.subject);
    const weeks = subjectLessons(s.id);
    return crumb([["#/subjects","Subjects"],["#/subject/" + s.id,s.name],[null,"Week " + l.week]]) +
      '<div class="lesson-layout"><article class="lesson-body"><div class="page-head"><p class="eyebrow">' + esc(s.name) + ' · WEEK ' + l.week +
      (revision(l) ? ' · OPTIONAL REVISION' : '') + '</p><h1>' + esc(l.title) + '</h1><p>' + esc(l.summary) + '</p></div>' +
        '<p><a class="file-link" href="assets/generated/' + l.subject + '-' + l.week + '.pptx" download>Download this week’s revision PPTX ↓</a></p>' +
        (revision(l) ? '<p class="notice">This is extra revision created from earlier topics. The original lecture for this week was unavailable.</p>' : '') +
      '<div class="idea-map"><span class="eyebrow">IN THIS LESSON</span><ol>' + l.sections.map(x => '<li>' + esc(x[0]) + '</li>').join("") + '</ol></div>' +
      (window.WeeklyReading ? window.WeeklyReading.render(l.subject,l.week) : "") +
      (window.DeepStudy ? window.DeepStudy.render(l.subject,l.week) : "") +
      '<h2>Quick reference</h2>' + l.sections.map((x,i) => '<section class="lesson-section"><span class="section-index">0' + (i+1) + '</span><h2>' + esc(x[0]) + '</h2><p>' + esc(x[1]) +
      '</p><div class="example"><strong>Worked example</strong><p>' + esc(x[2]) + '</p></div></section>').join("") + resources(l) +
      '<div class="lesson-actions"><button class="button ' + (state(l).read ? "solid" : "outline") + '" data-action="read">' + (state(l).read ? "✓ Lesson read" : "Mark lesson read") + '</button>' +
      link(route("practice",l),"Try practice →","button solid") + link(route("exam",l),"Weekly exam","button outline") + '</div></article>' +
      '<aside class="week-sidebar"><p class="eyebrow">WEEKS IN THIS SUBJECT</p>' + weeks.map(w => '<a ' + (w.week === l.week ? 'aria-current="page" ' : '') + 'href="' + route("lesson",w) + '"><span>Week ' + w.week + '</span><small>' + (passed(w) ? "✓" : "") + '</small></a>').join("") + '</aside></div>';
  }
  function shuffle(items) {
    const a = items.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i+1)); [a[i],a[j]] = [a[j],a[i]]; }
    return a;
  }
  function attemptName(mode,l) { return "bca-quiz-v1-" + mode + "-" + key(l); }
  function startAttempt() {
    const n = currentMode === "exam" ? 5 : 3;
    const order = shuffle(currentLesson.questions.map((_,i) => i)).slice(0,n);
    currentAttempt = {order, options: order.map(i => shuffle(currentLesson.questions[i].slice(1,4))), answers: [], revealed: [], index: 0, finished: false};
    saveAttempt();
  }
  function saveAttempt() { writeStore(sessionStorage, currentAttemptKey, currentAttempt); }
  function quizPage(l, mode) {
    const s = subject(l.subject), exam = mode === "exam";
    const head = crumb([["#/subject/" + s.id,s.name],[route("lesson",l),"Week " + l.week],[null,exam ? "Weekly exam" : "Practice"]]) +
      '<section class="page-head"><p class="eyebrow">' + esc(s.name) + ' · WEEK ' + l.week + '</p><h1>' + (exam ? "Weekly exam" : "Practice quiz") +
      '</h1><p>' + esc(l.title) + '</p></section>';
    if (!currentAttempt) return head + '<div class="quiz-panel"><h2>' + (exam ? "Ready for the exam?" : "Check your understanding") +
      '</h2><p>' + (exam ? "Answer 5 multiple-choice questions. You need 4 out of 5 to pass. There is no time limit. Answers appear after you finish." :
      "Answer 3 questions and get an explanation after each one.") + '</p><button class="button solid" data-action="start">' + (exam ? "Start exam" : "Start practice") + ' →</button></div>';
    const a = currentAttempt;
    if (a.finished) {
      const score = a.order.filter((q,i) => a.answers[i] === l.questions[q][1]).length;
      return head + '<div class="quiz-panel"><p class="eyebrow">RESULT</p><h2>' + score + ' / ' + a.order.length + ' correct</h2><p>' +
        (exam ? (score >= 4 ? "Exam passed. Your progress is saved." : "Keep practicing. You can retry the exam.") : "Review the explanations below.") +
        '</p><div class="actions"><button class="button solid" data-action="start">Try again</button>' + link(route("lesson",l),"Review lesson","button outline") + '</div></div>' +
        '<section class="section"><h2>Answer review</h2>' + a.order.map((q,i) => {
          const item = l.questions[q], ok = a.answers[i] === item[1];
          return '<article class="review"><strong>' + (i+1) + '. ' + esc(item[0]) + '</strong><p>' + (ok ? "✓ Correct" : "Your answer: " + esc(a.answers[i])) +
            '</p><p>Correct answer: <b>' + esc(item[1]) + '</b></p><p>' + esc(item[4]) + '</p></article>';
        }).join("") + '</section>';
    }
    const item = l.questions[a.order[a.index]], chosen = a.answers[a.index], revealed = !!a.revealed[a.index];
    return head + '<div class="quiz-panel"><div class="quiz-progress"><span>Question ' + (a.index+1) + ' of ' + a.order.length +
      '</span>' + progressBar(a.index, a.order.length) + '</div><h2>' + esc(item[0]) + '</h2><fieldset class="choices"><legend class="sr-only">Choose one answer</legend>' +
      a.options[a.index].map((o,i) => '<label class="choice ' + (revealed && o === item[1] ? "correct" : "") + '"><input type="radio" name="answer" value="' + i + '"' +
        (chosen === o ? ' checked' : '') + (revealed ? ' disabled' : '') + '><span>' + esc(o) + '</span></label>').join("") + '</fieldset>' +
      (revealed ? '<div class="example" role="status"><strong>' + (chosen === item[1] ? "Correct!" : "The answer is " + esc(item[1])) +
        '</strong><p>' + esc(item[4]) + '</p></div>' : '') +
      '<div class="actions">' + (exam && a.index > 0 ? '<button class="button outline" data-action="back">← Back</button>' : '') +
      '<button class="button solid" data-action="' + (!exam && !revealed ? "check" : "next") + '"' + (chosen === undefined ? ' disabled' : '') + '>' +
      (!exam && !revealed ? "Check answer" : a.index === a.order.length-1 ? "See results" : "Next question →") + '</button></div></div>';
  }
  function progressPage() {
    const count = lessons.filter(passed).length;
    return '<section class="page-head"><p class="eyebrow">YOUR DASHBOARD</p><h1>Study progress</h1><p>Scores are saved in this browser on this device.</p></section>' +
      '<div class="quiz-panel"><h2>Python Lab</h2>' + progressBar(window.CS50Lab.stats().count,window.CS50Lab.stats().total) + link("#/cs50p","Open Python Lab →","text-link") + '</div>' +
      '<div class="quiz-panel"><h2>' + count + ' of ' + lessons.length + ' exams passed</h2>' + progressBar(count,lessons.length) + '</div>' +
      '<div class="week-list section">' + subjects.map(s => '<article class="week-card"><div class="week-info"><h2>' + esc(s.name) + '</h2>' +
        subjectLessons(s.id).map(l => '<a class="score-row" href="' + route("lesson",l) + '"><span>Week ' + l.week + ' · ' + esc(l.title) +
        '</span><span>' + (state(l).exam !== undefined ? state(l).exam + "%" : "—") + '</span></a>').join("") + '</div></article>').join("") + '</div>';
  }
  function searchPage(q) {
    const term = q.trim().toLowerCase();
    const found = term ? lessons.filter(l => [subject(l.subject).name,l.title,l.summary,...l.sections.flat()].join(" ").toLowerCase().includes(term)) : [];
    return '<section class="page-head"><p class="eyebrow">LESSON SEARCH</p><h1>Search results</h1><p>' + found.length + ' results for “' + esc(q) + '”</p></section>' +
      '<div class="week-list">' + found.map(l => '<article class="week-card"><div class="week-info"><p class="eyebrow">' + esc(subject(l.subject).name) + ' · WEEK ' + l.week +
      '</p><h2><a href="' + route("lesson",l) + '">' + esc(l.title) + '</a></h2><p>' + esc(l.summary) + '</p></div></article>').join("") + '</div>';
  }
  function render(navigate = false) {
    const raw = location.hash.replace(/^#\/?/, "") || "home";
    const [path, query = ""] = raw.split("?");
    const [page,id,week] = path.split("/");
    let html = "", l = lesson(id,week);
    if (page === "home") html = home();
    else if (page === "cs50p") html = window.CS50Lab.page(id,week);
    else if (page === "subjects") html = subjectsPage();
    else if (page === "subject" && subject(id)) html = subjectPage(subject(id));
    else if (page === "lesson" && l) html = lessonPage(l);
    else if ((page === "practice" || page === "exam") && l) {
      const name = attemptName(page,l);
      if (name !== currentAttemptKey) {
        currentAttemptKey = name;
        currentAttempt = readStore(sessionStorage,name,null);
      }
      currentMode = page; currentLesson = l;
      html = quizPage(l,page);
    } else if (page === "progress") html = progressPage();
    else if (page === "search") html = searchPage(new URLSearchParams(query).get("q") || "");
    else html = '<section class="page-head"><h1>Page not found</h1>' + link("#/subjects","Browse subjects","button solid") + '</section>';
    if (page !== "practice" && page !== "exam") { currentAttempt = null; currentAttemptKey = ""; }
    main.innerHTML = html;
    document.querySelectorAll("[data-nav]").forEach(a => {
      const active = a.dataset.nav === page || (a.dataset.nav === "subjects" && ["subject","lesson","practice","exam"].includes(page));
      if (active) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    });
    if (navigate) { window.scrollTo(0,0); main.focus({preventScroll:true}); }
  }
  main.addEventListener("change", e => {
    if (e.target.name !== "answer" || !currentAttempt) return;
    const a = currentAttempt;
    a.answers[a.index] = a.options[a.index][Number(e.target.value)];
    saveAttempt();
    const b = main.querySelector('[data-action="check"],[data-action="next"]');
    if (b) b.disabled = false;
  });
  main.addEventListener("click", e => {
    const b = e.target.closest("[data-action]");
    if (!b) return;
    const action = b.dataset.action, a = currentAttempt;
    if (action === "read") updateProgress(lesson(location.hash.split("/")[2],location.hash.split("/")[3]),"read",!state(lesson(location.hash.split("/")[2],location.hash.split("/")[3])).read);
    else if (action === "start") startAttempt();
    else if (action === "back" && a) { a.index = Math.max(0,a.index-1); saveAttempt(); }
    else if (action === "check" && a && a.answers[a.index] !== undefined) { a.revealed[a.index] = true; saveAttempt(); }
    else if (action === "next" && a && a.answers[a.index] !== undefined) {
      if (a.index < a.order.length-1) a.index++;
      else {
        a.finished = true;
        const score = Math.round(100 * a.order.filter((q,i) => a.answers[i] === currentLesson.questions[q][1]).length / a.order.length);
        const field = currentMode === "exam" ? "exam" : "practice";
        updateProgress(currentLesson,field,Math.max(state(currentLesson)[field] || 0,score));
      }
      saveAttempt();
    }
    render();
    const focus = main.querySelector(".quiz-panel h2, .lesson-actions button");
    if (focus) { focus.tabIndex = -1; focus.focus({preventScroll:true}); }
  });
  document.getElementById("search-form").addEventListener("submit", e => {
    e.preventDefault();
    location.hash = "#/search?q=" + encodeURIComponent(document.getElementById("search-input").value);
  });
  document.querySelector(".skip").addEventListener("click", e => { e.preventDefault(); main.focus(); });
  window.addEventListener("hashchange", () => render(true));
  render();
  if (["localhost","127.0.0.1"].includes(location.hostname) && new URLSearchParams(location.search).get("library") === "1") {
    const script = document.createElement("script");
    script.src = "library/index.js"; script.onload = () => render(); document.head.appendChild(script);
  }
})();
