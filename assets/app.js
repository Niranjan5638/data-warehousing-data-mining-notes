/* ==========================================================================
   DWM — Data Warehousing & Data Mining platform
   Core (search, progress, quizzes, scrollspy) + six interactive visualizers.
   ========================================================================== */
(function () {
  'use strict';
  var SEARCH = window.DWM_SEARCH || [];

  /* ---------------- helpers --------------------------------------------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }
  function table(headers, rows, cls) {
    var w = el('div', 'tablewrap');
    var t = el('table');
    if (cls) t.className = cls;
    var th = el('thead'), tr = el('tr');
    headers.forEach(function (h) { tr.appendChild(el('th', null, h)); });
    th.appendChild(tr); t.appendChild(th);
    var tb = el('tbody');
    rows.forEach(function (r) {
      var row = el('tr');
      r.forEach(function (c, i) {
        var td = el('td');
        if (i === 0) td.innerHTML = c; else td.textContent = c;
        row.appendChild(td);
      });
      tb.appendChild(row);
    });
    t.appendChild(tb); w.appendChild(t); return w;
  }

  /* ---------------- search ---------------------------------------------- */
  function initSearch() {
    var input = document.getElementById('search-input');
    var results = document.getElementById('search-results');
    if (!input || !results) return;
    function render(q) {
      var query = q.trim().toLowerCase();
      if (query.length < 2) { results.classList.remove('open'); results.innerHTML = ''; return; }
      var hits = SEARCH.filter(function (i) {
        return (i.title + ' ' + i.topic + ' ' + (i.keywords || '')).toLowerCase().indexOf(query) !== -1;
      }).slice(0, 14);
      results.innerHTML = hits.length
        ? hits.map(function (h) {
            return '<a href="' + h.url + '"><span class="sr-topic">' + esc(h.topic) + '</span><br>' + esc(h.title) + '</a>';
          }).join('')
        : '<div class="sr-empty">No matches for \u201c' + esc(q) + '\u201d</div>';
      results.classList.add('open');
    }
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('focus', function () { if (input.value.trim().length >= 2) render(input.value); });
    document.addEventListener('click', function (e) {
      if (!results.contains(e.target) && e.target !== input) results.classList.remove('open');
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { results.classList.remove('open'); input.blur(); }
      if (e.key === 'Enter') { var a = results.querySelector('a'); if (a) window.location.href = a.getAttribute('href'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && ['INPUT', 'TEXTAREA', 'SELECT'].indexOf(document.activeElement.tagName) === -1) {
        e.preventDefault(); input.focus();
      }
    });
  }

  /* ---------------- progress -------------------------------------------- */
  var KEY = 'dwm-progress-v1';
  function getP() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function setP(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  window.dwmProgress = { get: getP, set: setP, refresh: function () { refresh(); } };

  function refresh() {
    var p = getP();
    document.querySelectorAll('[data-topic-id]').forEach(function (n) {
      n.classList.toggle('read', !!p[n.getAttribute('data-topic-id')]);
    });
    document.querySelectorAll('.sidebar a[data-topic-id]').forEach(function (n) {
      n.classList.toggle('done', !!p[n.getAttribute('data-topic-id')]);
    });
    var box = document.querySelector('[data-complete]');
    if (box) {
      box.checked = !!p[box.getAttribute('data-complete')];
      var lab = box.closest('.chapter-check');
      if (lab) {
        lab.classList.toggle('is-done', box.checked);
        var t = lab.querySelector('.cc-text');
        if (t) t.textContent = box.checked ? 'Module complete' : 'Mark this module complete';
      }
    }
    var counter = document.getElementById('progress-count');
    if (counter) {
      var total = parseInt(counter.getAttribute('data-total'), 10) || 3;
      var done = ['topic-module-1', 'topic-module-2', 'topic-module-3'].filter(function (k) { return p[k]; }).length;
      counter.textContent = done + ' of ' + total + ' modules complete';
    }
    var quizCount = document.getElementById('quiz-stat');
    if (quizCount) {
      var scores = Object.keys(p).filter(function (k) { return k.indexOf('quiz-') === 0; });
      var best = scores.reduce(function (m, k) { return Math.max(m, p[k]); }, 0);
      quizCount.textContent = scores.length ? (scores.length + ' quizzes attempted, best ' + best + '%') : 'No quizzes attempted yet';
    }
  }

  function initProgress() {
    var box = document.querySelector('[data-complete]');
    if (box) {
      box.addEventListener('change', function () {
        var p = getP(), id = box.getAttribute('data-complete');
        if (box.checked) p[id] = Date.now(); else delete p[id];
        setP(p); refresh();
      });
    }
    var reset = document.getElementById('reset-progress');
    if (reset) reset.addEventListener('click', function () { setP({}); refresh(); });
    refresh();
  }

  /* ---------------- quizzes --------------------------------------------- */
  function initQuizzes() {
    document.querySelectorAll('.quiz').forEach(function (q) {
      var fb = q.querySelector('.fb');
      q.querySelectorAll('.opt').forEach(function (o) {
        o.addEventListener('click', function () {
          if (q.dataset.answered === '1') return;
          q.dataset.answered = '1';
          var ok = o.hasAttribute('data-correct');
          o.classList.add(ok ? 'correct' : 'wrong');
          if (!ok) { var r = q.querySelector('.opt[data-correct]'); if (r) r.classList.add('correct'); }
          if (fb) fb.classList.add('show');
        });
      });
    });
  }

  /* ---------------- scroll spy ------------------------------------------ */
  function initSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.sidebar a[href^="#"]'));
    var secs = links.map(function (l) { return { link: l, el: document.getElementById(l.getAttribute('href').slice(1)) }; })
                     .filter(function (s) { return s.el; });
    if (!secs.length) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('active'); });
        var m = secs.find(function (s) { return s.el === en.target; });
        if (m) {
          m.link.classList.add('active');
          if (window.innerWidth <= 1000) m.link.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    }, { rootMargin: '-8% 0px -82% 0px' });
    secs.forEach(function (s) { obs.observe(s.el); });
  }

  /* ======================================================================
     1. DATA WAREHOUSE ARCHITECTURE EXPLORER
     ====================================================================== */
  function initArch() {
    var root = document.getElementById('viz-arch');
    if (!root) return;
    var stage = root.querySelector('.viz-stage');
    var info = root.querySelector('.viz-log');

    var NODES = [
      { id: 'src',  x: 20,  y: 40,  w: 120, h: 54, label: 'Source systems',
        text: 'Operational databases, ERP, CRM, flat files, web logs and third-party feeds. These are tuned for transaction processing (OLTP), so they are fast for single-row writes and slow for whole-table scans. The warehouse never queries them directly at report time.' },
      { id: 'ext',  x: 175, y: 40,  w: 110, h: 54, label: 'Extraction',
        text: 'Pulls data out of the sources. Full extraction copies everything; incremental extraction copies only what changed. Change data capture reads the database log or uses timestamps and sequence numbers to find new and modified rows without scanning whole tables.' },
      { id: 'stg',  x: 320, y: 40,  w: 110, h: 54, label: 'Staging area',
        text: 'A landing zone where extracted data sits before transformation. It is deliberately temporary and often on cheap storage. Staging lets you restart a failed load without re-extracting, and it keeps the source systems free of long-running transformation queries.' },
      { id: 'etl',  x: 465, y: 40,  w: 110, h: 54, label: 'ETL engine',
        text: 'Clean, conform and transform. Cleaning removes duplicates and fixes missing or invalid values. Transformation standardises codes, derives measures, applies business rules and builds surrogate keys. This is usually 60-80% of the total build effort.' },
      { id: 'dwh',  x: 230, y: 150, w: 180, h: 60, label: 'Data warehouse',
        text: 'The integrated, subject-oriented, time-variant, non-volatile store. Data is organised by subject rather than by application, holds history rather than only the current state, and is loaded in bulk rather than updated row by row. Physically it is usually a star or snowflake schema.' },
      { id: 'meta', x: 20,  y: 150, w: 180, h: 60, label: 'Metadata repository',
        text: 'Data about data: technical metadata (table layouts, data types), business metadata (definitions, owners, business rules) and operational metadata (load times, row counts, error logs). Lineage records where each value came from, which is what makes impact analysis possible.' },
      { id: 'mart', x: 465, y: 150, w: 110, h: 60, label: 'Data marts',
        text: 'Subject-specific subsets of the warehouse, sized for one department. Dependent marts are fed from the central warehouse and stay consistent with it; independent marts are built straight from sources and drift; federated architectures map across several independent marts.' },
      { id: 'olap', x: 230, y: 260, w: 180, h: 54, label: 'OLAP server',
        text: 'Serves multidimensional views. MOLAP pre-computes cubes and is fastest but limited in size; ROLAP queries the relational warehouse directly and scales but is slower; HOLAP keeps detail in the relational store and aggregates in cubes.' },
      { id: 'bi',   x: 230, y: 350, w: 180, h: 54, label: 'Reporting & BI',
        text: 'Dashboards, scheduled reports, ad hoc query tools and analytical applications. This is the only layer most business users ever see, which is why it is often mistaken for the warehouse itself.' }
    ];
    var EDGES = [['src','ext'],['ext','stg'],['stg','etl'],['etl','dwh'],['meta','dwh'],['dwh','mart'],['mart','olap'],['olap','bi']];

    var svg = ['<svg width="600" height="425" viewBox="0 0 600 425" role="img" aria-label="Data warehouse architecture">'];
    EDGES.forEach(function (e) {
      var a = NODES.find(function (n) { return n.id === e[0]; });
      var b = NODES.find(function (n) { return n.id === e[1]; });
      svg.push('<line x1="' + (a.x + a.w / 2) + '" y1="' + (a.y + a.h / 2) + '" x2="' + (b.x + b.w / 2) + '" y2="' + (b.y + b.h / 2) + '" stroke="var(--rule-2)" stroke-width="1.6" marker-end="url(#ar)"/>');
    });
    svg.unshift('<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--rule-2)"/></marker></defs>');
    NODES.forEach(function (n) {
      svg.push('<g class="arch-node" data-id="' + n.id + '" style="cursor:pointer">');
      svg.push('<rect x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="8" fill="var(--surface)" stroke="var(--rule-2)" stroke-width="1.6"/>');
      svg.push('<text x="' + (n.x + n.w / 2) + '" y="' + (n.y + n.h / 2 + 4) + '" text-anchor="middle" font-family="var(--font-body)" font-size="12.5" fill="var(--ink)">' + n.label + '</text>');
      svg.push('</g>');
    });
    svg.push('</svg>');
    stage.innerHTML = svg.join('');

    info.textContent = 'Click any box in the diagram to read what it does.';
    stage.querySelectorAll('.arch-node').forEach(function (g) {
      g.addEventListener('click', function () {
        var id = g.getAttribute('data-id');
        var n = NODES.find(function (x) { return x.id === id; });
        stage.querySelectorAll('.arch-node rect').forEach(function (r) { r.setAttribute('fill', 'var(--surface)'); r.setAttribute('stroke', 'var(--rule-2)'); });
        var rect = g.querySelector('rect');
        rect.setAttribute('fill', 'var(--accent-bg)');
        rect.setAttribute('stroke', 'var(--accent)');
        info.textContent = n.label + ' — ' + n.text;
      });
    });
  }

  /* ======================================================================
     2. OLAP CUBE SIMULATOR
     ====================================================================== */
  function initOLAP() {
    var root = document.getElementById('viz-olap');
    if (!root) return;
    var stage = root.querySelector('.viz-stage');
    var log = root.querySelector('.viz-log');

    var DIMS = {
      product: ['Laptop', 'Phone', 'Tablet'],
      city: ['Mumbai', 'Delhi', 'Bengaluru'],
      year: ['2024', '2025']
    };
    /* deterministic sales figures: base by product, multiplier by city and year */
    var BASE = { Laptop: 100, Phone: 60, Tablet: 40 };
    var CITYM = { Mumbai: 1.0, Delhi: 0.9, Bengaluru: 1.2 };
    var YEARM = { '2024': 1.0, '2025': 1.25 };
    function cell(p, c, y) { return Math.round(BASE[p] * CITYM[c] * YEARM[y]); }

    var state = { row: 'product', col: 'city', filterDim: 'year', filterVal: 'all', colOff: false };

    function dims() { return ['product', 'city', 'year']; }
    function otherDim() {
      var used = [state.row, state.colOff ? null : state.col];
      return dims().filter(function (d) { return used.indexOf(d) === -1; })[0];
    }
    function values(d) { return DIMS[d]; }
    function measure(p, c, y) { return cell(p, c, y); }
    function get(rowVal, colVal) {
      var o = {};
      o[state.row] = rowVal;
      if (!state.colOff) o[state.col] = colVal;
      var fd = otherDim();
      if (fd && state.filterDim === fd && state.filterVal !== 'all') o[fd] = state.filterVal;
      var total = 0;
      var rv = o[state.row];
      var cv = state.colOff ? null : o[state.col];
      var keep = {};
      keep[state.row] = rv;
      if (!state.colOff) keep[state.col] = cv;
      var rest = dims().filter(function (d) { return !(d in keep); });
      rest.forEach(function (d) {
        values(d).forEach(function (v) {
          if (d === state.filterDim && state.filterVal !== 'all' && v !== state.filterVal) return;
          var args = {};
          args[state.row] = rv;
          if (!state.colOff) args[state.col] = cv;
          args[d] = v;
          total += measure(args.product, args.city, args.year);
        });
      });
      if (rest.length === 0) {
        var a = {}; a[state.row] = rv; if (!state.colOff) a[state.col] = cv;
        total = measure(a.product, a.city, a.year);
      }
      return total;
    }

    function render() {
      var rowVals = values(state.row);
      var colVals = state.colOff ? ['Total'] : values(state.col);
      var headers = [state.row.charAt(0).toUpperCase() + state.row.slice(1)].concat(colVals).concat(['Row total']);
      var rows = rowVals.map(function (rv) {
        var line = ['<strong>' + rv + '</strong>'];
        var sum = 0;
        colVals.forEach(function (cv) {
          var v = get(rv, cv);
          sum += v;
          line.push(String(v));
        });
        line.push('<strong>' + sum + '</strong>');
        return line;
      });
      var foot = ['<strong>Column total</strong>'];
      var grand = 0;
      colVals.forEach(function (cv, i) {
        var s = 0;
        rowVals.forEach(function (rv) { s += get(rv, cv); });
        grand += s;
        foot.push('<strong>' + s + '</strong>');
      });
      foot.push('<strong>' + grand + '</strong>');
      rows.push(foot);

      stage.innerHTML = '';
      stage.appendChild(table(headers, rows));
      var fd = otherDim();
      log.textContent = 'Rows: ' + state.row + '  ·  Columns: ' + (state.colOff ? 'aggregated away' : state.col) +
        '  ·  Filter: ' + (state.filterDim && state.filterVal !== 'all' ? state.filterDim + ' = ' + state.filterVal : 'none') +
        '  ·  Grand total: ' + grand;
    }

    function btn(label, fn) {
      var b = el('button', null, label);
      b.addEventListener('click', fn);
      return b;
    }
    var ctr = root.querySelector('.viz-controls');

    ctr.appendChild(btn('Roll-up (drop column dim)', function () { state.colOff = true; render(); }));
    ctr.appendChild(btn('Drill-down (restore)', function () { state.colOff = false; render(); }));
    ctr.appendChild(btn('Pivot (swap axes)', function () {
      if (state.colOff) { state.colOff = false; }
      var t = state.row; state.row = state.col; state.col = t; render();
    }));
    var sel = el('select');
    sel.innerHTML = '<option value="all">Slice: all</option>' +
      values('year').map(function (v) { return '<option value="' + v + '">Slice: year = ' + v + '</option>'; }).join('') +
      values('city').map(function (v) { return '<option value="' + v + '">Slice: city = ' + v + '</option>'; }).join('');
    sel.addEventListener('change', function () {
      var v = sel.value;
      if (v === 'all') { state.filterVal = 'all'; }
      else { state.filterDim = /^20/.test(v) ? 'year' : 'city'; state.filterVal = v; }
      render();
    });
    ctr.appendChild(sel);
    ctr.appendChild(btn('Reset', function () { state = { row: 'product', col: 'city', filterDim: 'year', filterVal: 'all', colOff: false }; sel.value = 'all'; render(); }));

    render();
  }

  /* ======================================================================
     3. APRIORI VISUALIZER
     ====================================================================== */
  function initApriori() {
    var root = document.getElementById('viz-apriori');
    if (!root) return;
    var stage = root.querySelector('.viz-stage');
    var log = root.querySelector('.viz-log');

    var SETS = {
      'grocery': [
        ['Bread', 'Milk'],
        ['Bread', 'Diapers', 'Beer', 'Eggs'],
        ['Milk', 'Diapers', 'Beer', 'Cola'],
        ['Bread', 'Milk', 'Diapers', 'Beer'],
        ['Bread', 'Milk', 'Diapers', 'Cola'],
        ['Bread', 'Milk', 'Diapers', 'Beer'],
        ['Milk', 'Diapers', 'Cola'],
        ['Bread', 'Beer', 'Cola'],
        ['Bread', 'Milk', 'Diapers']
      ],
      'retail': [
        ['Tshirt', 'Jeans', 'Belt'],
        ['Tshirt', 'Jeans'],
        ['Jeans', 'Belt', 'Shoes'],
        ['Tshirt', 'Shoes'],
        ['Tshirt', 'Jeans', 'Belt', 'Shoes'],
        ['Jeans', 'Shoes'],
        ['Tshirt', 'Belt']
      ]
    };

    var state = { set: 'grocery', minsupPct: 33, minconfPct: 60 };

    function key(items) { return items.slice().sort().join('|'); }
    function count(txns, items) {
      var k = key(items);
      var n = 0;
      txns.forEach(function (t) {
        var s = t.slice().sort().join('|');
        var ok = items.every(function (i) { return t.indexOf(i) !== -1; });
        if (ok) n++;
      });
      return n;
    }
    function combos(arr, k) {
      var out = [];
      (function rec(start, cur) {
        if (cur.length === k) { out.push(cur.slice()); return; }
        for (var i = start; i < arr.length; i++) { cur.push(arr[i]); rec(i + 1, cur); cur.pop(); }
      })(0, []);
      return out;
    }

    function run() {
      var txns = SETS[state.set];
      var N = txns.length;
      var minSup = Math.ceil(state.minsupPct / 100 * N);
      var items = [];
      txns.forEach(function (t) { t.forEach(function (i) { if (items.indexOf(i) === -1) items.push(i); }); });
      items.sort();

      var levels = [];       // [{k, candidates:[[items,count]], frequent:[[items,count]]}]
      var frequentAll = [];

      // level 1
      var C = items.map(function (i) { return [[i], count(txns, [i])]; });
      var L = C.filter(function (x) { return x[1] >= minSup; });
      levels.push({ k: 1, C: C, L: L, pruned: [] });
      frequentAll = frequentAll.concat(L);

      var k = 2;
      while (L.length > 1 && k <= 5) {
        // join step
        var cands = [];
        for (var a = 0; a < L.length; a++) {
          for (var b = a + 1; b < L.length; b++) {
            var A = L[a][0], B = L[b][0];
            var samePrefix = true;
            for (var p = 0; p < k - 2; p++) if (A[p] !== B[p]) { samePrefix = false; break; }
            if (!samePrefix) continue;
            var merged = A.concat([B[k - 2]]).sort();
            if (merged.length !== k) continue;
            if (!cands.some(function (c) { return key(c) === key(merged); })) cands.push(merged);
          }
        }
        // prune step: every (k-1)-subset must be frequent
        var Lset = {};
        L.forEach(function (x) { Lset[key(x[0])] = true; });
        var pruned = [], kept = [];
        cands.forEach(function (c) {
          var ok = true;
          combos(c, k - 1).forEach(function (sub) { if (!Lset[key(sub)]) ok = false; });
          if (ok) kept.push(c); else pruned.push(c);
        });
        var Ck = kept.map(function (c) { return [c, count(txns, c)]; });
        var Lk = Ck.filter(function (x) { return x[1] >= minSup; });
        levels.push({ k: k, C: Ck, L: Lk, pruned: pruned });
        frequentAll = frequentAll.concat(Lk);
        L = Lk;
        k++;
        if (!Ck.length) break;
      }

      // rules
      var rules = [];
      frequentAll.forEach(function (f) {
        var itemset = f[0], supI = f[1];
        if (itemset.length < 2) return;
        for (var mask = 1; mask < (1 << itemset.length) - 1; mask++) {
          var A = [], B = [];
          itemset.forEach(function (it, i) { (mask & (1 << i)) ? A.push(it) : B.push(it); });
          var supA = count(txns, A);
          var supB = count(txns, B);
          var conf = supI / supA;
          var lift = conf / (supB / N);
          rules.push({ A: A, B: B, sup: supI, conf: conf, lift: lift, supA: supA, supB: supB });
        }
      });
      rules.sort(function (x, y) { return y.conf - x.conf; });
      return { txns: txns, N: N, minSup: minSup, levels: levels, rules: rules, frequentAll: frequentAll };
    }

    function render() {
      var r = run();
      stage.innerHTML = '';
      var wrap = el('div');
      wrap.style.width = '100%';

      var head = el('p');
      head.innerHTML = '<strong>' + r.N + ' transactions, minimum support = ' + state.minsupPct +
        '% → ' + r.minSup + ' transactions, minimum confidence = ' + state.minconfPct + '%.</strong>';
      wrap.appendChild(head);

      r.levels.forEach(function (lv) {
        var h = el('h4', null, 'Level ' + lv.k);
        h.style.margin = '16px 0 6px';
        wrap.appendChild(h);

        if (lv.k === 1) {
          wrap.appendChild(table(['1-itemset', 'Count', 'Frequent?'],
            lv.C.map(function (x) { return [x[0][0], String(x[1]), x[1] >= r.minSup ? 'yes' : 'no — dropped']; })));
        } else {
          var rowsC = lv.C.map(function (x) { return [x[0].join(', '), String(x[1]), x[1] >= r.minSup ? 'frequent' : 'below threshold']; });
          lv.pruned.forEach(function (c) { rowsC.push([c.join(', '), '—', 'pruned before counting (subset not frequent)']); });
          if (rowsC.length) {
            wrap.appendChild(el('p', null, 'C' + lv.k + ' candidates (after pruning):'));
            wrap.appendChild(table(['Candidate ' + lv.k + '-itemset', 'Count', 'Result'], rowsC));
          } else {
            wrap.appendChild(el('p', null, 'No candidates survived the join and prune steps — the algorithm terminates here.'));
          }
          if (lv.L.length) {
            wrap.appendChild(el('p', null, 'L' + lv.k + ' frequent itemsets: ' + lv.L.map(function (x) { return '{' + x[0].join(', ') + '}:' + x[1]; }).join('  ')));
          }
        }
      });

      var pass = r.rules.filter(function (x) { return x.conf * 100 >= state.minconfPct; });
      var h4 = el('h4', null, 'Association rules passing the confidence threshold (' + pass.length + ' of ' + r.rules.length + ')');
      h4.style.margin = '20px 0 6px';
      wrap.appendChild(h4);
      if (!pass.length) {
        wrap.appendChild(el('p', null, 'No rule reaches the confidence threshold. Lower it, or lower the support so that larger itemsets survive.'));
      } else {
        wrap.appendChild(table(['Rule', 'Support', 'Confidence', 'Lift', 'Verdict'],
          pass.map(function (x) {
            var verdict = x.lift > 1.05 ? 'useful — positively correlated'
                        : x.lift < 0.95 ? 'misleading — negatively correlated'
                        : 'independent';
            return [x.A.join(', ') + ' → ' + x.B.join(', '),
                    x.sup + '/' + r.N + ' = ' + (x.sup / r.N).toFixed(3),
                    x.sup + '/' + x.supA + ' = ' + (x.conf * 100).toFixed(1) + '%',
                    x.lift.toFixed(3),
                    verdict];
          })));
      }

      stage.appendChild(wrap);
      log.textContent = 'Frequent itemsets found: ' + r.frequentAll.length + '. Rules generated: ' + r.rules.length + '.';
    }

    var ctr = root.querySelector('.viz-controls');
    var setSel = el('select');
    setSel.innerHTML = '<option value="grocery">Grocery basket (9 transactions)</option><option value="retail">Apparel basket (7 transactions)</option>';
    setSel.addEventListener('change', function () { state.set = setSel.value; render(); });
    ctr.appendChild(setSel);

    var sup = el('input'); sup.type = 'range'; sup.min = 10; sup.max = 80; sup.value = 33; sup.style.width = '120px';
    var supOut = el('span', null, '33%'); supOut.style.fontFamily = 'var(--font-mono)'; supOut.style.fontSize = '12px';
    sup.addEventListener('input', function () { state.minsupPct = +sup.value; supOut.textContent = sup.value + '%'; render(); });
    ctr.appendChild(el('label', null, 'support ')); ctr.appendChild(sup); ctr.appendChild(supOut);

    var cf = el('input'); cf.type = 'range'; cf.min = 10; cf.max = 100; cf.value = 60; cf.style.width = '110px';
    var cfOut = el('span', null, '60%'); cfOut.style.fontFamily = 'var(--font-mono)'; cfOut.style.fontSize = '12px';
    cf.addEventListener('input', function () { state.minconfPct = +cf.value; cfOut.textContent = cf.value + '%'; render(); });
    ctr.appendChild(el('label', null, 'confidence ')); ctr.appendChild(cf); ctr.appendChild(cfOut);

    render();
  }

  /* ======================================================================
     4. DECISION TREE / ENTROPY + INFORMATION GAIN
     ====================================================================== */
  function initTree() {
    var root = document.getElementById('viz-tree');
    if (!root) return;
    var stage = root.querySelector('.viz-stage');
    var log = root.querySelector('.viz-log');

    var DATA = [
      { o: 'Sunny', t: 'Hot', h: 'High', w: 'Weak', y: 'No' },
      { o: 'Sunny', t: 'Hot', h: 'High', w: 'Strong', y: 'No' },
      { o: 'Overcast', t: 'Hot', h: 'High', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Mild', h: 'High', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Cool', h: 'Normal', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Cool', h: 'Normal', w: 'Strong', y: 'No' },
      { o: 'Overcast', t: 'Cool', h: 'Normal', w: 'Strong', y: 'Yes' },
      { o: 'Sunny', t: 'Mild', h: 'High', w: 'Weak', y: 'No' },
      { o: 'Sunny', t: 'Cool', h: 'Normal', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Mild', h: 'Normal', w: 'Weak', y: 'Yes' },
      { o: 'Sunny', t: 'Mild', h: 'Normal', w: 'Strong', y: 'Yes' },
      { o: 'Overcast', t: 'Mild', h: 'High', w: 'Strong', y: 'Yes' },
      { o: 'Overcast', t: 'Hot', h: 'Normal', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Mild', h: 'High', w: 'Strong', y: 'No' }
    ];
    var ATTRS = [{ k: 'o', name: 'Outlook' }, { k: 't', name: 'Temperature' }, { k: 'h', name: 'Humidity' }, { k: 'w', name: 'Wind' }];

    function H(rows) {
      if (!rows.length) return 0;
      var yes = rows.filter(function (r) { return r.y === 'Yes'; }).length;
      var no = rows.length - yes;
      var h = 0;
      [yes, no].forEach(function (c) {
        if (c > 0) { var p = c / rows.length; h -= p * Math.log2(p); }
      });
      return h;
    }
    function gain(rows, attr) {
      var vals = [];
      rows.forEach(function (r) { if (vals.indexOf(r[attr]) === -1) vals.push(r[attr]); });
      var base = H(rows), weighted = 0;
      var parts = vals.map(function (v) {
        var sub = rows.filter(function (r) { return r[attr] === v; });
        weighted += (sub.length / rows.length) * H(sub);
        return { v: v, n: sub.length, h: H(sub) };
      });
      return { base: base, weighted: weighted, gain: base - weighted, parts: parts };
    }

    function render() {
      var base = H(DATA);
      stage.innerHTML = '';
      var wrap = el('div'); wrap.style.width = '100%';

      var p = el('p');
      p.innerHTML = 'Root node: 14 examples, 9 Yes and 5 No. Entropy \\(H(S) = ' + base.toFixed(4) + '\\) bits.';
      wrap.appendChild(p);

      var rows = ATTRS.map(function (a) {
        var g = gain(DATA, a.k);
        return [a.name, g.weighted.toFixed(4), g.gain.toFixed(4),
                g.parts.map(function (x) { return x.v + '(' + x.n + ') H=' + x.h.toFixed(3); }).join('  ')];
      }).sort(function (x, y) { return parseFloat(y[2]) - parseFloat(x[2]); });
      wrap.appendChild(table(['Attribute', 'Information taken', 'Information gain', 'Branches'], rows));

      var best = ATTRS.slice().sort(function (a, b) { return gain(DATA, b.k).gain - gain(DATA, a.k).gain; })[0];
      var q = el('p');
      q.innerHTML = '<strong>Best split: ' + best.name + '</strong> with gain ' + gain(DATA, best.k).gain.toFixed(4) +
        '. Information taken is the weighted average branch entropy; gain is root entropy minus information taken.';
      wrap.appendChild(q);

      stage.appendChild(wrap);
      log.textContent = 'Root entropy ' + base.toFixed(4) + ' bits. Highest gain: ' + best.name + '.';
      if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise([stage]);
    }
    render();
  }

  /* ======================================================================
     5. NAIVE BAYES CALCULATOR
     ====================================================================== */
  function initBayes() {
    var root = document.getElementById('viz-bayes');
    if (!root) return;
    var stage = root.querySelector('.viz-stage');
    var log = root.querySelector('.viz-log');

    var DATA = [
      { o: 'Sunny', t: 'Hot', h: 'High', w: 'Weak', y: 'No' },
      { o: 'Sunny', t: 'Hot', h: 'High', w: 'Strong', y: 'No' },
      { o: 'Overcast', t: 'Hot', h: 'High', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Mild', h: 'High', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Cool', h: 'Normal', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Cool', h: 'Normal', w: 'Strong', y: 'No' },
      { o: 'Overcast', t: 'Cool', h: 'Normal', w: 'Strong', y: 'Yes' },
      { o: 'Sunny', t: 'Mild', h: 'High', w: 'Weak', y: 'No' },
      { o: 'Sunny', t: 'Cool', h: 'Normal', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Mild', h: 'Normal', w: 'Weak', y: 'Yes' },
      { o: 'Sunny', t: 'Mild', h: 'Normal', w: 'Strong', y: 'Yes' },
      { o: 'Overcast', t: 'Mild', h: 'High', w: 'Strong', y: 'Yes' },
      { o: 'Overcast', t: 'Hot', h: 'Normal', w: 'Weak', y: 'Yes' },
      { o: 'Rain', t: 'Mild', h: 'High', w: 'Strong', y: 'No' }
    ];
    var FIELDS = [
      { k: 'o', name: 'Outlook', vals: ['Sunny', 'Overcast', 'Rain'] },
      { k: 't', name: 'Temperature', vals: ['Hot', 'Mild', 'Cool'] },
      { k: 'h', name: 'Humidity', vals: ['High', 'Normal'] },
      { k: 'w', name: 'Wind', vals: ['Weak', 'Strong'] }
    ];
    var q = { o: 'Sunny', t: 'Cool', h: 'High', w: 'Strong' };
    var smooth = false;

    function render() {
      var yes = DATA.filter(function (r) { return r.y === 'Yes'; });
      var no = DATA.filter(function (r) { return r.y === 'No'; });
      var N = DATA.length;
      var pYes = yes.length / N, pNo = no.length / N;

      var rows = [];
      var scoreYes = pYes, scoreNo = pNo;
      FIELDS.forEach(function (f) {
        function lik(set, v) {
          var c = set.filter(function (r) { return r[f.k] === v; }).length;
          if (!smooth) return c / set.length;
          return (c + 1) / (set.length + f.vals.length);
        }
        var ly = lik(yes, q[f.k]), ln = lik(no, q[f.k]);
        scoreYes *= ly; scoreNo *= ln;
        rows.push([f.name + ' = ' + q[f.k], ly.toFixed(4), ln.toFixed(4)]);
      });
      var tot = scoreYes + scoreNo;
      var nYes = scoreYes / tot, nNo = scoreNo / tot;

      stage.innerHTML = '';
      var wrap = el('div'); wrap.style.width = '100%';
      wrap.appendChild(table(['Term', 'P(value | Yes)', 'P(value | No)'], rows));

      var pr = el('p');
      pr.innerHTML = 'Priors: P(Yes) = ' + pYes.toFixed(4) + ', P(No) = ' + pNo.toFixed(4) + '. ' +
        'Score(Yes) = ' + scoreYes.toFixed(6) + ', Score(No) = ' + scoreNo.toFixed(6) + '.';
      wrap.appendChild(pr);

      var out = el('p');
      out.innerHTML = '<strong>Normalised posterior: P(Yes | X) = ' + nYes.toFixed(4) + ', P(No | X) = ' + nNo.toFixed(4) +
        '. Predicted class: ' + (nYes > nNo ? 'Yes' : 'No') + '.</strong>';
      wrap.appendChild(out);
      stage.appendChild(wrap);
      log.textContent = 'Query: ' + FIELDS.map(function (f) { return f.name + '=' + q[f.k]; }).join(', ') +
        (smooth ? '  · Laplace smoothing on' : '  · no smoothing');
    }

    var ctr = root.querySelector('.viz-controls');
    FIELDS.forEach(function (f) {
      var s = el('select');
      s.innerHTML = f.vals.map(function (v) {
        return '<option value="' + v + '"' + (q[f.k] === v ? ' selected' : '') + '>' + f.name + ': ' + v + '</option>';
      }).join('');
      s.addEventListener('change', function () { q[f.k] = s.value; render(); });
      ctr.appendChild(s);
    });
    var cb = el('button', null, 'Laplace smoothing: off');
    cb.addEventListener('click', function () {
      smooth = !smooth;
      cb.textContent = 'Laplace smoothing: ' + (smooth ? 'on' : 'off');
      render();
    });
    ctr.appendChild(cb);
    render();
  }

  /* ======================================================================
     6. SVM VISUALIZER (linear, subgradient hinge loss)
     ====================================================================== */
  function initSVM() {
    var root = document.getElementById('viz-svm');
    if (!root) return;
    var stage = root.querySelector('.viz-stage');
    var log = root.querySelector('.viz-log');
    var W = 460, H = 300, pad = 26;

    var pts = [];
    function seed() {
      pts = [];
      for (var i = 0; i < 9; i++) pts.push({ x: 0.15 + Math.random() * 0.28, y: 0.15 + Math.random() * 0.28, c: -1 });
      for (var j = 0; j < 9; j++) pts.push({ x: 0.62 + Math.random() * 0.28, y: 0.6 + Math.random() * 0.3, c: 1 });
    }
    seed();
    var w = [1, 1], b = -1, current = 1;

    function train() {
      var C = 10, lr = 0.01;
      w = [0, 0]; b = 0;
      for (var it = 0; it < 800; it++) {
        var gw = [w[0], w[1]], gb = 0;
        pts.forEach(function (p) {
          if (p.c * (w[0] * p.x + w[1] * p.y + b) < 1) {
            gw[0] -= C * p.c * p.x;
            gw[1] -= C * p.c * p.y;
            gb -= C * p.c;
          }
        });
        w[0] -= lr * gw[0]; w[1] -= lr * gw[1]; b -= lr * gb;
      }
    }

    function sx(v) { return pad + v * (W - 2 * pad); }
    function sy(v) { return H - pad - v * (H - 2 * pad); }

    function draw() {
      train();
      var svg = ['<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="SVM decision boundary">'];
      svg.push('<rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '" fill="none" stroke="var(--rule-2)"/>');

      var norm = Math.hypot(w[0], w[1]) || 1;
      // boundary: w.x + b = 0  ->  y = (-b - w0 x)/w1
      function lineY(x, offset) {
        if (Math.abs(w[1]) < 1e-9) return null;
        return (-b - offset - w[0] * x) / w[1];
      }
      [[0, 'var(--accent)', 2.2], [1, 'var(--rule-2)', 1.2], [-1, 'var(--rule-2)', 1.2]].forEach(function (spec) {
        var y1 = lineY(0, spec[0]), y2 = lineY(1, spec[0]);
        if (y1 === null || y2 === null) return;
        svg.push('<line x1="' + sx(0) + '" y1="' + sy(y1) + '" x2="' + sx(1) + '" y2="' + sy(y2) +
          '" stroke="' + spec[1] + '" stroke-width="' + spec[2] + '"/>');
      });

      pts.forEach(function (p) {
        var margin = p.c * (w[0] * p.x + w[1] * p.y + b);
        var isSV = margin <= 1.02;
        var col = p.c === 1 ? 'var(--ok)' : 'var(--accent)';
        svg.push('<circle cx="' + sx(p.x) + '" cy="' + sy(p.y) + '" r="' + (isSV ? 7 : 5) + '" fill="' + col +
          '" fill-opacity="' + (isSV ? 0.95 : 0.55) + '" stroke="' + (isSV ? col : 'none') + '" stroke-width="2"/>');
      });
      svg.push('</svg>');
      stage.innerHTML = svg.join('');
      var svs = pts.filter(function (p) { return p.c * (w[0] * p.x + w[1] * p.y + b) <= 1.02; }).length;
      var margin = 2 / norm;
      log.textContent = 'Boundary w·x + b = 0 with w = (' + w[0].toFixed(2) + ', ' + w[1].toFixed(2) + '), b = ' + b.toFixed(2) +
        '. Margin width 2/‖w‖ = ' + margin.toFixed(3) + '. Support vectors: ' + svs + '.';
    }

    stage.addEventListener('click', function (e) {
      var r = stage.querySelector('svg').getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width * W - pad) / (W - 2 * pad);
      var y = 1 - (((e.clientY - r.top) / r.height * H - pad) / (H - 2 * pad));
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      pts.push({ x: x, y: y, c: current });
      draw();
    });

    var ctr = root.querySelector('.viz-controls');
    var btnA = el('button', null, 'Add: class A');
    btnA.addEventListener('click', function () { current = -1; btnA.style.borderColor = 'var(--accent)'; btnB.style.borderColor = ''; });
    var btnB = el('button', null, 'Add: class B');
    btnB.addEventListener('click', function () { current = 1; btnB.style.borderColor = 'var(--ok)'; btnA.style.borderColor = ''; });
    var reset = el('button', null, 'Reset points');
    reset.addEventListener('click', function () { seed(); draw(); });
    ctr.appendChild(btnA); ctr.appendChild(btnB); ctr.appendChild(reset);
    draw();
  }

  /* ======================================================================
     7. KNN DEMO
     ====================================================================== */
  function initKNN() {
    var root = document.getElementById('viz-knn');
    if (!root) return;
    var stage = root.querySelector('.viz-stage');
    var log = root.querySelector('.viz-log');
    var W = 420, H = 280, pad = 24;
    var pts = [
      { x: 0.15, y: 0.2, c: 'A' }, { x: 0.25, y: 0.3, c: 'A' }, { x: 0.2, y: 0.45, c: 'A' },
      { x: 0.72, y: 0.75, c: 'B' }, { x: 0.85, y: 0.65, c: 'B' }, { x: 0.65, y: 0.85, c: 'B' },
      { x: 0.5, y: 0.2, c: 'B' }, { x: 0.35, y: 0.75, c: 'A' }
    ];
    var query = { x: 0.45, y: 0.5 };
    var k = 3;
    function sx(v) { return pad + v * (W - 2 * pad); }
    function sy(v) { return H - pad - v * (H - 2 * pad); }

    function draw() {
      var dists = pts.map(function (p, i) {
        return { i: i, d: Math.hypot(p.x - query.x, p.y - query.y), c: p.c };
      }).sort(function (a, b) { return a.d - b.d; });
      var near = dists.slice(0, k);
      var a = near.filter(function (x) { return x.c === 'A'; }).length;
      var b = near.filter(function (x) { return x.c === 'B'; }).length;
      var pred = a > b ? 'A' : (b > a ? 'B' : 'tie');

      var svg = ['<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="KNN demo">'];
      svg.push('<rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '" fill="none" stroke="var(--rule-2)"/>');
      near.forEach(function (n) {
        var p = pts[n.i];
        svg.push('<line x1="' + sx(query.x) + '" y1="' + sy(query.y) + '" x2="' + sx(p.x) + '" y2="' + sy(p.y) + '" stroke="var(--rule-2)" stroke-dasharray="3 3"/>');
      });
      pts.forEach(function (p) {
        var col = p.c === 'A' ? 'var(--accent)' : 'var(--ok)';
        svg.push('<circle cx="' + sx(p.x) + '" cy="' + sy(p.y) + '" r="6" fill="' + col + '" fill-opacity="0.75"/>');
      });
      svg.push('<rect x="' + (sx(query.x) - 6) + '" y="' + (sy(query.y) - 6) + '" width="12" height="12" fill="none" stroke="var(--ink)" stroke-width="2"/>');
      svg.push('</svg>');
      stage.innerHTML = svg.join('');
      log.textContent = 'Query (0.45, 0.50), k = ' + k + ' → nearest: ' +
        near.map(function (n) { return pts[n.i].c + ' at ' + n.d.toFixed(3); }).join(', ') +
        '. Vote A:' + a + ' B:' + b + ' → predicted ' + pred + '.';
    }
    var ctr = root.querySelector('.viz-controls');
    var rng = el('input'); rng.type = 'range'; rng.min = 1; rng.max = 7; rng.value = 3; rng.style.width = '120px';
    var out = el('span', null, 'k = 3'); out.style.fontFamily = 'var(--font-mono)'; out.style.fontSize = '12px';
    rng.addEventListener('input', function () { k = +rng.value; out.textContent = 'k = ' + k; draw(); });
    ctr.appendChild(el('label', null, 'k ')); ctr.appendChild(rng); ctr.appendChild(out);
    stage.addEventListener('click', function (e) {
      var r = stage.querySelector('svg').getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width * W - pad) / (W - 2 * pad);
      var y = 1 - (((e.clientY - r.top) / r.height * H - pad) / (H - 2 * pad));
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      query = { x: x, y: y };
      draw();
    });
    draw();
  }

  /* ---------------- boot ------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initSearch(); initProgress(); initQuizzes(); initSpy();
    initArch(); initOLAP(); initApriori(); initTree(); initBayes(); initSVM(); initKNN();
  });
})();
