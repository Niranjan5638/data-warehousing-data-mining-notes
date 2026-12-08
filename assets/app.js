/* ==========================================================================
   DWDM Portal — application shell
   Hash router · search · progress · quiz engine · study tools
   No build step, no dependencies.
   ========================================================================== */
(function () {
  'use strict';

  var DW = window.DWDM || { topics: [] };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------ storage */
  var store = {
    get: function (k, def) {
      try { var v = localStorage.getItem('dwdm:' + k); return v === null ? def : JSON.parse(v); }
      catch (e) { return def; }
    },
    set: function (k, v) { try { localStorage.setItem('dwdm:' + k, JSON.stringify(v)); } catch (e) {} }
  };

  var state = {
    progress: store.get('progress', {}),      // topicId -> 'prog' | 'done'
    bookmarks: store.get('bookmarks', []),    // [topicId]
    notes: store.get('notes', {}),            // topicId -> text
    recent: store.get('recent', []),          // [{id, ts}]
    history: store.get('history', [])         // quiz attempts
  };
  function save(key) { store.set(key, state[key]); }

  /* --------------------------------------------------------------- data */
  var topics = (DW.topics || []).slice();
  topics.sort(function (a, b) { return a.unit - b.unit || a.num.localeCompare(b.num, undefined, { numeric: true }); });
  var byId = {};
  topics.forEach(function (t) { byId[t.id] = t; });
  var units = (DW.units || []).slice().sort(function (a, b) { return a.n - b.n; });
  units.forEach(function (u) { u.topics = topics.filter(function (t) { return t.unit === u.n; }); });

  var totalTopics = topics.length;
  var totalMcq = topics.reduce(function (s, t) { return s + ((t.mcq || []).length); }, 0);
  var totalExamples = topics.reduce(function (s, t) { return s + ((t.examples || []).length); }, 0);

  function statusOf(id) { return state.progress[id] || 'none'; }
  function doneCount() { return topics.filter(function (t) { return statusOf(t.id) === 'done'; }).length; }
  function pct() { return totalTopics ? Math.round(doneCount() / totalTopics * 100) : 0; }
  function unitPct(u) {
    if (!u.topics.length) return 0;
    var d = u.topics.filter(function (t) { return statusOf(t.id) === 'done'; }).length;
    return Math.round(d / u.topics.length * 100);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function chipUnit(n) { return '<span class="chip chip-unit">Unit ' + n + '</span>'; }

  /* --------------------------------------------------------------- toast */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------------------------------------------------------------- nav */
  function navHTML() {
    var h = '';
    h += '<div class="nav-group"><h3>Start here</h3>';
    h += navLink('#/', 'Home', '⌂', 'home');
    h += navLink('#/syllabus', 'Syllabus map', '☰', 'syllabus');
    h += navLink('#/progress', 'My progress', '◔', 'progress');
    h += '</div>';

    h += '<div class="nav-group"><h3>Exam preparation</h3>';
    h += navLink('#/examples', 'Solved examples', '✎', 'examples', totalExamples);
    h += navLink('#/questions', 'Question bank', '?', 'questions', totalMcq);
    h += navLink('#/quiz', 'Practice quiz', '◎', 'quiz');
    h += navLink('#/formulas', 'Formula sheet', 'ƒ', 'formulas', (DW.formulas || []).length);
    h += navLink('#/revision', 'Revision centre', '⚡', 'revision');
    h += navLink('#/glossary', 'Glossary', 'A', 'glossary', (DW.glossary || []).length);
    h += navLink('#/labs', 'Interactive labs', '⚙', 'labs');
    h += navLink('#/references', 'References', '❝', 'references');
    h += '</div>';

    units.forEach(function (u) {
      var open = currentUnit === u.n ? ' open' : '';
      h += '<details class="unit-nav"' + open + '><summary><span class="chev">▸</span>' +
        '<span class="u-badge">U' + u.n + '</span><span>' + esc(u.short || u.title) + '</span></summary>' +
        '<div class="unit-topics">';
      h += navLink('#/unit/' + u.n, 'Unit overview', '≡', 'unit-' + u.n);
      u.topics.forEach(function (t) {
        var st = statusOf(t.id);
        h += '<a class="nav-link' + (currentTopic === t.id ? ' active' : '') + '" href="#/topic/' + t.id + '">' +
          '<span class="dot ' + (st === 'done' ? 'done' : st === 'prog' ? 'prog' : '') + '"></span>' +
          '<span>' + t.num + ' ' + esc(t.title) + '</span></a>';
      });
      h += '</div></details>';
    });
    return h;
  }
  function navLink(href, label, ico, key, cnt) {
    return '<a class="nav-link' + (currentRoute === key ? ' active' : '') + '" href="' + href + '">' +
      '<span class="ico" aria-hidden="true">' + ico + '</span><span>' + esc(label) + '</span>' +
      (cnt ? '<span class="cnt">' + cnt + '</span>' : '') + '</a>';
  }
  var currentRoute = 'home', currentUnit = 0, currentTopic = '';

  function paintNav() {
    $('#nav').innerHTML = navHTML();
    $('#topBar').style.width = pct() + '%';
    $('#topPct').textContent = pct() + '%';
  }

  /* -------------------------------------------------------------- router */
  function parseHash() {
    var raw = location.hash.replace(/^#\/?/, '');
    var q = '', i = raw.indexOf('?');
    if (i >= 0) { q = raw.slice(i + 1); raw = raw.slice(0, i); }
    var parts = raw.split('/').filter(Boolean);
    var params = {};
    q.split('&').forEach(function (kv) {
      if (!kv) return;
      var p = kv.split('=');
      params[decodeURIComponent(p[0])] = decodeURIComponent((p[1] || '').replace(/\+/g, ' '));
    });
    return { parts: parts, params: params };
  }

  function route() {
    var r = parseHash();
    var view = r.parts[0] || 'home';
    var arg = r.parts[1] || '';
    var html = '', after = null;

    document.body.classList.remove('nav-open');
    $('#menuBtn').setAttribute('aria-expanded', 'false');

    currentRoute = view === 'topic' ? '' : view;
    currentUnit = view === 'unit' ? parseInt(arg, 10) || 0 : (view === 'topic' && byId[arg] ? byId[arg].unit : 0);
    currentTopic = view === 'topic' ? arg : '';

    switch (view) {
      case 'home': html = viewHome(); break;
      case 'syllabus': html = viewSyllabus(); break;
      case 'unit': html = viewUnit(parseInt(arg, 10)); break;
      case 'topic': html = viewTopic(arg); after = (function (id) { return function () { if (byId[id]) bindTopic(byId[id]); }; })(arg); break;
      case 'examples': html = viewExamples(r.params); after = bindExamples; break;
      case 'questions': html = viewQuestions(r.params); after = bindQuestions; break;
      case 'formulas': html = viewFormulas(r.params); after = bindFilterScroll; break;
      case 'glossary': html = viewGlossary(); after = bindGlossary; break;
      case 'references': html = viewReferences(); break;
      case 'revision': html = viewRevision(arg); break;
      case 'quiz': html = viewQuiz(r.params); after = bindQuizPage; break;
      case 'labs': html = viewLabs(); after = bindLabsIndex; break;
      case 'progress': html = viewProgress(); after = bindProgress; break;
      default: html = viewNotFound();
    }

    if (after && typeof after === 'string') { html = after; after = null; }

    var v = $('#view');
    v.innerHTML = html;
    paintNav();
    if (typeof after === 'function') after();

    if (view === 'topic' && r.params.s) {
      var target = document.getElementById(r.params.s);
      if (target) { target.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------------------- home */
  function viewHome() {
    var c = DW.course || {};
    var recent = state.recent.map(function (r) { return byId[r.id]; }).filter(Boolean).slice(0, 4);
    var h = '';

    h += '<section class="hero">' +
      '<div class="eyebrow">' + esc(c.institute || 'IIIT Bhopal') + ' · ' + esc(c.programme || 'M.Tech Data Science') + ' · Semester I</div>' +
      '<h1>Data Warehousing and Data Mining</h1>' +
      '<p>Every topic of the DS-F-1003 syllabus — data warehouse architecture and dimensional modelling, OLAP, ETL, preprocessing, association rules, classification, clustering and complex-data mining — explained for first-time learning, with worked numericals, interactive labs and a full question bank.</p>' +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="#/unit/1">Start with Unit 1 →</a>' +
      '<a class="btn" href="#/syllabus">Syllabus map</a>' +
      '<a class="btn" href="#/quiz">Practice quiz</a>' +
      '</div>' +
      '<div class="hero-stats">' +
      '<div><b>' + totalTopics + '</b>topics mapped</div>' +
      '<div><b>' + units.length + '</b>modules</div>' +
      '<div><b>' + totalExamples + '</b>solved examples</div>' +
      '<div><b>' + totalMcq + '</b>MCQs with explanations</div>' +
      '<div><b>' + (DW.formulas || []).length + '</b>formulas</div>' +
      '</div></section>';

    /* course facts */
    h += '<div class="grid g4" style="margin-bottom:26px">' +
      stat('Course code', esc(c.code || 'DS-F-1003'), 'Compulsory · M.Tech DS') +
      stat('Modules', String(units.length), 'Syllabus coverage') +
      stat('Your progress', pct() + '%', doneCount() + ' of ' + totalTopics + ' topics done') +
      stat('Interactive labs', String((DW.labs || []).length), 'Run algorithms in the browser') +
      '</div>';

    /* objectives */
    h += '<div class="grid g2" style="margin-bottom:28px">';
    h += '<div class="card card-pad"><h2 style="margin-top:0">Course learning objectives</h2><ol>' +
      (c.objectives || []).map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ol></div>';
    h += '<div class="card card-pad"><h2 style="margin-top:0">What you should be able to do</h2><ul>' +
      (c.outcomes || []).map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul></div>';
    h += '</div>';

    /* units */
    h += '<h2>Modules</h2><div class="grid g2">';
    units.forEach(function (u) {
      h += '<a class="card card-pad tcard" href="#/unit/' + u.n + '">' +
        '<div class="top">' + chipUnit(u.n) + '<span>' + u.topics.length + ' topics</span><span class="status ' + (unitPct(u) === 100 ? 'done' : '') + '"></span></div>' +
        '<h3>' + esc(u.title) + '</h3><p>' + esc(u.blurb) + '</p>' +
        '<div class="bar" style="margin-top:12px"><i style="width:' + unitPct(u) + '%"></i></div>' +
        '</a>';
    });
    h += '</div>';

    /* recent + quick access */
    h += '<div class="grid g2" style="margin-top:26px">';
    h += '<div class="card card-pad"><h2 style="margin-top:0">Recently opened</h2>';
    if (recent.length) {
      h += '<ul style="list-style:none;padding:0;margin:0">';
      recent.forEach(function (t) {
        h += '<li style="padding:7px 0;border-bottom:1px solid var(--line-soft)"><a href="#/topic/' + t.id + '">' +
          '<b style="font-weight:600">' + esc(t.title) + '</b></a> <span class="muted" style="font-size:12.4px">· Unit ' + t.unit + '</span></li>';
      });
      h += '</ul>';
    } else {
      h += '<p class="muted">Topics you open will appear here, so you can pick up where you left off.</p>';
    }
    h += '</div>';

    h += '<div class="card card-pad"><h2 style="margin-top:0">Quick access</h2><div class="grid g2" style="gap:9px">';
    [['#/examples', 'Solved examples', 'Step-by-step numericals'],
     ['#/questions', 'Question bank', 'Short, long, numerical, MCQ'],
     ['#/formulas', 'Formula sheet', 'With variable meanings'],
     ['#/revision', 'Revision centre', 'Night-before notes'],
     ['#/labs', 'Interactive labs', 'Apriori, k-means, KNN…'],
     ['#/glossary', 'Glossary', 'Terms A–Z']].forEach(function (q) {
      h += '<a class="btn" href="' + q[0] + '" style="justify-content:flex-start;flex-direction:column;align-items:flex-start;gap:1px;padding:10px 12px">' +
        '<span>' + q[1] + '</span><span class="muted" style="font-size:11.6px;font-weight:400">' + q[2] + '</span></a>';
    });
    h += '</div></div></div>';

    /* how to use */
    h += '<div class="card card-pad" style="margin-top:26px"><h2 style="margin-top:0">How to use this portal</h2><ol>' +
      '<li><b>Read a topic</b> in the left-hand navigation. Each topic page follows the same pattern: why it matters, definitions, worked explanation, diagrams, an interactive lab where one applies, then practice questions.</li>' +
      '<li><b>Attempt the numericals first</b>, then reveal the worked solution — every example shows given data, formula, numbered steps, final answer and a check.</li>' +
      '<li><b>Mark a topic</b> as in-progress or complete with the buttons under each topic title. Progress and notes are stored in your browser only.</li>' +
      '<li><b>Revise</b> from the formula sheet and revision centre, then self-test in the practice quiz.</li>' +
      '</ol><p class="muted" style="margin-bottom:0;font-size:13px">Content is mapped to the official course syllabus. Material added beyond the prescribed textbooks is marked <span class="chip chip-teal">Supplementary</span> or <span class="chip chip-amber">Industry</span>.</p></div>';

    return h;
  }
  function stat(label, value, sub) {
    return '<div class="stat"><span>' + label + '</span><b>' + value + '</b><span>' + sub + '</span></div>';
  }

  /* ------------------------------------------------------------ syllabus */
  function viewSyllabus() {
    var c = DW.course || {};
    var h = '<div class="page-head"><h1>Syllabus map</h1><p class="lead">The official course content, module by module, with every topic linked to its study page and a live completion indicator. ' +
      '<b>' + doneCount() + ' of ' + totalTopics + '</b> topics complete (' + pct() + '%).</p></div>';

    h += '<div class="card card-pad" style="margin-bottom:22px"><div class="grid g4">' +
      stat('Programme', esc(c.programme || 'M.Tech DS'), esc(c.institute || '')) +
      stat('Course', esc(c.code || ''), 'Compulsory') +
      stat('Prerequisites', esc(c.prerequisites || 'None'), 'As per syllabus') +
      stat('Textbooks', String((DW.books || []).length), 'Prescribed + references') +
      '</div></div>';

    units.forEach(function (u) {
      var syl = (DW.syllabusText || {})[u.n] || '';
      h += '<section class="syl-unit"><header>' + chipUnit(u.n) + '<h2>' + esc(u.title) + '</h2>' +
        '<span class="muted" style="font-size:12.6px;margin-left:auto">' + u.topics.length + ' topics · ' + unitPct(u) + '% complete</span></header>';
      if (syl) h += '<div class="note" style="font-size:13.6px"><span class="label">Syllabus wording</span>' + syl + '</div>';
      h += '<div class="card" style="overflow:hidden">';
      u.topics.forEach(function (t) {
        var st = statusOf(t.id);
        var label = st === 'done' ? '<span class="chip chip-green">Complete</span>' : st === 'prog' ? '<span class="chip chip-amber">In progress</span>' : '<span class="chip chip-grey">Not started</span>';
        h += '<div class="syl-row"><span class="n">' + t.num + '</span><div><a href="#/topic/' + t.id + '">' + esc(t.title) + '</a>' +
          '<span class="sub">' + t.subtopics.map(esc).join(' · ') + '</span></div>' +
          '<span class="st">' + label + '</span></div>';
      });
      h += '</div></section>';
    });

    h += '<div class="warn"><span class="label">Note on the uploaded material</span>The course outcomes listed in the syllabus document include two generic outcomes (programming-language interpretation/compilation, computational learning theory) that do not correspond to any module in the course content. They are reproduced verbatim on the references page but are not used to define study scope here; the five modules of the course content are authoritative.</div>';

    return h;
  }

  /* ---------------------------------------------------------------- unit */
  function viewUnit(n) {
    var u = units.filter(function (x) { return x.n === n; })[0];
    if (!u) return viewNotFound();
    var h = '<div class="crumbs"><a href="#/">Home</a><span class="sep">/</span><span>Unit ' + u.n + '</span></div>';
    h += '<div class="page-head">' + chipUnit(u.n) + '<h1 style="margin-top:8px">' + esc(u.title) + '</h1>' +
      '<p class="lead">' + esc(u.blurb) + '</p>' +
      '<div class="meta"><span>' + u.topics.length + ' topics</span><span>·</span><span>' + unitPct(u) + '% complete</span>' +
      (u.lab ? '<span>·</span><span>Interactive labs available</span>' : '') + '</div></div>';

    if (u.intro) h += '<div class="card card-pad" style="margin-bottom:22px">' + u.intro + '</div>';

    h += '<div class="grid g2">';
    u.topics.forEach(function (t) {
      var st = statusOf(t.id);
      h += '<a class="tcard" href="#/topic/' + t.id + '">' +
        '<div class="top">' + chipUnit(t.unit) + '<span>Topic ' + t.num + '</span>' +
        '<span class="status ' + (st === 'done' ? 'done' : st === 'prog' ? 'prog' : '') + '"></span></div>' +
        '<h3>' + esc(t.title) + '</h3><p>' + esc(t.summary) + '</p></a>';
    });
    h += '</div>';

    h += '<div class="pager" style="margin-top:28px">' +
      (n > 1 ? '<a href="#/unit/' + (n - 1) + '"><span>Previous unit</span>Unit ' + (n - 1) + '</a>' : '<span></span>') +
      (n < units.length ? '<a class="next" href="#/unit/' + (n + 1) + '"><span>Next unit</span>Unit ' + (n + 1) + '</a>' : '') +
      '</div>';
    return h;
  }

  /* --------------------------------------------------------------- topic */
  function viewTopic(id) {
    var t = byId[id];
    if (!t) return viewNotFound();
    markRecent(t.id);
    return topicShell(t);
  }

  function topicShell(t) {
    var u = units.filter(function (x) { return x.n === t.unit; })[0] || {};
    var st = statusOf(t.id);
    var idx = topics.indexOf(t);
    var prev = topics[idx - 1], next = topics[idx + 1];
    var h = '';

    h += '<div class="crumbs"><a href="#/">Home</a><span class="sep">/</span><a href="#/unit/' + t.unit + '">Unit ' + t.unit + '</a><span class="sep">/</span><span>Topic ' + t.num + '</span></div>';

    h += '<div class="topic-grid"><article class="topic-body" id="topicBody">';
    h += '<div class="page-head"><div class="meta" style="margin-bottom:8px">' + chipUnit(t.unit) +
      '<span class="chip chip-grey">Topic ' + t.num + '</span>' +
      (t.lab ? '<span class="chip chip-teal">Interactive lab</span>' : '') +
      (t.supplementary ? '<span class="chip chip-amber">Supplementary</span>' : '') + '</div>' +
      '<h1>' + esc(t.title) + '</h1><p class="lead">' + esc(t.summary) + '</p></div>';

    h += '<div class="topic-actions">' +
      '<span style="font-size:12.4px;color:var(--ink-400);font-weight:600">Status</span>' +
      '<span class="statussel" role="group" aria-label="Topic status">' +
      '<button data-status="none" aria-pressed="' + (st === 'none') + '">Not started</button>' +
      '<button data-status="prog" aria-pressed="' + (st === 'prog') + '">In progress</button>' +
      '<button data-status="done" aria-pressed="' + (st === 'done') + '">Completed</button></span>' +
      '<button class="btn btn-sm" id="bmBtn">' + (state.bookmarks.indexOf(t.id) >= 0 ? '★ Bookmarked' : '☆ Bookmark') + '</button>' +
      '<button class="btn btn-sm" id="noteBtn">✎ My notes</button>' +
      '<button class="btn btn-sm" id="printBtn">Print topic</button>' +
      '</div>';

    h += '<div id="notesWrap" hidden style="margin:14px 0"><label for="notesArea" style="font-size:12.4px;font-weight:700;color:var(--ink-600)">Your private notes on this topic (saved in this browser)</label>' +
      '<textarea class="notes-area" id="notesArea" placeholder="Write your own summary, doubts, formulas to remember…">' + esc(state.notes[t.id] || '') + '</textarea>' +
      '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn btn-sm btn-primary" id="noteSave">Save notes</button>' +
      '<span class="muted" style="font-size:12px;align-self:center">Saved automatically when you click Save.</span></div></div>';

    h += '<div id="bodyStart">' + t.body + '</div>';

    /* examples */
    if (t.examples && t.examples.length) {
      h += '<h2 id="worked-examples">Worked examples</h2>';
      h += t.examples.map(function (ex, i) { return exampleCard(ex, t, i); }).join('');
    }

    /* lab */
    if (t.lab) {
      h += '<h2 id="lab">Interactive lab</h2><div id="labHost"><p class="muted">Loading lab…</p></div>';
    }

    /* question bank */
    h += '<h2 id="practice">Practice questions</h2>';
    if (t.mcq && t.mcq.length) {
      h += '<h3>Multiple choice</h3><div id="topicQuiz"></div>';
    }
    if (t.short && t.short.length) {
      h += '<h3>Short answer (3–5 marks)</h3>';
      h += t.short.map(function (q, i) { return qaCard(q.q, q.a, 'sa' + i); }).join('');
    }
    if (t.long && t.long.length) {
      h += '<h3>Long answer (8–12 marks)</h3>';
      h += t.long.map(function (q, i) { return qaCard(q.q, q.a, 'la' + i); }).join('');
    }
    if (t.examNote) h += '<div class="note"><span class="label">Examination note</span>' + t.examNote + '</div>';

    /* pager */
    h += '<div class="pager">' +
      (prev ? '<a href="#/topic/' + prev.id + '"><span>Previous</span>' + esc(prev.num + ' ' + prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="next" href="#/topic/' + next.id + '"><span>Next</span>' + esc(next.num + ' ' + next.title) + '</a>' : '') +
      '</div>';
    h += '</article><aside class="toc" id="toc" aria-label="On this page"></aside></div>';
    return h;
  }

  function exampleCard(ex, t, i) {
    var id = 'ex-' + t.id + '-' + i;
    var h = '<div class="ex"><header><h3>' + esc(ex.title) + '</h3><span class="spacer"></span>' +
      '<span class="chip ' + (ex.type === 'numerical' ? 'chip-teal' : 'chip-unit') + '">' + (ex.type === 'numerical' ? 'Numerical' : 'Conceptual') + '</span>' +
      '<span class="chip chip-grey">' + esc(ex.difficulty || 'intermediate') + '</span></header><div class="body">';
    h += '<div class="q">' + ex.problem + '</div>';
    h += '<button class="btn btn-sm" data-toggle="' + id + '">Show solution</button>';
    h += '<div class="sol" id="' + id + '" hidden>' + ex.solution + '</div>';
    h += '</div></div>';
    return h;
  }

  function qaCard(q, a, id) {
    return '<div class="ex"><div class="body"><div class="q"><b>Q.</b> ' + q + '</div>' +
      '<button class="btn btn-sm" data-toggle="' + id + '">Show model answer</button>' +
      '<div class="sol" id="' + id + '" hidden>' + a + '</div></div></div>';
  }

  function markRecent(id) {
    state.recent = state.recent.filter(function (r) { return r.id !== id; });
    state.recent.unshift({ id: id, ts: Date.now() });
    state.recent = state.recent.slice(0, 10);
    save('recent');
  }

  function bindTopic(t) {
    /* status */
    $$('[data-status]').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = b.getAttribute('data-status');
        if (s === 'none') delete state.progress[t.id]; else state.progress[t.id] = s;
        save('progress');
        $$('[data-status]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        paintNav();
        toast(s === 'done' ? 'Marked complete' : s === 'prog' ? 'Marked in progress' : 'Reset to not started');
      });
    });

    /* bookmark */
    var bm = $('#bmBtn');
    if (bm) bm.addEventListener('click', function () {
      var i = state.bookmarks.indexOf(t.id);
      if (i >= 0) { state.bookmarks.splice(i, 1); bm.textContent = '☆ Bookmark'; toast('Bookmark removed'); }
      else { state.bookmarks.push(t.id); bm.textContent = '★ Bookmarked'; toast('Bookmarked'); }
      save('bookmarks');
    });

    /* notes */
    var nb = $('#noteBtn');
    if (nb) nb.addEventListener('click', function () {
      var w = $('#notesWrap');
      w.hidden = !w.hidden;
      if (!w.hidden) $('#notesArea').focus();
    });
    var ns = $('#noteSave');
    if (ns) ns.addEventListener('click', function () {
      state.notes[t.id] = $('#notesArea').value;
      save('notes');
      toast('Notes saved');
    });

    var pb = $('#printBtn');
    if (pb) pb.addEventListener('click', function () { window.print(); });

    /* solution toggles */
    $$('[data-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var box = document.getElementById(b.getAttribute('data-toggle'));
        if (!box) return;
        box.hidden = !box.hidden;
        b.textContent = box.hidden ? (b.textContent.indexOf('Show') === 0 ? b.textContent : 'Show solution') : 'Hide solution';
      });
    });

    /* quiz */
    if (t.mcq && t.mcq.length) {
      var host = $('#topicQuiz');
      if (host) quiz(host, t.mcq.map(function (q) { return Object.assign({ topic: t.id, topicTitle: t.title }, q); }), { compact: true });
    }

    /* lab */
    if (t.lab) {
      var lh = $('#labHost');
      if (lh) {
        if (window.LABS && window.LABS[t.lab]) window.LABS[t.lab](lh);
        else lh.innerHTML = '<div class="empty">This lab is not available.</div>';
      }
    }

    buildToc();
  }

  function buildToc() {
    var body = $('#bodyStart');
    var toc = $('#toc');
    if (!body || !toc) return;
    var heads = $$('h2, h3', body);
    if (!heads.length) { toc.style.display = 'none'; return; }
    var h = '<h4>On this page</h4>';
    heads.forEach(function (hd, i) {
      if (!hd.id) hd.id = 'sec-' + i;
      h += '<a href="#/topic/' + currentTopic + '?s=' + hd.id + '" data-sec="' + hd.id + '" class="' + (hd.tagName === 'H3' ? 'lvl3' : '') + '">' + esc(hd.textContent) + '</a>';
    });
    toc.innerHTML = h;

    var links = $$('a', toc);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-sec') === e.target.id); });
        });
      }, { rootMargin: '-70px 0px -70% 0px' });
      heads.forEach(function (hd) { io.observe(hd); });
    }
    links.forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var el = document.getElementById(a.getAttribute('data-sec'));
        if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', '#/topic/' + currentTopic + '?s=' + a.getAttribute('data-sec')); }
      });
    });
  }

  /* -------------------------------------------------------------- quiz */
  function quiz(host, questions, opts) {
    opts = opts || {};
    var idx = 0, score = 0, answers = [];
    if (!questions.length) { host.innerHTML = '<div class="empty">No questions available.</div>'; return; }

    function render() {
      var q = questions[idx];
      var h = '<div class="quiz"><div class="qhead"><span>Question ' + (idx + 1) + ' of ' + questions.length + '</span>' +
        (q.level ? '<span class="chip chip-grey">' + esc(q.level) + '</span>' : '') +
        (q.topicTitle && !opts.compact ? '<span class="muted">' + esc(q.topicTitle) + '</span>' : '') +
        '<span class="score">Score ' + score + '</span></div>';
      h += '<div class="qtext">' + q.q + '</div><ul class="opts">';
      q.options.forEach(function (o, i) {
        h += '<li><button class="opt" data-i="' + i + '"><span class="k">' + 'ABCD'[i] + '</span><span>' + o + '</span></button></li>';
      });
      h += '</ul><div id="qfb"></div><div class="quiz-foot">' +
        '<button class="btn btn-sm" id="qprev"' + (idx === 0 ? ' disabled' : '') + '>← Previous</button>' +
        '<button class="btn btn-sm btn-primary" id="qnext">' + (idx === questions.length - 1 ? 'See result' : 'Next →') + '</button>' +
        '<span class="muted" style="font-size:12px">Correct option is highlighted after you answer.</span></div></div>';
      host.innerHTML = h;

      $$('.opt', host).forEach(function (b) {
        b.addEventListener('click', function () { pick(parseInt(b.getAttribute('data-i'), 10)); });
      });
      $('#qprev', host).addEventListener('click', function () { idx--; render(); });
      $('#qnext', host).addEventListener('click', function () {
        if (answers[idx] === undefined) { toast('Choose an option first'); return; }
        if (idx === questions.length - 1) result(); else { idx++; render(); }
      });
      if (answers[idx] !== undefined) restore();
    }

    function pick(i) {
      if (answers[idx] !== undefined) return;
      answers[idx] = i;
      var q = questions[idx];
      var ok = i === q.a;
      if (ok) score++;
      $$('.opt', host).forEach(function (b, bi) {
        b.disabled = true;
        if (bi === q.a) b.classList.add('correct');
        else if (bi === i) b.classList.add('wrong');
      });
      var fb = $('#qfb', host);
      fb.innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? 'Correct. ' : 'Not quite. ') + '</b>' + (q.exp || '') + '</div>';
      var sc = $('.score', host); if (sc) sc.textContent = 'Score ' + score;
    }

    function restore() {
      var q = questions[idx];
      $$('.opt', host).forEach(function (b, bi) {
        b.disabled = true;
        if (bi === q.a) b.classList.add('correct');
        else if (bi === answers[idx]) b.classList.add('wrong');
      });
      var ok = answers[idx] === q.a;
      $('#qfb', host).innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? 'Correct. ' : 'Not quite. ') + '</b>' + (q.exp || '') + '</div>';
    }

    function result() {
      var p = Math.round(score / questions.length * 100);
      var h = '<div class="quiz"><div class="qhead"><span>Result</span></div>' +
        '<div class="qtext">You scored ' + score + ' / ' + questions.length + ' (' + p + '%)</div>' +
        '<div class="bar" style="height:10px;margin-bottom:16px"><i style="width:' + p + '%"></i></div>';
      h += '<h4 style="margin-top:6px">Review</h4>';
      questions.forEach(function (q, i) {
        var ok = answers[i] === q.a;
        h += '<div class="review-item ' + (ok ? 'ok' : 'no') + '"><b>' + (i + 1) + '. ' + q.q + '</b><br>' +
          'Your answer: ' + (answers[i] === undefined ? '—' : q.options[answers[i]]) + '<br>' +
          'Correct: <b>' + q.options[q.a] + '</b>' + (q.exp ? '<br><span class="muted">' + q.exp + '</span>' : '') + '</div>';
      });
      h += '<div class="quiz-foot"><button class="btn btn-sm btn-primary" id="qretry">Retry this set</button>' +
        '<a class="btn btn-sm" href="#/quiz">Mixed quiz</a></div></div>';
      host.innerHTML = h;
      state.history.unshift({ ts: Date.now(), score: score, total: questions.length, label: opts.label || 'Topic quiz' });
      state.history = state.history.slice(0, 25);
      save('history');
      $('#qretry', host).addEventListener('click', function () { idx = 0; score = 0; answers = []; render(); });
    }

    render();
  }

  /* ----------------------------------------------------------- examples */
  function allExamples() {
    var out = [];
    topics.forEach(function (t) {
      (t.examples || []).forEach(function (ex, i) {
        out.push({ ex: ex, t: t, key: t.id + '-' + i });
      });
    });
    return out;
  }

  function viewExamples(p) {
    var list = allExamples();
    var unit = p.unit || '', topic = p.topic || '', type = p.type || '', diff = p.difficulty || '';
    var filtered = list.filter(function (e) {
      return (!unit || String(e.t.unit) === unit) && (!topic || e.t.id === topic) &&
        (!type || e.ex.type === type) && (!diff || e.ex.difficulty === diff);
    });
    var h = '<div class="page-head"><h1>Solved examples</h1><p class="lead">Every worked example in the course, in one searchable place: ' + list.length + ' examples. Each one gives the problem, the given data, the formula, numbered steps, the final answer and a verification.</p></div>';
    h += '<div class="filters">' +
      sel('exUnit', 'Unit', [['', 'All units']].concat(units.map(function (u) { return [u.n, 'Unit ' + u.n]; })), unit) +
      sel('exTopic', 'Topic', [['', 'All topics']].concat(topics.map(function (t) { return [t.id, t.num + ' ' + t.title]; })), topic) +
      sel('exType', 'Category', [['', 'All'], ['numerical', 'Numerical'], ['conceptual', 'Conceptual']], type) +
      sel('exDiff', 'Difficulty', [['', 'All levels'], ['basic', 'Basic'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced']], diff) +
      '<span class="results-count">' + filtered.length + ' shown</span></div>';
    h += '<div id="exList">' + (filtered.length ? filtered.map(function (e) { return exampleCard(e.ex, e.t, e.key); }).join('') : '<div class="empty">No examples match these filters.</div>') + '</div>';
    return h;
  }
  function sel(id, label, options, val) {
    return '<label class="field">' + label + '<select id="' + id + '">' + options.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('') + '</select></label>';
  }
  function bindExamples() {
    function apply() {
      var q = { unit: $('#exUnit').value, topic: $('#exTopic').value, type: $('#exType').value, difficulty: $('#exDiff').value };
      var s = Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
      location.hash = '#/examples' + (s ? '?' + s : '');
    }
    ['exUnit', 'exTopic', 'exType', 'exDiff'].forEach(function (id) {
      var el = $('#' + id); if (el) el.addEventListener('change', apply);
    });
    $$('[data-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var box = document.getElementById(b.getAttribute('data-toggle'));
        if (!box) return;
        box.hidden = !box.hidden;
        b.textContent = box.hidden ? 'Show solution' : 'Hide solution';
      });
    });
  }

  /* ---------------------------------------------------------- questions */
  function allQuestions() {
    var out = [];
    topics.forEach(function (t) {
      (t.mcq || []).forEach(function (q) { out.push({ kind: 'mcq', q: q, t: t }); });
      (t.short || []).forEach(function (q) { out.push({ kind: 'short', q: q, t: t }); });
      (t.long || []).forEach(function (q) { out.push({ kind: 'long', q: q, t: t }); });
    });
    return out;
  }

  function viewQuestions(p) {
    var all = allQuestions();
    var unit = p.unit || '', kind = p.kind || '', topic = p.topic || '';
    var f = all.filter(function (x) {
      return (!unit || String(x.t.unit) === unit) && (!kind || x.kind === kind) && (!topic || x.t.id === topic);
    });
    var counts = { mcq: all.filter(function (x) { return x.kind === 'mcq'; }).length, short: all.filter(function (x) { return x.kind === 'short'; }).length, long: all.filter(function (x) { return x.kind === 'long'; }).length };

    var h = '<div class="page-head"><h1>Question bank</h1><p class="lead">' + all.length + ' questions across all five modules: ' + counts.mcq + ' MCQs with explanations, ' + counts.short + ' short-answer and ' + counts.long + ' long-answer questions with model answers.</p></div>';
    h += '<div class="note"><span class="label">About these questions</span>No previous question paper for this course was supplied with the material. Every question here is <b>newly written practice</b> mapped to the syllabus, not a reproduction of an examination paper. Long-answer model answers are written to the 8–12 mark pattern used in Indian university M.Tech examinations: definition, explanation, diagram/table, example, and one line on limitations.</div>';
    h += '<div class="filters">' +
      sel('qUnit', 'Unit', [['', 'All units']].concat(units.map(function (u) { return [u.n, 'Unit ' + u.n]; })), unit) +
      sel('qKind', 'Type', [['', 'All types'], ['mcq', 'MCQ'], ['short', 'Short answer'], ['long', 'Long answer']], kind) +
      sel('qTopic', 'Topic', [['', 'All topics']].concat(topics.map(function (t) { return [t.id, t.num + ' ' + t.title]; })), topic) +
      '<span class="results-count">' + f.length + ' shown</span></div>';

    if (kind === 'mcq' || !kind) {
      var mcqs = f.filter(function (x) { return x.kind === 'mcq'; });
      if (mcqs.length && kind === 'mcq') {
        h += '<h2>MCQ practice (' + mcqs.length + ')</h2><div id="bankQuiz"></div>';
      }
    }
    h += '<div id="qList">';
    f.forEach(function (x, i) {
      if (x.kind === 'mcq') {
        h += '<div class="ex"><header><h3>' + esc(x.t.num + ' · ' + x.t.title) + '</h3><span class="spacer"></span><span class="chip chip-grey">MCQ</span></header><div class="body">' +
          '<div class="q">' + x.q.q + '</div><ul style="margin:0 0 10px">' + x.q.options.map(function (o, oi) {
            return '<li>' + 'ABCD'[oi] + '. ' + o + '</li>';
          }).join('') + '</ul>' +
          '<button class="btn btn-sm" data-toggle="mcq' + i + '">Show answer</button>' +
          '<div class="sol" id="mcq' + i + '" hidden><div class="ans"><b>Answer: ' + 'ABCD'[x.q.a] + '.</b> ' + x.q.exp + '</div></div></div></div>';
      } else {
        h += '<div class="ex"><header><h3>' + esc(x.t.num + ' · ' + x.t.title) + '</h3><span class="spacer"></span><span class="chip ' + (x.kind === 'long' ? 'chip-amber' : 'chip-grey') + '">' + (x.kind === 'long' ? 'Long answer' : 'Short answer') + '</span></header><div class="body">' +
          '<div class="q"><b>Q.</b> ' + x.q.q + '</div>' +
          '<button class="btn btn-sm" data-toggle="qa' + i + '">Show model answer</button>' +
          '<div class="sol" id="qa' + i + '" hidden>' + x.q.a + '</div></div></div>';
      }
    });
    h += '</div>';
    return h;
  }
  function bindQuestions() {
    function apply() {
      var q = { unit: $('#qUnit').value, kind: $('#qKind').value, topic: $('#qTopic').value };
      var s = Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
      location.hash = '#/questions' + (s ? '?' + s : '');
    }
    ['qUnit', 'qKind', 'qTopic'].forEach(function (id) { var el = $('#' + id); if (el) el.addEventListener('change', apply); });
    $$('[data-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var box = document.getElementById(b.getAttribute('data-toggle'));
        if (!box) return;
        box.hidden = !box.hidden;
        b.textContent = box.hidden ? (b.textContent.indexOf('model') > 0 ? 'Show model answer' : 'Show answer') : 'Hide answer';
      });
    });
    var bq = $('#bankQuiz');
    if (bq) {
      var list = allQuestions().filter(function (x) { return x.kind === 'mcq'; });
      var params = parseHash().params;
      if (params.unit) list = list.filter(function (x) { return String(x.t.unit) === params.unit; });
      if (params.topic) list = list.filter(function (x) { return x.t.id === params.topic; });
      list = list.map(function (x) { return Object.assign({ topicTitle: x.t.num + ' ' + x.t.title }, x.q); });
      quiz(bq, list, { label: 'MCQ practice' });
    }
  }

  /* ----------------------------------------------------------- formulas */
  function viewFormulas(p) {
    var fs = (DW.formulas || []).slice();
    var unit = p.unit || '';
    if (unit) fs = fs.filter(function (f) { return String(f.unit) === unit; });
    var h = '<div class="page-head"><h1>Formula sheet</h1><p class="lead">Every formula used in the course, with what each symbol means, when the formula is valid, and a worked number so you can check your own arithmetic.</p></div>';
    h += '<div class="filters">' + sel('fUnit', 'Unit', [['', 'All units']].concat(units.map(function (u) { return [u.n, 'Unit ' + u.n]; })), unit) +
      '<span class="results-count">' + fs.length + ' formulas</span></div>';
    h += '<div class="grid g2">';
    fs.forEach(function (f) {
      h += '<div class="card card-pad"><div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">' + chipUnit(f.unit) +
        '<span class="chip chip-grey" style="margin-left:auto">' + esc(f.topic || '') + '</span></div>' +
        '<h3 style="margin-top:0">' + esc(f.name) + '</h3>' +
        '<div class="formula" style="margin-bottom:10px"><span class="fx">' + f.formula + '</span></div>' +
        '<p style="font-size:13.8px;margin-bottom:8px"><b>Symbols.</b> ' + f.symbols + '</p>' +
        (f.condition ? '<p style="font-size:13.4px;color:var(--ink-400);margin-bottom:8px"><b>Valid when.</b> ' + f.condition + '</p>' : '') +
        '<div class="note" style="margin-bottom:0;font-size:13.6px"><span class="label">Example</span>' + f.example + '</div></div>';
    });
    h += '</div>';
    return h;
  }
  function bindFilterScroll() {
    var el = $('#fUnit');
    if (el) el.addEventListener('change', function () { location.hash = '#/formulas' + (el.value ? '?unit=' + el.value : ''); });
  }

  /* ----------------------------------------------------------- glossary */
  function viewGlossary() {
    var g = (DW.glossary || []).slice().sort(function (a, b) { return a.t.toLowerCase().localeCompare(b.t.toLowerCase()); });
    var letters = {};
    g.forEach(function (x) { var L = x.t[0].toUpperCase(); (letters[L] = letters[L] || []).push(x); });
    var alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (L) {
      return letters[L] ? '<a href="#L-' + L + '">' + L + '</a>' : '<a class="dis">' + L + '</a>';
    }).join('');
    var h = '<div class="page-head"><h1>Glossary</h1><p class="lead">' + g.length + ' terms used across the course, in plain language. Use the search box to filter.</p></div>';
    h += '<div class="filters"><label class="field">Find a term<input type="search" id="gSearch" placeholder="e.g. drill-down, support, entropy"></label>' +
      '<span class="results-count" id="gCount">' + g.length + ' terms</span></div>';
    h += '<div class="alpha-nav">' + alpha + '</div><div id="gList">';
    Object.keys(letters).sort().forEach(function (L) {
      h += '<div class="gloss-letter" id="L-' + L + '">' + L + '</div>';
      letters[L].forEach(function (x) {
        h += '<dl class="gloss-item" data-term="' + esc((x.t + ' ' + x.d).toLowerCase()) + '"><dt>' + esc(x.t) +
          (x.unit ? '<span class="chip chip-grey">U' + x.unit + '</span>' : '') + '</dt><dd>' + x.d + '</dd></dl>';
      });
    });
    h += '</div>';
    return h;
  }
  function bindGlossary() {
    var s = $('#gSearch');
    if (!s) return;
    s.addEventListener('input', function () {
      var q = s.value.toLowerCase().trim(), n = 0;
      $$('.gloss-item').forEach(function (el) {
        var hit = !q || el.getAttribute('data-term').indexOf(q) >= 0;
        el.style.display = hit ? '' : 'none';
        if (hit) n++;
      });
      $$('.gloss-letter').forEach(function (el) {
        var any = false, nx = el.nextElementSibling;
        while (nx && !nx.classList.contains('gloss-letter')) { if (nx.style.display !== 'none') any = true; nx = nx.nextElementSibling; }
        el.style.display = any ? '' : 'none';
      });
      $('#gCount').textContent = n + ' terms';
    });
  }

  /* --------------------------------------------------------- references */
  function viewReferences() {
    var b = DW.books || [], r = DW.references || [];
    var h = '<div class="page-head"><h1>References and further reading</h1><p class="lead">The prescribed textbooks, standard academic papers and official technical documentation used to verify the content of this portal.</p></div>';
    h += '<h2>Prescribed textbooks and references</h2><div class="table-wrap"><table><thead><tr><th>Type</th><th>Title</th><th>Authors</th><th>Publisher / year</th></tr></thead><tbody>';
    b.forEach(function (x) {
      h += '<tr><td><span class="chip ' + (x.type === 'Textbook' ? 'chip-unit' : 'chip-grey') + '">' + esc(x.type) + '</span></td>' +
        '<td>' + esc(x.title) + '</td><td>' + esc(x.authors) + '</td><td>' + esc(x.pub) + '</td></tr>';
    });
    h += '</tbody></table></div>';

    h += '<h2>Online sources used for verification</h2>' +
      '<p>Links point to stable official documentation and publisher pages. Where a paper has no free canonical URL, its venue and year are given so it can be located in the library or a digital library.</p>' +
      '<div class="table-wrap"><table><thead><tr><th>Resource</th><th>Author / organisation</th><th>Type</th><th>Topic</th><th>Link</th></tr></thead><tbody>';
    r.forEach(function (x) {
      h += '<tr><td>' + esc(x.title) + '</td><td>' + esc(x.author) + '</td><td>' + esc(x.type) + '</td><td>' + esc(x.topic) + '</td>' +
        '<td>' + (x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.linkText || 'Open') + '</a>' : '<span class="muted">' + esc(x.where || 'Print') + '</span>') + '</td></tr>';
    });
    h += '</tbody></table></div>';

    h += '<h2>Course outcomes as stated in the syllabus</h2><div class="table-wrap"><table><thead><tr><th>CO</th><th>Statement (verbatim)</th><th>Coverage in this portal</th></tr></thead><tbody>';
    (DW.courseOutcomes || []).forEach(function (x) {
      h += '<tr><td>' + esc(x.co) + '</td><td>' + esc(x.text) + '</td><td>' + x.note + '</td></tr>';
    });
    h += '</tbody></table></div>';
    h += '<div class="warn"><span class="label">Discrepancy noted</span>CO1 (programming-language interpretation and compilation) and CO3 (computational learning theory) do not map to any module of the course content. They appear to have been carried over from another course template. The module content and the four course learning objectives are internally consistent and have been followed here.</div>';
    return h;
  }

  /* ----------------------------------------------------------- revision */
  function viewRevision(unitArg) {
    var rev = DW.revision || [];
    var sel = parseInt(unitArg, 10) || 0;
    var h = '<div class="page-head"><h1>Revision centre</h1><p class="lead">Condensed, exam-ready material: key definitions, comparison tables, formula summaries, common mistakes and the questions most worth preparing. Use this in the last 48 hours before an examination.</p></div>';
    h += '<div class="filters"><label class="field">Show<select id="rUnit"><option value="0">All units</option>' +
      rev.map(function (r) { return '<option value="' + r.unit + '"' + (sel === r.unit ? ' selected' : '') + '>Unit ' + r.unit + '</option>'; }).join('') +
      '</select></label><a class="btn btn-sm" href="#/formulas" style="margin-left:auto">Formula sheet</a>' +
      '<a class="btn btn-sm" href="#/quiz">Take a quiz</a></div>';

    rev.filter(function (r) { return !sel || r.unit === sel; }).forEach(function (r) {
      var u = units.filter(function (x) { return x.n === r.unit; })[0] || {};
      h += '<section style="margin-bottom:32px"><div style="display:flex;gap:10px;align-items:center;margin-bottom:12px">' + chipUnit(r.unit) +
        '<h2 style="margin:0;font-size:19px">' + esc(u.title || '') + '</h2></div>';
      h += '<div class="grid g2">';
      h += '<div class="card card-pad"><h3 style="margin-top:0">Definitions to reproduce exactly</h3><ul style="margin-bottom:0">' +
        r.defs.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul></div>';
      h += '<div class="card card-pad"><h3 style="margin-top:0">Common mistakes</h3><ul style="margin-bottom:0">' +
        r.mistakes.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul></div>';
      h += '</div>';
      if (r.tables && r.tables.length) {
        h += '<h3>Comparison tables worth memorising</h3>';
        r.tables.forEach(function (t) { h += '<h4>' + t.title + '</h4>' + t.html; });
      }
      if (r.formulas && r.formulas.length) {
        h += '<div class="card card-pad" style="margin-top:14px"><h3 style="margin-top:0">Formulas</h3><ul style="margin-bottom:0">' +
          r.formulas.map(function (f) { return '<li><code>' + f + '</code></li>'; }).join('') + '</ul></div>';
      }
      if (r.questions && r.questions.length) {
        h += '<div class="card card-pad" style="margin-top:14px"><h3 style="margin-top:0">Prepare these questions first</h3><ol style="margin-bottom:0">' +
          r.questions.map(function (q) { return '<li>' + q + '</li>'; }).join('') + '</ol></div>';
      }
      h += '</section>';
    });

    var el = $('#rUnit');
    if (el) el.addEventListener('change', function () { location.hash = '#/revision' + (el.value !== '0' ? '/' + el.value : ''); });
    return h;
  }

  /* --------------------------------------------------------------- quiz page */
  function viewQuiz(p) {
    var all = [];
    topics.forEach(function (t) { (t.mcq || []).forEach(function (q) { all.push(Object.assign({ topicTitle: t.num + ' ' + t.title, unit: t.unit }, q)); }); });
    var unit = p.unit || '', level = p.level || '', n = p.n || '10';
    var pool = all.filter(function (q) { return (!unit || String(q.unit) === unit) && (!level || q.level === level); });
    var h = '<div class="page-head"><h1>Practice quiz</h1><p class="lead">Randomised multiple-choice practice drawn from all ' + all.length + ' questions in the bank, with instant feedback and an explanation for every answer.</p></div>';
    h += '<div class="filters">' +
      sel('zUnit', 'Unit', [['', 'All units']].concat(units.map(function (u) { return [u.n, 'Unit ' + u.n]; })), unit) +
      sel('zLevel', 'Difficulty', [['', 'All levels'], ['basic', 'Basic'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced']], level) +
      sel('zN', 'Questions', [['5', '5'], ['10', '10'], ['15', '15'], ['20', '20']], n) +
      '<button class="btn btn-primary btn-sm" id="zStart" style="margin-bottom:1px">Start quiz</button>' +
      '<span class="results-count">' + pool.length + ' available</span></div>';
    h += '<div id="quizHost"></div>';
    return h;
  }
  function bindQuizPage() {
    function start() {
      var unit = $('#zUnit').value, level = $('#zLevel').value, n = parseInt($('#zN').value, 10);
      var all = [];
      topics.forEach(function (t) { (t.mcq || []).forEach(function (q) { all.push(Object.assign({ topicTitle: t.num + ' ' + t.title, unit: t.unit }, q)); }); });
      var pool = all.filter(function (q) { return (!unit || String(q.unit) === unit) && (!level || q.level === level); });
      pool = pool.sort(function () { return Math.random() - 0.5; }).slice(0, n);
      quiz($('#quizHost'), pool, { label: 'Mixed quiz' });
      $('#quizHost').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    ['zUnit', 'zLevel', 'zN'].forEach(function (id) {
      var el = $('#' + id);
      if (el) el.addEventListener('change', function () {
        var q = { unit: $('#zUnit').value, level: $('#zLevel').value, n: $('#zN').value };
        var s = Object.keys(q).filter(function (k) { return q[k] && !(k === 'n' && q[k] === '10'); }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
        history.replaceState(null, '', '#/quiz' + (s ? '?' + s : ''));
      });
    });
    var sb = $('#zStart');
    if (sb) sb.addEventListener('click', start);
    if (parseHash().params.auto) start();
  }

  /* --------------------------------------------------------------- labs */
  function viewLabs() {
    var labs = DW.labs || [];
    var h = '<div class="page-head"><h1>Interactive labs</h1><p class="lead">' + labs.length + ' working demonstrations of the course algorithms. Change the data and watch the algorithm run — every number is computed live in your browser, not pre-recorded.</p></div>';
    h += '<div class="grid g2">';
    labs.forEach(function (l) {
      h += '<div class="card card-pad"><div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">' + chipUnit(l.unit) +
        '<span class="chip chip-grey" style="margin-left:auto">' + esc(l.topic) + '</span></div>' +
        '<h3 style="margin-top:0">' + esc(l.title) + '</h3><p style="font-size:13.6px;color:var(--ink-400)">' + esc(l.blurb) + '</p>' +
        '<a class="btn btn-sm btn-primary" href="#/topic/' + l.topicId + '?s=lab">Open lab →</a></div>';
    });
    h += '</div>';
    return h;
  }
  function bindLabsIndex() {}

  /* ------------------------------------------------------------ progress */
  function viewProgress() {
    var h = '<div class="page-head"><h1>My progress</h1><p class="lead">Stored only in this browser (localStorage). Nothing is uploaded anywhere.</p></div>';
    h += '<div class="grid g4" style="margin-bottom:22px">' +
      stat('Overall', pct() + '%', doneCount() + ' / ' + totalTopics + ' topics') +
      stat('In progress', String(topics.filter(function (t) { return statusOf(t.id) === 'prog'; }).length), 'topics started') +
      stat('Bookmarks', String(state.bookmarks.length), 'saved topics') +
      stat('Quiz attempts', String(state.history.length), 'recorded') + '</div>';

    h += '<div class="card card-pad" style="margin-bottom:22px"><h2 style="margin-top:0">Unit-wise completion</h2>';
    units.forEach(function (u) {
      var d = u.topics.filter(function (t) { return statusOf(t.id) === 'done'; }).length;
      h += '<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-size:13.4px"><a href="#/unit/' + u.n + '">Unit ' + u.n + ' · ' + esc(u.title) + '</a><span class="muted">' + d + '/' + u.topics.length + '</span></div>' +
        '<div class="bar"><i style="width:' + unitPct(u) + '%"></i></div></div>';
    });
    h += '<div class="legend"><span><i style="background:#4f5ee0"></i>completed</span><span><i style="background:#e6ebf5"></i>remaining</span></div></div>';

    h += '<div class="grid g2">';
    h += '<div class="card card-pad"><h2 style="margin-top:0">Bookmarked topics</h2>';
    if (state.bookmarks.length) {
      h += '<ul style="margin-bottom:0">' + state.bookmarks.map(function (id) {
        var t = byId[id]; return t ? '<li><a href="#/topic/' + id + '">' + esc(t.num + ' ' + t.title) + '</a></li>' : '';
      }).join('') + '</ul>';
    } else h += '<p class="muted" style="margin-bottom:0">No bookmarks yet. Use the ☆ button on any topic page.</p>';
    h += '</div>';

    h += '<div class="card card-pad"><h2 style="margin-top:0">Recent quiz attempts</h2>';
    if (state.history.length) {
      h += '<div class="table-wrap" style="margin-bottom:0"><table><thead><tr><th>When</th><th>Set</th><th class="num">Score</th></tr></thead><tbody>' +
        state.history.slice(0, 8).map(function (a) {
          return '<tr><td>' + new Date(a.ts).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) + '</td><td>' + esc(a.label) + '</td><td class="num">' + a.score + '/' + a.total + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    } else h += '<p class="muted" style="margin-bottom:0">No attempts yet. <a href="#/quiz">Start a quiz</a>.</p>';
    h += '</div></div>';

    /* notes */
    var noted = Object.keys(state.notes).filter(function (k) { return (state.notes[k] || '').trim(); });
    h += '<div class="card card-pad" style="margin-top:22px"><h2 style="margin-top:0">My notes (' + noted.length + ')</h2>';
    if (noted.length) {
      noted.forEach(function (id) {
        var t = byId[id]; if (!t) return;
        h += '<div style="padding:10px 0;border-bottom:1px solid var(--line-soft)"><a href="#/topic/' + id + '"><b>' + esc(t.num + ' ' + t.title) + '</b></a>' +
          '<div style="font-size:13.4px;color:var(--ink-600);white-space:pre-wrap;margin-top:4px">' + esc(state.notes[id]) + '</div></div>';
      });
    } else h += '<p class="muted">Notes you write on topic pages appear here.</p>';
    h += '</div>';

    h += '<div class="card card-pad" style="margin-top:22px"><h2 style="margin-top:0">Reset</h2><p style="font-size:13.6px;color:var(--ink-400)">Clears progress, bookmarks, notes and quiz history in this browser. This cannot be undone.</p>' +
      '<button class="btn btn-sm" id="resetBtn">Reset all my data</button> <button class="btn btn-sm" id="exportBtn">Export my data as JSON</button></div>';
    return h;
  }
  function bindProgress() {
    var rb = $('#resetBtn');
    if (rb) rb.addEventListener('click', function () {
      if (!confirm('Delete all progress, bookmarks, notes and quiz history stored in this browser?')) return;
      state.progress = {}; state.bookmarks = []; state.notes = {}; state.history = []; state.recent = [];
      ['progress', 'bookmarks', 'notes', 'history', 'recent'].forEach(save);
      route(); toast('All local data cleared');
    });
    var eb = $('#exportBtn');
    if (eb) eb.addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'dwdm-progress.json';
      document.body.appendChild(a); a.click(); a.remove();
      toast('Exported dwdm-progress.json');
    });
  }

  function viewNotFound() {
    return '<div class="empty" style="padding:60px 20px"><h1 style="font-size:22px">Page not found</h1>' +
      '<p>The address you followed does not exist in this portal.</p><a class="btn btn-primary" href="#/">Back to home</a></div>';
  }

  /* -------------------------------------------------------------- search */
  var INDEX = null;
  function buildIndex() {
    var idx = [];
    topics.forEach(function (t) {
      idx.push({ kind: 'Topic', title: t.num + ' ' + t.title, sub: 'Unit ' + t.unit + ' · ' + (t.summary || ''), url: '#/topic/' + t.id, text: (t.title + ' ' + t.subtopics.join(' ') + ' ' + (t.summary || '')).toLowerCase() });
      var div = document.createElement('div');
      div.innerHTML = t.body;
      var cur = null;
      Array.prototype.forEach.call(div.childNodes, function (node) {
        if (node.nodeType !== 1) return;
        if (node.tagName === 'H2') {
          if (!node.id) node.id = 'h-' + idx.length;
          cur = { kind: 'Section', title: node.textContent, sub: t.num + ' ' + t.title, url: '#/topic/' + t.id + '?s=' + node.id, text: '' };
          idx.push(cur);
        } else if (cur) {
          cur.text += ' ' + node.textContent;
        }
      });
      idx.forEach(function (e) { if (e.text) e.text = e.text.replace(/\s+/g, ' ').toLowerCase(); });
    });
    (DW.formulas || []).forEach(function (f, i) {
      idx.push({ kind: 'Formula', title: f.name, sub: 'Unit ' + f.unit + ' · ' + f.topic, url: '#/formulas?unit=' + f.unit, text: (f.name + ' ' + f.formula + ' ' + f.symbols).replace(/<[^>]+>/g, ' ').toLowerCase() });
    });
    (DW.glossary || []).forEach(function (g) {
      idx.push({ kind: 'Glossary', title: g.t, sub: g.d.replace(/<[^>]+>/g, '').slice(0, 90), url: '#/glossary', text: (g.t + ' ' + g.d.replace(/<[^>]+>/g, '')).toLowerCase() });
    });
    INDEX = idx;
  }

  var pal = { open: false, sel: 0, hits: [] };
  function openPalette() {
    if (!INDEX) buildIndex();
    pal.open = true; pal.sel = 0;
    var p = $('#palette');
    p.classList.add('show');
    $('#paletteInput').value = '';
    $('#paletteInput').focus();
    renderHits('');
  }
  function closePalette() {
    pal.open = false;
    $('#palette').classList.remove('show');
  }
  function renderHits(q) {
    q = q.trim().toLowerCase();
    var hits;
    if (!q) {
      hits = INDEX.filter(function (e) { return e.kind === 'Topic'; }).slice(0, 7);
    } else {
      var terms = q.split(/\s+/);
      hits = INDEX.map(function (e) {
        var score = 0;
        terms.forEach(function (tm) {
          if (e.title.toLowerCase().indexOf(tm) >= 0) score += 6;
          if (e.text.indexOf(tm) >= 0) score += 2;
          if (e.sub && e.sub.toLowerCase().indexOf(tm) >= 0) score += 1;
        });
        return { e: e, score: score };
      }).filter(function (x) { return x.score > 0; })
        .sort(function (a, b) { return b.score - a.score; })
        .slice(0, 12).map(function (x) { return x.e; });
    }
    pal.hits = hits;
    pal.sel = 0;
    var h = '';
    if (!hits.length) h = '<div class="empty" style="border:0;padding:24px">No matches for “' + esc(q) + '”. Try “apriori”, “snowflake”, “entropy”, “DBSCAN”.</div>';
    hits.forEach(function (e, i) {
      var snip = e.text ? snippet(e.text, q) : esc(e.sub || '');
      h += '<a class="hit' + (i === 0 ? ' sel' : '') + '" href="' + e.url + '" data-i="' + i + '"><b>' + hl(e.title, q) + '</b><span>' + e.kind + ' · ' + (snip || esc(e.sub || '')) + '</span></a>';
    });
    $('#paletteHits').innerHTML = h;
    $$('#paletteHits .hit').forEach(function (a) {
      a.addEventListener('click', function () { closePalette(); });
    });
  }
  function snippet(text, q) {
    if (!q) return esc(text.slice(0, 110));
    var i = text.indexOf(q.split(/\s+/)[0]);
    if (i < 0) return esc(text.slice(0, 110));
    var s = Math.max(0, i - 40);
    var out = text.slice(s, s + 130);
    return (s > 0 ? '…' : '') + hl(out, q) + '…';
  }
  function hl(text, q) {
    var out = esc(text);
    if (!q) return out;
    q.split(/\s+/).filter(Boolean).forEach(function (tm) {
      var re = new RegExp('(' + tm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      out = out.replace(re, '<mark>$1</mark>');
    });
    return out;
  }

  /* --------------------------------------------------------------- init */
  function init() {
    paintNav();
    route();

    window.addEventListener('hashchange', function () { route(); });

    $('#menuBtn').addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      this.setAttribute('aria-expanded', String(open));
    });

    $('#searchBtn').addEventListener('click', openPalette);
    $('#palette').addEventListener('click', function (e) { if (e.target === this) closePalette(); });
    $('#paletteInput').addEventListener('input', function () { renderHits(this.value); });
    $('#paletteInput').addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closePalette(); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!pal.hits.length) return;
        pal.sel = (pal.sel + (e.key === 'ArrowDown' ? 1 : -1) + pal.hits.length) % pal.hits.length;
        $$('#paletteHits .hit').forEach(function (a, i) { a.classList.toggle('sel', i === pal.sel); });
        var el = $$('#paletteHits .hit')[pal.sel];
        if (el) el.scrollIntoView({ block: 'nearest' });
        return;
      }
      if (e.key === 'Enter') {
        var hit = pal.hits[pal.sel];
        if (hit) { location.hash = hit.url; closePalette(); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openPalette(); }
      if (e.key === 'Escape' && pal.open) closePalette();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
