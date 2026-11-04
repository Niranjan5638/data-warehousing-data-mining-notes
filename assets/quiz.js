/* ==========================================================================
   Quiz engine — question bank renderer and timed mock tests.
   Depends on window.DWM_QUESTIONS (assets/questions.js).
   ========================================================================== */
(function () {
  'use strict';
  var Q = window.DWM_QUESTIONS || [];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ---------------- question bank --------------------------------------- */
  function initBank() {
    var root = document.getElementById('qb-root');
    if (!root) return;
    var filterM = document.getElementById('qb-module');
    var filterD = document.getElementById('qb-diff');
    var stats = document.getElementById('qb-stats');

    function draw() {
      var m = filterM ? filterM.value : 'all';
      var d = filterD ? filterD.value : 'all';
      var list = Q.filter(function (q) {
        return (m === 'all' || String(q.m) === m) && (d === 'all' || q.d === d);
      });
      root.innerHTML = '';
      if (stats) stats.textContent = list.length + ' question' + (list.length === 1 ? '' : 's') + ' shown of ' + Q.length + ' in the bank.';

      var byModule = {};
      list.forEach(function (q) { (byModule[q.m] = byModule[q.m] || []).push(q); });

      Object.keys(byModule).sort().forEach(function (key) {
        var h = document.createElement('h3');
        h.textContent = 'Module ' + key + ' — ' + byModule[key].length + ' questions';
        h.style.marginTop = '26px';
        root.appendChild(h);

        byModule[key].forEach(function (q, i) {
          var card = document.createElement('div');
          card.className = 'qcard';

          var head = document.createElement('div');
          head.className = 'qcard-head';
          head.innerHTML = '<span class="pill">' + esc(q.t) + '</span> <span class="pill ' + (q.d === 'hard' ? 'supp' : '') + '">' + esc(q.d) + '</span>';
          card.appendChild(head);

          var qt = document.createElement('p');
          qt.className = 'qcard-q';
          qt.innerHTML = '<strong>Q' + (i + 1) + '.</strong> ' + esc(q.q);
          card.appendChild(qt);

          var opts = document.createElement('div');
          opts.className = 'qcard-opts';
          var answered = false;
          q.o.forEach(function (text, idx) {
            var b = document.createElement('button');
            b.className = 'opt';
            b.textContent = String.fromCharCode(65 + idx) + '. ' + text;
            b.addEventListener('click', function () {
              if (answered) return;
              answered = true;
              b.classList.add(idx === q.a ? 'correct' : 'wrong');
              if (idx !== q.a) opts.children[q.a].classList.add('correct');
              fb.classList.add('show');
            });
            opts.appendChild(b);
          });
          card.appendChild(opts);

          var fb = document.createElement('div');
          fb.className = 'fb';
          fb.innerHTML = '<strong>Answer: ' + String.fromCharCode(65 + q.a) + '.</strong> ' + esc(q.why);
          card.appendChild(fb);

          root.appendChild(card);
        });
      });
    }

    if (filterM) filterM.addEventListener('change', draw);
    if (filterD) filterD.addEventListener('change', draw);
    draw();
  }

  /* ---------------- mock test ------------------------------------------- */
  function initMock() {
    var root = document.getElementById('mock-root');
    if (!root) return;

    var cfg = { module: 'all', count: 10, minutes: 10 };
    var state = null;   // {questions, answers, started, timerId, endsAt}

    var setup = document.getElementById('mock-setup');
    var stage = document.getElementById('mock-stage');
    var result = document.getElementById('mock-result');

    function pick() {
      var pool = Q.filter(function (q) { return cfg.module === 'all' || String(q.m) === cfg.module; });
      var shuffled = pool.slice().sort(function () { return Math.random() - 0.5; });
      return shuffled.slice(0, Math.min(cfg.count, shuffled.length));
    }

    function start() {
      state = { questions: pick(), answers: new Array(cfg.count).fill(-1), endsAt: Date.now() + cfg.minutes * 60000 };
      if (setup) setup.style.display = 'none';
      if (result) { result.innerHTML = ''; result.style.display = 'none'; }
      stage.style.display = 'block';
      drawTest();
      state.timerId = setInterval(tick, 500);
      tick();
    }

    function tick() {
      var left = Math.max(0, Math.round((state.endsAt - Date.now()) / 1000));
      var t = document.getElementById('mock-timer');
      if (t) t.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
      if (left <= 0) { clearInterval(state.timerId); submit(); }
    }

    function drawTest() {
      stage.innerHTML = '';
      var bar = document.createElement('div');
      bar.className = 'sqlbar';
      bar.innerHTML = '<span id="mock-timer" style="font-family:var(--font-mono);font-size:15px;font-weight:600">—</span>' +
        '<span class="sql-note">' + state.questions.length + ' questions · ' + cfg.minutes + ' minutes</span>';
      var submitBtn = document.createElement('button');
      submitBtn.textContent = 'Submit test';
      submitBtn.addEventListener('click', submit);
      bar.appendChild(submitBtn);
      stage.appendChild(bar);

      state.questions.forEach(function (q, i) {
        var card = document.createElement('div');
        card.className = 'qcard';
        card.innerHTML = '<p class="qcard-q"><strong>Q' + (i + 1) + '.</strong> ' + esc(q.q) + '</p>';
        var opts = document.createElement('div');
        opts.className = 'qcard-opts';
        q.o.forEach(function (text, idx) {
          var b = document.createElement('button');
          b.className = 'opt';
          b.textContent = String.fromCharCode(65 + idx) + '. ' + text;
          b.addEventListener('click', function () {
            state.answers[i] = idx;
            Array.prototype.forEach.call(opts.children, function (c, j) {
              c.style.outline = j === idx ? '2px solid var(--accent)' : '';
            });
          });
          opts.appendChild(b);
        });
        card.appendChild(opts);
        stage.appendChild(card);
      });
    }

    function submit() {
      if (!state) return;
      clearInterval(state.timerId);
      var correct = 0;
      state.questions.forEach(function (q, i) { if (state.answers[i] === q.a) correct++; });
      var pct = Math.round(correct / state.questions.length * 100);

      stage.style.display = 'none';
      result.style.display = 'block';
      var p = window.dwmProgress ? window.dwmProgress.get() : {};
      var key = 'quiz-' + Date.now();
      p[key] = pct;
      if (window.dwmProgress) { window.dwmProgress.set(p); window.dwmProgress.refresh(); }

      var html = '<h3>Result: ' + correct + ' / ' + state.questions.length + ' — ' + pct + '%</h3>';
      html += '<p class="sql-note">' + (pct >= 80 ? 'Strong. Move on to the next module.' : pct >= 50 ? 'Passable. Re-read the topics you missed below.' : 'Weak. Go back to the module sections listed against each wrong answer.') + '</p>';
      state.questions.forEach(function (q, i) {
        var ok = state.answers[i] === q.a;
        html += '<div class="qcard" style="border-left:3px solid ' + (ok ? 'var(--ok)' : 'var(--accent)') + '">';
        html += '<p class="qcard-q"><strong>Q' + (i + 1) + '.</strong> ' + esc(q.q) + '</p>';
        html += '<p style="font-size:13.5px">Your answer: ' + (state.answers[i] === -1 ? '<em>not answered</em>' : String.fromCharCode(65 + state.answers[i])) +
                ' · Correct: <strong>' + String.fromCharCode(65 + q.a) + '</strong> · Topic: ' + esc(q.t) + '</p>';
        html += '<div class="fb show">' + esc(q.why) + '</div></div>';
      });
      html += '<p><button id="mock-again" type="button">Take another test</button></p>';
      result.innerHTML = html;
      var again = document.getElementById('mock-again');
      if (again) again.addEventListener('click', function () {
        result.style.display = 'none';
        if (setup) setup.style.display = 'block';
        state = null;
      });
    }

    var go = document.getElementById('mock-start');
    if (go) go.addEventListener('click', function () {
      var mSel = document.getElementById('mock-module');
      var cSel = document.getElementById('mock-count');
      var tSel = document.getElementById('mock-time');
      cfg.module = mSel ? mSel.value : 'all';
      cfg.count = cSel ? parseInt(cSel.value, 10) : 10;
      cfg.minutes = tSel ? parseInt(tSel.value, 10) : 10;
      start();
    });
  }

  document.addEventListener('DOMContentLoaded', function () { initBank(); initMock(); });
})();
