/* ==========================================================================
   DWDM Portal — interactive labs
   Every number on screen is computed live from the user's input.
   ========================================================================== */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fx(n, d) { if (!isFinite(n)) return '—'; return Number(n).toFixed(d == null ? 3 : d); }
  function wrap(host, title, body, tag) {
    host.innerHTML = '<div class="lab"><header><h3>' + esc(title) + '</h3>' +
      (tag ? '<span class="chip chip-teal">' + esc(tag) + '</span>' : '') + '</header><div class="lab-body">' + body + '</div></div>';
  }
  function table(head, rows, cls) {
    return '<div class="table-wrap"><table class="' + (cls || '') + '"><thead><tr>' +
      head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr>' + r.map(function (c) {
          if (c && typeof c === 'object' && c.num !== undefined) return '<td class="num">' + c.num + '</td>';
          return '<td>' + c + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  /* ===================================================== 1. APRIORI ===== */
  var APRIORI_DEFAULT = 'Bread, Milk\nBread, Diaper, Beer, Eggs\nMilk, Diaper, Beer, Cola\nBread, Milk, Diaper, Beer\nBread, Milk, Diaper, Cola';

  function LABS_apriori(host) {
    wrap(host, 'Apriori — frequent itemsets and association rules', [
      '<p class="hintline" style="margin-top:0">One transaction per line, items separated by commas. Default data is the five-transaction basket used in the textbook illustration.</p>',
      '<div class="lab-split"><div>',
      '<label class="field" for="apData">Transactions</label>',
      '<textarea id="apData">' + esc(APRIORI_DEFAULT) + '</textarea>',
      '</div><div>',
      '<div class="controls">',
      '<label class="field">Min support %<input type="number" id="apSup" value="40" min="1" max="100" step="1"></label>',
      '<label class="field">Min confidence %<input type="number" id="apConf" value="70" min="1" max="100" step="1"></label>',
      '</div>',
      '<button class="btn btn-sm btn-primary" id="apRun">Run Apriori</button> ',
      '<button class="btn btn-sm" id="apReset">Reset data</button>',
      '<p class="hintline">Frequent itemsets are found level by level; rules are generated from every frequent itemset of size ≥ 2.</p>',
      '</div></div>',
      '<div class="out" id="apOut"></div>'
    ].join(''), 'Lab');
    var run = function () {
      var txns = $('#apData').value.split('\n').map(function (l) {
        return l.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      }).filter(function (t) { return t.length; });
      var out = $('#apOut');
      if (!txns.length) { out.innerHTML = '<div class="err">Enter at least one transaction.</div>'; return; }
      var minSupPct = Math.min(100, Math.max(1, parseFloat($('#apSup').value) || 40));
      var minConf = Math.min(100, Math.max(1, parseFloat($('#apConf').value) || 70)) / 100;
      var N = txns.length;
      var minCount = Math.ceil(minSupPct / 100 * N);

      var items = {};
      txns.forEach(function (t) { t.forEach(function (i) { items[i] = 1; }); });
      var sorted = Object.keys(items).sort();

      var counts = {};      // key -> count
      var support = {};     // key -> count
      var levels = [];      // array of arrays of {set:[], count}
      var key = function (a) { return a.slice().sort().join(' | '); };

      // L1
      var L = sorted.map(function (i) { return { set: [i], count: 0 }; });
      L.forEach(function (c) { txns.forEach(function (t) { if (t.indexOf(c.set[0]) >= 0) c.count++; }); });
      L = L.filter(function (c) { return c.count >= minCount; });
      L.forEach(function (c) { support[key(c.set)] = c.count; });
      levels.push(L);

      var k = 2;
      while (levels[levels.length - 1].length && k <= 8) {
        var prev = levels[levels.length - 1];
        var cands = [];
        for (var i = 0; i < prev.length; i++) {
          for (var j = i + 1; j < prev.length; j++) {
            var a = prev[i].set, b = prev[j].set;
            var same = true;
            for (var p = 0; p < k - 2; p++) if (a[p] !== b[p]) { same = false; break; }
            if (!same) continue;
            var cand = a.concat([b[k - 2]]).sort();
            // prune: every (k-1)-subset must be frequent
            var ok = true;
            for (var r = 0; r < cand.length; r++) {
              var sub = cand.filter(function (_, ix) { return ix !== r; });
              if (support[key(sub)] === undefined) { ok = false; break; }
            }
            if (ok) cands.push({ set: cand, count: 0 });
          }
        }
        // count candidates in one pass
        cands.forEach(function (c) {
          txns.forEach(function (t) {
            var all = c.set.every(function (it) { return t.indexOf(it) >= 0; });
            if (all) c.count++;
          });
        });
        var kept = cands.filter(function (c) { return c.count >= minCount; });
        kept.forEach(function (c) { support[key(c.set)] = c.count; });
        if (!kept.length) break;
        levels.push(kept);
        k++;
      }

      var h = '<h4>Step 1 — transaction database</h4>' + table(['TID', 'Items'],
        txns.map(function (t, i) { return ['T' + (i + 1), esc(t.join(', '))]; })) +
        '<p class="hintline">N = ' + N + ' transactions · minimum support ' + minSupPct + '% → itemset must appear in at least ⌈' + minSupPct + '% × ' + N + '⌉ = <b>' + minCount + '</b> transactions.</p>';

      h += '<h4>Step 2 — candidate generation and counting, level by level</h4>';
      levels.forEach(function (lv, li) {
        h += '<p style="margin:10px 0 4px;font-size:13px"><b>C' + (li + 1) + ' → L' + (li + 1) + '</b> (size-' + (li + 1) + ' itemsets)</p>';
        h += table(['Itemset', 'Count', { num: 'Support %' }, 'Frequent?'],
          lv.map(function (c) {
            return ['{' + esc(c.set.join(', ')) + '}', { num: c.count }, { num: fx(c.count / N * 100, 1) }, '✔'];
          }));
      });
      var allFreq = [];
      levels.forEach(function (lv) { lv.forEach(function (c) { allFreq.push(c); }); });
      h += '<p class="hintline">Frequent itemsets found: <b>' + allFreq.length + '</b> across ' + levels.length + ' levels. No candidate survived at level ' + (levels.length + 1) + ', so the algorithm stops.</p>';

      // rules
      var rules = [];
      allFreq.forEach(function (F) {
        if (F.set.length < 2) return;
        var n = F.set.length;
        for (var mask = 1; mask < (1 << n) - 1; mask++) {
          var A = [], B = [];
          for (var b2 = 0; b2 < n; b2++) ((mask >> b2) & 1) ? A.push(F.set[b2]) : B.push(F.set[b2]);
          var supA = support[key(A)];
          if (!supA) continue;
          var conf = F.count / supA;
          if (conf < minConf) continue;
          var supB = support[key(B)];
          var lift = conf / (supB / N);
          rules.push({ A: A, B: B, sup: F.count / N, conf: conf, lift: lift, supAB: F.count });
        }
      });
      rules.sort(function (x, y) { return y.conf - x.conf || y.lift - x.lift; });

      h += '<h4>Step 3 — association rules (confidence ≥ ' + fx(minConf * 100, 0) + '%)</h4>';
      if (rules.length) {
        h += table(['Rule', { num: 'Support %' }, { num: 'Confidence %' }, { num: 'Lift' }, 'Reading'],
          rules.map(function (r) {
            var reading = r.lift > 1 ? 'positive correlation' : r.lift < 1 ? 'negative correlation' : 'independent';
            return ['{' + esc(r.A.join(', ')) + '} → {' + esc(r.B.join(', ')) + '}',
              { num: fx(r.sup * 100, 1) }, { num: fx(r.conf * 100, 1) }, { num: fx(r.lift, 3) }, reading];
          }));
        h += '<p class="hintline">Confidence = support(A ∪ B) / support(A). Lift = confidence / support(B); lift &gt; 1 means A and B occur together more often than chance.</p>';
      } else {
        h += '<div class="err">No rule reached the confidence threshold. Lower the confidence or support value.</div>';
      }
      out.innerHTML = h;
    };
    $('#apRun').addEventListener('click', run);
    $('#apReset').addEventListener('click', function () { $('#apData').value = APRIORI_DEFAULT; run(); });
    run();
  }

  /* ================================================ 2. K-NEAREST NEIGHBOURS */
  var KNN_PTS = [
    { x: 1.2, y: 1.6, c: 0 }, { x: 1.8, y: 2.4, c: 0 }, { x: 2.4, y: 1.4, c: 0 }, { x: 2.9, y: 2.9, c: 0 }, { x: 1.5, y: 3.4, c: 0 },
    { x: 6.6, y: 6.4, c: 1 }, { x: 7.4, y: 7.2, c: 1 }, { x: 8.1, y: 6.1, c: 1 }, { x: 6.9, y: 8.2, c: 1 }, { x: 8.4, y: 7.8, c: 1 },
    { x: 4.9, y: 5.2, c: 0 }, { x: 5.6, y: 4.4, c: 1 }
  ];
  var CLS = [{ name: 'Class A (0)', fill: '#3f4fd8', ring: '#2f3cb0' }, { name: 'Class B (1)', fill: '#0d8b7d', ring: '#0a6d61' }];

  function canvasIn(host, w, h) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', 'Scatter plot. Click to place a point.');
    host.appendChild(c);
    return c;
  }
  function axes(ctx, W, H, xmax, ymax) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fbfcff'; ctx.fillRect(0, 0, W, H);
    var pad = 34;
    ctx.strokeStyle = '#dde3ef'; ctx.lineWidth = 1;
    for (var i = 0; i <= 10; i++) {
      var gx = pad + (W - pad * 1.4) * i / 10, gy = H - pad - (H - pad * 1.4) * i / 10;
      ctx.beginPath(); ctx.moveTo(gx, pad * 0.6); ctx.lineTo(gx, H - pad); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad, gy); ctx.lineTo(W - pad * 0.4, gy); ctx.stroke();
    }
    ctx.strokeStyle = '#b9c3d8'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(pad, H - pad); ctx.lineTo(W - pad * 0.4, H - pad); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pad, H - pad); ctx.lineTo(pad, pad * 0.6); ctx.stroke();
    ctx.fillStyle = '#8b95ad'; ctx.font = '11px system-ui,sans-serif';
    ctx.fillText('x', W - pad * 0.4 - 10, H - pad + 16);
    ctx.fillText('y', pad - 12, pad * 0.6 + 2);
    return pad;
  }
  function toPx(x, y, W, H, xmax, ymax, pad) {
    return {
      px: pad + (W - pad * 1.4) * (x / xmax),
      py: H - pad - (H - pad * 1.4) * (y / ymax)
    };
  }

  function LABS_knn(host) {
    wrap(host, 'k-Nearest Neighbours — classify a new point', [
      '<p class="hintline" style="margin-top:0">Click anywhere in the plot to move the query point ✕. The lab computes every Euclidean distance, takes the k smallest, and votes.</p>',
      '<div class="lab-split"><div><div id="knnCanvas"></div>',
      '<p class="hintline">Click on the plot to add a training point of the selected class.</p></div><div>',
      '<div class="controls">',
      '<label class="field">k<input type="number" id="knnK" value="3" min="1" max="12" step="1"></label>',
      '<label class="field">Click adds<select id="knnAddClass"><option value="0">Class A</option><option value="1">Class B</option></select></label>',
      '</div>',
      '<label class="switch"><input type="checkbox" id="knnScaled" checked> Show distance (no weighting)</label>',
      '<div class="out" id="knnOut" style="margin-top:10px"></div>',
      '<button class="btn btn-sm" id="knnReset" style="margin-top:10px">Reset points</button>',
      '</div></div>'
    ].join(''), 'Lab');
    var pts = KNN_PTS.map(function (p) { return { x: p.x, y: p.y, c: p.c }; });
    var query = { x: 4.4, y: 4.1 };
    var W = 640, H = 400, MAX = 10;
    var cv = canvasIn($('#knnCanvas'), W, H);
    var ctx = cv.getContext('2d');

    function draw() {
      var pad = axes(ctx, W, H, MAX, MAX);
      // decision hint: circle of k-th distance
      pts.forEach(function (p) {
        var s = toPx(p.x, p.y, W, H, MAX, MAX, pad);
        ctx.beginPath(); ctx.arc(s.px, s.py, 7, 0, Math.PI * 2);
        ctx.fillStyle = CLS[p.c].fill; ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      });
      var k = Math.min(pts.length, Math.max(1, parseInt($('#knnK').value, 10) || 3));
      var ds = pts.map(function (p, i) {
        return { i: i, d: Math.sqrt(Math.pow(p.x - query.x, 2) + Math.pow(p.y - query.y, 2)), p: p };
      }).sort(function (a, b) { return a.d - b.d; });
      var near = ds.slice(0, k);
      var qp = toPx(query.x, query.y, W, H, MAX, MAX, pad);
      near.forEach(function (n) {
        var s = toPx(n.p.x, n.p.y, W, H, MAX, MAX, pad);
        ctx.beginPath(); ctx.moveTo(qp.px, qp.py); ctx.lineTo(s.px, s.py);
        ctx.strokeStyle = 'rgba(63,79,216,.35)'; ctx.lineWidth = 1.6; ctx.stroke();
      });
      ctx.strokeStyle = 'rgba(180,105,14,.5)'; ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(qp.px, qp.py, toPx(near[near.length - 1].d, 0, W, H, MAX, MAX, pad).px - pad, 0, Math.PI * 2);
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#b4690e'; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(qp.px - 7, qp.py - 7); ctx.lineTo(qp.px + 7, qp.py + 7);
      ctx.moveTo(qp.px + 7, qp.py - 7); ctx.lineTo(qp.px - 7, qp.py + 7);
      ctx.stroke();

      var votes = [0, 0];
      near.forEach(function (n) { votes[n.p.c]++; });
      var pred = votes[1] > votes[0] ? 1 : 0;
      var tie = votes[0] === votes[1];
      var out = '<p style="margin-bottom:6px"><b>Query</b> (' + fx(query.x, 2) + ', ' + fx(query.y, 2) + ') · <b>k = ' + k + '</b></p>';
      out += table(['Neighbour', 'Class', { num: 'Distance' }, 'Rank'],
        near.map(function (n, i) { return ['P' + (n.i + 1), 'Class ' + (n.p.c === 0 ? 'A' : 'B'), { num: fx(n.d, 3) }, { num: i + 1 }]; }));
      out += '<div class="ans"><b>Prediction: ' + (tie ? 'tie — lower k or add a tie-break rule' : 'Class ' + (pred === 0 ? 'A' : 'B')) + '</b> — votes A=' + votes[0] + ', B=' + votes[1] + '.</div>';
      if (ds.length > k) out += '<p class="hintline">Next-nearest distance ' + fx(ds[k].d, 3) + ' (excluded).</p>';
      $('#knnOut').innerHTML = out;
    }

    cv.addEventListener('click', function (e) {
      var r = cv.getBoundingClientRect();
      var px = (e.clientX - r.left) * (W / r.width), py = (e.clientY - r.top) * (H / r.height);
      var pad = 34;
      var x = (px - pad) / (W - pad * 1.4) * MAX;
      var y = (H - pad - py) / (H - pad * 1.4) * MAX;
      x = Math.max(0, Math.min(MAX, x)); y = Math.max(0, Math.min(MAX, y));
      if (e.shiftKey) { query = { x: x, y: y }; }
      else if (Math.abs(x - query.x) < 0.35 && Math.abs(y - query.y) < 0.35) { query = { x: x, y: y }; }
      else { pts.push({ x: x, y: y, c: parseInt($('#knnAddClass').value, 10) }); }
      draw();
    });
    $('#knnK').addEventListener('input', draw);
    $('#knnReset').addEventListener('click', function () {
      pts = KNN_PTS.map(function (p) { return { x: p.x, y: p.y, c: p.c }; });
      query = { x: 4.4, y: 4.1 }; draw();
    });
    draw();
  }

  /* ====================================================== 3. K-MEANS ==== */
  var KM_PTS = [[1,1.2],[1.6,2.1],[2.2,1.1],[2.8,2.6],[1.2,3.1],[3.4,1.9],
                [6.2,6.1],[6.9,7.2],[7.6,6.3],[8.2,7.6],[5.6,7.1],[7.1,5.4],
                [4.6,4.2],[5.2,3.4]];

  function LABS_kmeans(host) {
    wrap(host, 'k-Means — run Lloyd\'s algorithm step by step', [
      '<p class="hintline" style="margin-top:0">Points are plotted in a 0–10 × 0–10 space. Initial centroids are the first k points unless you re-initialise randomly.</p>',
      '<div class="lab-split"><div><div id="kmCanvas"></div><p class="hintline">Click to add a point.</p></div><div>',
      '<div class="controls"><label class="field">k<input type="number" id="kmK" value="2" min="1" max="6" step="1"></label>',
      '<label class="field">Max iterations<input type="number" id="kmIt" value="6" min="1" max="20" step="1"></label></div>',
      '<button class="btn btn-sm btn-primary" id="kmRun">Run to convergence</button> ',
      '<button class="btn btn-sm" id="kmStep">One step</button> ',
      '<button class="btn btn-sm" id="kmReset">Reset</button>',
      '<div class="out" id="kmOut" style="margin-top:12px"></div>',
      '</div></div>'
    ].join(''), 'Lab');
    var pts = KM_PTS.map(function (p, i) { return { x: p[0], y: p[1], c: -1, id: i }; });
    var cent = [], iter = 0, history = [];
    var W = 640, H = 400, MAX = 10;
    var cv = canvasIn($('#kmCanvas'), W, H);
    var ctx = cv.getContext('2d');
    var COL = ['#3f4fd8', '#0d8b7d', '#b4690e', '#a3318c', '#b3261e', '#4b5563'];

    function init() {
      var k = Math.min(6, Math.max(1, parseInt($('#kmK').value, 10) || 2));
      cent = pts.slice(0, k).map(function (p) { return { x: p.x, y: p.y }; });
      pts.forEach(function (p) { p.c = -1; });
      iter = 0; history = [];
    }
    function assign() {
      pts.forEach(function (p) {
        var best = 0, bd = Infinity;
        cent.forEach(function (c, ci) {
          var d = Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2);
          if (d < bd) { bd = d; best = ci; }
        });
        p.c = best;
      });
    }
    function update() {
      var moved = 0;
      cent = cent.map(function (c, ci) {
        var mem = pts.filter(function (p) { return p.c === ci; });
        if (!mem.length) return c;
        var nx = mem.reduce(function (s, p) { return s + p.x; }, 0) / mem.length;
        var ny = mem.reduce(function (s, p) { return s + p.y; }, 0) / mem.length;
        if (Math.abs(nx - c.x) > 1e-9 || Math.abs(ny - c.y) > 1e-9) moved++;
        return { x: nx, y: ny };
      });
      return moved;
    }
    function sse() {
      return pts.reduce(function (s, p) {
        var c = cent[p.c] || { x: 0, y: 0 };
        return s + Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2);
      }, 0);
    }
    function draw() {
      var pad = axes(ctx, W, H, MAX, MAX);
      pts.forEach(function (p) {
        var s = toPx(p.x, p.y, W, H, MAX, MAX, pad);
        ctx.beginPath(); ctx.arc(s.px, s.py, 6, 0, Math.PI * 2);
        ctx.fillStyle = p.c < 0 ? '#b9c3d8' : COL[p.c % COL.length];
        ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.stroke();
      });
      cent.forEach(function (c, ci) {
        var s = toPx(c.x, c.y, W, H, MAX, MAX, pad);
        ctx.save();
        ctx.translate(s.px, s.py); ctx.rotate(Math.PI / 4);
        ctx.fillStyle = COL[ci % COL.length]; ctx.strokeStyle = '#0a1020'; ctx.lineWidth = 1.4;
        ctx.fillRect(-7, -7, 14, 14); ctx.strokeRect(-7, -7, 14, 14);
        ctx.restore();
      });
      var h = '<p style="margin-bottom:6px"><b>Iteration ' + iter + '</b> · SSE = ' + fx(sse(), 3) + '</p>';
      h += table(['Cluster', { num: 'Size' }, { num: 'Centroid x' }, { num: 'Centroid y' }],
        cent.map(function (c, ci) {
          return ['<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:' + COL[ci % COL.length] + ';margin-right:6px"></span>C' + (ci + 1),
            { num: pts.filter(function (p) { return p.c === ci; }).length }, { num: fx(c.x, 3) }, { num: fx(c.y, 3) }];
        }));
      $('#kmOut').innerHTML = h;
    }
    function step() {
      assign();
      var moved = update();
      iter++;
      draw();
      return moved;
    }
    $('#kmRun').addEventListener('click', function () {
      init(); assign();
      var maxIt = parseInt($('#kmIt').value, 10) || 6;
      for (var i = 0; i < maxIt; i++) { if (step() === 0) break; }
      draw();
    });
    $('#kmStep').addEventListener('click', function () {
      if (!cent.length) init();
      step();
    });
    $('#kmK').addEventListener('change', function () { init(); assign(); draw(); });
    $('#kmReset').addEventListener('click', function () {
      pts = KM_PTS.map(function (p, i) { return { x: p[0], y: p[1], c: -1, id: i }; });
      init(); assign(); draw();
    });
    cv.addEventListener('click', function (e) {
      var r = cv.getBoundingClientRect();
      var px = (e.clientX - r.left) * (W / r.width), py = (e.clientY - r.top) * (H / r.height);
      var pad = 34;
      pts.push({
        x: Math.max(0, Math.min(MAX, (px - pad) / (W - pad * 1.4) * MAX)),
        y: Math.max(0, Math.min(MAX, (H - pad - py) / (H - pad * 1.4) * MAX)),
        c: -1, id: pts.length
      });
      if (!cent.length) init();
      draw();
    });
    init(); assign(); draw();
  }

  /* ================================================= 4. ENTROPY / GAIN == */
  var DS = {
    attrs: ['age', 'income', 'student', 'credit_rating'],
    rows: [
      ['youth', 'high', 'no', 'fair', 'no'],
      ['youth', 'high', 'no', 'excellent', 'no'],
      ['middle_aged', 'high', 'no', 'fair', 'yes'],
      ['senior', 'medium', 'no', 'fair', 'yes'],
      ['senior', 'low', 'yes', 'fair', 'yes'],
      ['senior', 'low', 'yes', 'excellent', 'no'],
      ['middle_aged', 'low', 'yes', 'excellent', 'yes'],
      ['youth', 'medium', 'no', 'fair', 'no'],
      ['youth', 'low', 'yes', 'fair', 'yes'],
      ['senior', 'medium', 'yes', 'fair', 'yes'],
      ['youth', 'medium', 'yes', 'excellent', 'yes'],
      ['middle_aged', 'medium', 'no', 'excellent', 'yes'],
      ['middle_aged', 'high', 'yes', 'fair', 'yes'],
      ['senior', 'medium', 'no', 'excellent', 'no']
    ]
  };

  function entropyOf(rows) {
    var n = rows.length; if (!n) return 0;
    var c = {};
    rows.forEach(function (r) { c[r[4]] = (c[r[4]] || 0) + 1; });
    return Object.keys(c).reduce(function (s, k) {
      var p = c[k] / n; return s - p * Math.log2(p);
    }, 0);
  }

  function LABS_entropy(host) {
    wrap(host, 'Information gain — build the first split of a decision tree', [
      '<p class="hintline" style="margin-top:0">Default data is the 14-row <i>buys_computer</i> training set used in the textbook. Change any cell, add a row, or add an attribute; entropies and gains are recomputed.</p>',
      '<div id="enTable"></div>',
      '<div class="controls" style="margin-top:10px"><button class="btn btn-sm btn-primary" id="enRun">Compute entropy and gain</button> ',
      '<button class="btn btn-sm" id="enAddRow">Add row</button> ',
      '<button class="btn btn-sm" id="enReset">Reset data</button></div>',
      '<div class="out" id="enOut"></div>'
    ].join(''), 'Lab');
    var rows = DS.rows.map(function (r) { return r.slice(); });

    function grid() {
      var h = '<div class="table-wrap"><table><thead><tr>' + DS.attrs.map(function (a) { return '<th>' + esc(a) + '</th>'; }).join('') +
        '<th>buys_computer</th><th></th></tr></thead><tbody>';
      rows.forEach(function (r, i) {
        h += '<tr>' + r.map(function (v, j) {
          return '<td><input type="text" data-r="' + i + '" data-c="' + j + '" value="' + esc(v) + '" style="min-width:82px"></td>';
        }).join('') + '<td><button class="btn btn-sm btn-ghost" data-del="' + i + '">✕</button></td></tr>';
      });
      h += '</tbody></table></div>';
      $('#enTable').innerHTML = h;
      $$('#enTable input').forEach(function (inp) {
        inp.addEventListener('change', function () {
          rows[+inp.getAttribute('data-r')][+inp.getAttribute('data-c')] = inp.value.trim();
          run();
        });
      });
      $$('#enTable [data-del]').forEach(function (b) {
        b.addEventListener('click', function () { rows.splice(+b.getAttribute('data-del'), 1); grid(); run(); });
      });
    }

    function run() {
      var out = $('#enOut');
      var n = rows.length;
      if (!n) { out.innerHTML = '<div class="err">Add at least one row.</div>'; return; }
      var H = entropyOf(rows);
      var cls = {};
      rows.forEach(function (r) { cls[r[4]] = (cls[r[4]] || 0) + 1; });
      var h = '<h4>Step 1 — entropy of the whole set</h4>';
      h += '<p style="font-size:13.4px">Classes: ' + Object.keys(cls).map(function (k) { return '<b>' + esc(k) + '</b> = ' + cls[k] + ' of ' + n; }).join(', ') + '.</p>';
      h += '<div class="formula"><span class="fx">Info(D) = − Σ p<sub>i</sub> log<sub>2</sub> p<sub>i</sub> = ' +
        Object.keys(cls).map(function (k) { return '−(' + cls[k] + '/' + n + ')log₂(' + cls[k] + '/' + n + ')'; }).join(' ') +
        ' = <b>' + fx(H, 4) + '</b></span></div>';

      h += '<h4>Step 2 — information needed after splitting on each attribute</h4>';
      var gains = [];
      DS.attrs.forEach(function (a, ai) {
        var groups = {};
        rows.forEach(function (r) { (groups[r[ai]] = groups[r[ai]] || []).push(r); });
        var info = 0, parts = [];
        Object.keys(groups).sort().forEach(function (v) {
          var g = groups[v], e = entropyOf(g);
          info += g.length / n * e;
          var cc = {}; g.forEach(function (r) { cc[r[4]] = (cc[r[4]] || 0) + 1; });
          parts.push([esc(v), { num: g.length }, Object.keys(cc).map(function (k) { return k + ':' + cc[k]; }).join(', '), { num: fx(e, 4) }, { num: fx(g.length / n * e, 4) }]);
        });
        var gain = H - info;
        gains.push({ a: a, gain: gain, info: info });
        h += '<p style="margin:12px 0 4px;font-size:13.4px"><b>Split on ' + esc(a) + '</b> → Info' + esc(a) + '(D) = ' + fx(info, 4) + ', Gain = ' + fx(H, 4) + ' − ' + fx(info, 4) + ' = <b>' + fx(gain, 4) + '</b></p>';
        h += table([esc(a), { num: 'Rows' }, 'Class counts', { num: 'Entropy' }, { num: 'Weight × entropy' }], parts);
      });

      gains.sort(function (x, y) { return y.gain - x.gain; });
      h += '<h4>Step 3 — choose the splitting attribute</h4>';
      h += table(['Attribute', { num: 'Gain' }, 'Rank'],
        gains.map(function (g, i) { return [esc(g.a), { num: fx(g.gain, 4) }, { num: i + 1 }]; }));
      h += '<div class="ans"><b>Best split: ' + esc(gains[0].a) + '</b> with information gain ' + fx(gains[0].gain, 4) +
        '. Recurse on each branch until every leaf is pure or the gain is zero.</div>';
      out.innerHTML = h;
    }

    $('#enRun').addEventListener('click', run);
    $('#enAddRow').addEventListener('click', function () {
      rows.push([DS.attrs[0], '', '', '', '']); grid(); run();
    });
    $('#enReset').addEventListener('click', function () {
      rows = DS.rows.map(function (r) { return r.slice(); }); grid(); run();
    });
    grid(); run();
  }

  /* ================================================== 5. NAIVE BAYES ==== */
  function LABS_bayes(host) {
    wrap(host, 'Naive Bayes — posterior probability with step-by-step arithmetic', [
      '<p class="hintline" style="margin-top:0">Trained on the same 14-row <i>buys_computer</i> set. Choose the attribute values of the record you want to classify.</p>',
      '<div class="controls" id="nbCtl"></div>',
      '<label class="switch"><input type="checkbox" id="nbLap" checked> Laplace (add-one) smoothing — avoids zero probabilities</label>',
      '<div class="out" id="nbOut" style="margin-top:12px"></div>'
    ].join(''), 'Lab');
    var rows = DS.rows, clsVals = ['yes', 'no'];
    var sel = {};
    DS.attrs.forEach(function (a, ai) {
      var vals = [];
      rows.forEach(function (r) { if (vals.indexOf(r[ai]) < 0) vals.push(r[ai]); });
      sel[a] = vals[0];
      var c = document.createElement('label');
      c.className = 'field';
      c.textContent = a;
      var s = document.createElement('select');
      s.id = 'nb-' + ai;
      s.innerHTML = vals.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join('');
      s.addEventListener('change', function () { sel[a] = s.value; run(); });
      c.appendChild(s);
      $('#nbCtl').appendChild(c);
    });

    function run() {
      var N = rows.length;
      var lap = $('#nbLap').checked;
      var k = lap ? 2 : 0; // number of class values
      var priors = {}, counts = {};
      clsVals.forEach(function (c) {
        counts[c] = rows.filter(function (r) { return r[4] === c; }).length;
        priors[c] = counts[c] / N;
      });
      var h = '<h4>Step 1 — prior probabilities</h4>';
      h += table(['Class', { num: 'Count' }, { num: 'P(C)' }],
        clsVals.map(function (c) { return [esc(c), { num: counts[c] }, { num: fx(priors[c], 4) }]; }));

      h += '<h4>Step 2 — conditional probabilities P(x<sub>i</sub> | C)</h4>';
      var rowsT = [];
      var probs = {};
      clsVals.forEach(function (c) { probs[c] = {}; });
      DS.attrs.forEach(function (a, ai) {
        clsVals.forEach(function (c) {
          var sub = rows.filter(function (r) { return r[4] === c; });
          var vals = [];
          rows.forEach(function (r) { if (vals.indexOf(r[ai]) < 0) vals.push(r[ai]); });
          var num = sub.filter(function (r) { return r[ai] === sel[a]; }).length;
          var p = (num + (lap ? 1 : 0)) / (sub.length + (lap ? vals.length : 0));
          probs[c][a] = p;
          rowsT.push([esc(a) + ' = ' + esc(sel[a]), esc(c), { num: num + '/' + sub.length }, { num: fx(p, 4) }]);
        });
      });
      h += table(['Attribute value', 'Class', 'Count', { num: 'P(x|C)' }], rowsT);

      h += '<h4>Step 3 — multiply and normalise</h4>';
      var raw = {};
      clsVals.forEach(function (c) {
        raw[c] = priors[c];
        DS.attrs.forEach(function (a) { raw[c] *= probs[c][a]; });
      });
      var Z = raw.yes + raw.no;
      h += '<p style="font-size:13.4px">P(X|yes)·P(yes) = ' +
        fx(priors.yes, 4) + ' × ' + DS.attrs.map(function (a) { return fx(probs.yes[a], 4); }).join(' × ') + ' = <b>' + raw.yes.toExponential(3) + '</b><br>' +
        'P(X|no)·P(no) = ' + fx(priors.no, 4) + ' × ' + DS.attrs.map(function (a) { return fx(probs.no[a], 4); }).join(' × ') + ' = <b>' + raw.no.toExponential(3) + '</b></p>';
      h += table(['Class', { num: 'P(X|C)·P(C)' }, { num: 'P(C|X)' }],
        clsVals.map(function (c) { return [esc(c), { num: raw[c].toExponential(4) }, { num: fx(raw[c] / Z, 4) }]; }));
      var win = raw.yes >= raw.no ? 'yes' : 'no';
      h += '<div class="ans"><b>Prediction: buys_computer = ' + win + '</b> — P(' + win + ' | X) = ' + fx(raw[win] / Z, 4) +
        '. The winner is unchanged whether or not you smooth, because every likelihood is non-zero here.</div>';
      $('#nbOut').innerHTML = h;
    }
    $('#nbLap').addEventListener('change', run);
    run();
  }

  /* ===================================================== 6. DBSCAN ====== */
  var DB_PTS = [[1,1],[1.4,1.6],[1.9,1.2],[2.3,2.1],[1.1,2.4],[2.6,1.5],
                [6,6.2],[6.5,7],[7.1,6.4],[7.6,7.4],[6.2,7.6],
                [4.5,1.2],[9.2,9.1]];

  function LABS_dbscan(host) {
    wrap(host, 'DBSCAN — density-based clustering with noise', [
      '<p class="hintline" style="margin-top:0">Core point: at least MinPts points inside radius ε (counting itself). Border point: inside ε of a core point but not core. Everything else is noise.</p>',
      '<div class="lab-split"><div><div id="dbCanvas"></div><p class="hintline">Click to add a point.</p></div><div>',
      '<div class="controls"><label class="field">ε (epsilon)<input type="number" id="dbEps" value="1.2" min="0.2" max="4" step="0.1"></label>',
      '<label class="field">MinPts<input type="number" id="dbMin" value="3" min="2" max="10" step="1"></label></div>',
      '<button class="btn btn-sm btn-primary" id="dbRun">Run DBSCAN</button> ',
      '<button class="btn btn-sm" id="dbReset">Reset</button>',
      '<div class="out" id="dbOut" style="margin-top:12px"></div>',
      '</div></div>'
    ].join(''), 'Lab');
    var pts = DB_PTS.map(function (p, i) { return { x: p[0], y: p[1], c: -1, id: i, type: '' }; });
    var W = 640, H = 400, MAX = 10;
    var cv = canvasIn($('#dbCanvas'), W, H);
    var ctx = cv.getContext('2d');
    var COL = ['#3f4fd8', '#0d8b7d', '#b4690e', '#a3318c', '#2f6f9e'];

    function dist(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)); }

    function run() {
      var eps = Math.max(0.2, parseFloat($('#dbEps').value) || 1.2);
      var minPts = Math.max(2, parseInt($('#dbMin').value, 10) || 3);
      pts.forEach(function (p) { p.c = -1; p.type = ''; });
      var neigh = pts.map(function (p) {
        return pts.filter(function (q) { return dist(p, q) <= eps + 1e-9; }).map(function (q) { return q.id; });
      });
      var isCore = pts.map(function (p) { return neigh[p.id].length >= minPts; });
      var cluster = 0;
      pts.forEach(function (p) {
        if (p.c !== -1 || !isCore[p.id]) return;
        p.c = cluster;
        var queue = neigh[p.id].slice();
        while (queue.length) {
          var qid = queue.shift();
          var q = pts[qid];
          if (q.c === -1) {
            q.c = cluster;
            if (isCore[qid]) {
              neigh[qid].forEach(function (r) { if (pts[r].c === -1) queue.push(r); });
            }
          }
        }
        cluster++;
      });
      pts.forEach(function (p, i) {
        if (p.c === -1) p.type = 'noise';
        else p.type = isCore[i] ? 'core' : 'border';
      });

      var pad = axes(ctx, W, H, MAX, MAX);
      // epsilon circle for first core point
      var firstCore = pts.filter(function (p) { return p.type === 'core'; })[0];
      if (firstCore) {
        var s0 = toPx(firstCore.x, firstCore.y, W, H, MAX, MAX, pad);
        var rr = (W - pad * 1.4) * (eps / MAX);
        ctx.beginPath(); ctx.arc(s0.px, s0.py, rr, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(63,79,216,.06)'; ctx.fill();
        ctx.strokeStyle = 'rgba(63,79,216,.4)'; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
      }
      pts.forEach(function (p) {
        var s = toPx(p.x, p.y, W, H, MAX, MAX, pad);
        if (p.type === 'noise') {
          ctx.strokeStyle = '#b3261e'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(s.px - 5, s.py - 5); ctx.lineTo(s.px + 5, s.py + 5);
          ctx.moveTo(s.px + 5, s.py - 5); ctx.lineTo(s.px - 5, s.py + 5);
          ctx.stroke();
        } else {
          ctx.beginPath(); ctx.arc(s.px, s.py, p.type === 'core' ? 6.5 : 5, 0, Math.PI * 2);
          ctx.fillStyle = p.type === 'core' ? COL[p.c % COL.length] : '#fff';
          ctx.fill();
          ctx.strokeStyle = COL[p.c % COL.length]; ctx.lineWidth = 2; ctx.stroke();
        }
      });

      var clusters = {};
      pts.forEach(function (p) { if (p.c >= 0) (clusters[p.c] = clusters[p.c] || []).push(p); });
      var h = '<p style="margin-bottom:6px"><b>ε = ' + eps + ', MinPts = ' + minPts + '</b> → ' + Object.keys(clusters).length + ' cluster(s), ' +
        pts.filter(function (p) { return p.type === 'noise'; }).length + ' noise point(s)</p>';
      h += table(['Point', { num: 'x' }, { num: 'y' }, { num: '|Nε|' }, 'Role', 'Cluster'],
        pts.map(function (p) {
          return ['P' + p.id, { num: fx(p.x, 2) }, { num: fx(p.y, 2) }, { num: neigh[p.id].length },
            p.type === 'core' ? '<b>core</b>' : p.type === 'border' ? 'border' : '<span style="color:#b3261e">noise</span>',
            p.c >= 0 ? 'C' + (p.c + 1) : '—'];
        }));
      h += '<p class="hintline">Increasing ε merges clusters and turns border points into core points; increasing MinPts does the reverse.</p>';
      $('#dbOut').innerHTML = h;
    }
    cv.addEventListener('click', function (e) {
      var r = cv.getBoundingClientRect();
      var px = (e.clientX - r.left) * (W / r.width), py = (e.clientY - r.top) * (H / r.height);
      var pad = 34;
      pts.push({
        x: Math.max(0, Math.min(MAX, (px - pad) / (W - pad * 1.4) * MAX)),
        y: Math.max(0, Math.min(MAX, (H - pad - py) / (H - pad * 1.4) * MAX)),
        c: -1, id: pts.length, type: ''
      });
      run();
    });
    $('#dbRun').addEventListener('click', run);
    $('#dbReset').addEventListener('click', function () {
      pts = DB_PTS.map(function (p, i) { return { x: p[0], y: p[1], c: -1, id: i, type: '' }; });
      run();
    });
    run();
  }

  /* ======================================================== 7. OLAP ===== */
  var CUBE = {
    products: ['Laptop', 'Phone'],
    quarters: ['Q1', 'Q2', 'Q3', 'Q4'],
    regions: ['North', 'South'],
    // cell values: [product][quarter][region]
    v: [
      [[120, 90], [140, 110], [150, 100], [180, 130]],
      [[200, 160], [210, 170], [230, 190], [260, 210]]
    ]
  };

  function LABS_olap(host) {
    wrap(host, 'OLAP cube — roll-up, drill-down, slice, dice and pivot', [
      '<p class="hintline" style="margin-top:0">A 3-D sales cube: product × quarter × region, values in ₹ lakh. Apply an operation and watch the displayed table change.</p>',
      '<div class="controls">',
      '<button class="btn btn-sm btn-primary" data-op="base">Full cube (pivot: quarters × regions)</button>',
      '<button class="btn btn-sm" data-op="rollup">Roll-up (drop region)</button>',
      '<button class="btn btn-sm" data-op="drill">Drill-down (quarters → months of Q1)</button>',
      '<button class="btn btn-sm" data-op="slice">Slice (region = North)</button>',
      '<button class="btn btn-sm" data-op="dice">Dice (Q1–Q2, North)</button>',
      '<button class="btn btn-sm" data-op="pivot">Pivot (products × regions)</button>',
      '</div>',
      '<div class="out" id="olapOut"></div>'
    ].join(''), 'Lab');

    function sum(f) {
      var t = 0;
      CUBE.v.forEach(function (p, pi) { p.forEach(function (q, qi) { q.forEach(function (r, ri) { if (f(pi, qi, ri)) t += r; }); }); });
      return t;
    }
    function render(op) {
      var h = '', out = $('#olapOut');
      if (op === 'base') {
        h = '<p class="hintline">Each row is a quarter; columns are regions; separate blocks per product. The grand total is the <b>base cuboid</b>.</p>';
        CUBE.products.forEach(function (p, pi) {
          h += '<h4>' + p + '</h4>' + table(['Quarter', 'North', 'South', 'Total'],
            CUBE.quarters.map(function (q, qi) {
              var a = CUBE.v[pi][qi][0], b = CUBE.v[pi][qi][1];
              return [q, { num: a }, { num: b }, { num: a + b }];
            }).concat([['<b>Total</b>', { num: CUBE.quarters.reduce(function (s, _, qi) { return s + CUBE.v[pi][qi][0]; }, 0) },
              { num: CUBE.quarters.reduce(function (s, _, qi) { return s + CUBE.v[pi][qi][1]; }, 0) },
              { num: CUBE.quarters.reduce(function (s, _, qi) { return s + CUBE.v[pi][qi][0] + CUBE.v[pi][qi][1]; }, 0) }]]));
        });
        h += '<div class="ans">Grand total = ₹' + sum(function () { return true; }) + ' lakh.</div>';
      } else if (op === 'rollup') {
        h = '<p class="hintline">Roll-up aggregates over the region dimension: the cube loses one dimension and becomes product × quarter.</p>';
        h += table(['Product', 'Q1', 'Q2', 'Q3', 'Q4', 'Total'],
          CUBE.products.map(function (p, pi) {
            var row = [p];
            var tot = 0;
            CUBE.quarters.forEach(function (q, qi) {
              var s = CUBE.v[pi][qi][0] + CUBE.v[pi][qi][1];
              tot += s; row.push({ num: s });
            });
            row.push({ num: tot });
            return row;
          }));
        h += '<div class="ans">Roll-up total unchanged: ₹' + sum(function () { return true; }) + ' lakh — aggregation only removes detail, it never changes the sum.</div>';
      } else if (op === 'drill') {
        h = '<p class="hintline">Drill-down goes from quarter to month. The quarter values are split into three months that add back exactly to the quarter total.</p>';
        var months = ['Jan', 'Feb', 'Mar'];
        var split = [[0.30, 0.35, 0.35], [0.28, 0.36, 0.36]];
        h += table(['Product', 'Month', 'North', 'South', 'Month total'],
          CUBE.products.map(function (p, pi) {
            return months.map(function (m, mi) {
              var n = Math.round(CUBE.v[pi][0][0] * split[pi][mi]);
              var s = Math.round(CUBE.v[pi][0][1] * split[pi][mi]);
              return [p, m, { num: n }, { num: s }, { num: n + s }];
            });
          }).reduce(function (a, b) { return a.concat(b); }, []));
        h += '<div class="ans">Check: Jan + Feb + Mar for Laptop/North = ' +
          months.map(function (_, mi) { return Math.round(CUBE.v[0][0][0] * split[0][mi]); }).join(' + ') + ' = ' + CUBE.v[0][0][0] + ' ✓</div>';
      } else if (op === 'slice') {
        h = '<p class="hintline">Slice fixes one dimension value (region = North), leaving a 2-D product × quarter table.</p>';
        h += table(['Product', 'Q1', 'Q2', 'Q3', 'Q4'],
          CUBE.products.map(function (p, pi) {
            return [p].concat(CUBE.quarters.map(function (_, qi) { return { num: CUBE.v[pi][qi][0] }; }));
          }));
        h += '<div class="ans">North total = ₹' + sum(function (_, __, ri) { return ri === 0; }) + ' lakh.</div>';
      } else if (op === 'dice') {
        h = '<p class="hintline">Dice selects a sub-cube by ranges on two dimensions: quarters Q1–Q2 and region North.</p>';
        h += table(['Product', 'Q1', 'Q2', 'Sub-cube total'],
          CUBE.products.map(function (p, pi) {
            return [p, { num: CUBE.v[pi][0][0] }, { num: CUBE.v[pi][1][0] }, { num: CUBE.v[pi][0][0] + CUBE.v[pi][1][0] }];
          }));
        h += '<div class="ans">Dice result = ₹' + sum(function (_, qi, ri) { return qi <= 1 && ri === 0; }) + ' lakh.</div>';
      } else if (op === 'pivot') {
        h = '<p class="hintline">Pivot rotates the axes: products become columns, regions become rows.</p>';
        h += table(['Region', 'Laptop', 'Phone', 'Total'],
          CUBE.regions.map(function (r, ri) {
            var row = [r];
            var tot = 0;
            CUBE.products.forEach(function (p, pi) {
              var s = CUBE.quarters.reduce(function (a, _, qi) { return a + CUBE.v[pi][qi][ri]; }, 0);
              tot += s; row.push({ num: s });
            });
            row.push({ num: tot });
            return row;
          }));
        h += '<div class="ans">Same cells, new orientation — the total is still ₹' + sum(function () { return true; }) + ' lakh.</div>';
      }
      out.innerHTML = h;
    }
    $$('[data-op]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-op]').forEach(function (x) { x.classList.remove('btn-primary'); });
        b.classList.add('btn-primary');
        render(b.getAttribute('data-op'));
      });
    });
    render('base');
  }

  /* ==================================================== 8. METRICS ===== */
  function LABS_metrics(host) {
    wrap(host, 'Classifier evaluation — confusion matrix to metrics', [
      '<p class="hintline" style="margin-top:0">Enter the four cells of a 2 × 2 confusion matrix for the positive class. All measures are derived from these four numbers.</p>',
      '<div class="controls">',
      '<label class="field">TP<input type="number" id="mTP" value="40" min="0"></label>',
      '<label class="field">FP<input type="number" id="mFP" value="10" min="0"></label>',
      '<label class="field">FN<input type="number" id="mFN" value="15" min="0"></label>',
      '<label class="field">TN<input type="number" id="mTN" value="35" min="0"></label>',
      '</div><div class="out" id="mOut"></div>'
    ].join(''), 'Lab');
    function run() {
      var TP = Math.max(0, +$('#mTP').value || 0), FP = Math.max(0, +$('#mFP').value || 0),
        FN = Math.max(0, +$('#mFN').value || 0), TN = Math.max(0, +$('#mTN').value || 0);
      var N = TP + FP + FN + TN;
      if (!N) { $('#mOut').innerHTML = '<div class="err">At least one cell must be non-zero.</div>'; return; }
      var acc = (TP + TN) / N;
      var prec = TP + FP ? TP / (TP + FP) : 0;
      var rec = TP + FN ? TP / (TP + FN) : 0;
      var f1 = prec + rec ? 2 * prec * rec / (prec + rec) : 0;
      var spec = TN + FP ? TN / (TN + FP) : 0;
      var npv = TN + FN ? TN / (TN + FN) : 0;
      var bal = (rec + spec) / 2;
      var mccDen = Math.sqrt((TP + FP) * (TP + FN) * (TN + FP) * (TN + FN));
      var mcc = mccDen ? (TP * TN - FP * FN) / mccDen : 0;
      var h = '<h4>Confusion matrix</h4>';
      h += '<div class="table-wrap"><table><thead><tr><th></th><th>Predicted positive</th><th>Predicted negative</th><th>Total</th></tr></thead><tbody>' +
        '<tr><td><b>Actual positive</b></td><td class="num">TP = ' + TP + '</td><td class="num">FN = ' + FN + '</td><td class="num">' + (TP + FN) + '</td></tr>' +
        '<tr><td><b>Actual negative</b></td><td class="num">FP = ' + FP + '</td><td class="num">TN = ' + TN + '</td><td class="num">' + (FP + TN) + '</td></tr>' +
        '<tr><td><b>Total</b></td><td class="num">' + (TP + FP) + '</td><td class="num">' + (FN + TN) + '</td><td class="num">' + N + '</td></tr>' +
        '</tbody></table></div>';
      h += '<h4>Measures</h4>' + table(['Measure', 'Formula with your numbers', { num: 'Value' }], [
        ['Accuracy', '(TP+TN)/N = (' + TP + '+' + TN + ')/' + N, { num: fx(acc, 4) }],
        ['Error rate', '1 − accuracy', { num: fx(1 - acc, 4) }],
        ['Precision', 'TP/(TP+FP) = ' + TP + '/' + (TP + FP), { num: fx(prec, 4) }],
        ['Recall (sensitivity, TPR)', 'TP/(TP+FN) = ' + TP + '/' + (TP + FN), { num: fx(rec, 4) }],
        ['Specificity (TNR)', 'TN/(TN+FP) = ' + TN + '/' + (TN + FP), { num: fx(spec, 4) }],
        ['F1 score', '2PR/(P+R)', { num: fx(f1, 4) }],
        ['False positive rate', 'FP/(FP+TN)', { num: fx(FP + TN ? FP / (FP + TN) : 0, 4) }],
        ['Negative predictive value', 'TN/(TN+FN)', { num: fx(npv, 4) }],
        ['Balanced accuracy', '(TPR+TNR)/2', { num: fx(bal, 4) }],
        ['Matthews correlation coefficient', '(TP·TN − FP·FN)/√((TP+FP)(TP+FN)(TN+FP)(TN+FN))', { num: fx(mcc, 4) }]
      ]);
      h += '<div class="ans"><b>Read it like this.</b> Accuracy is ' + fx(acc * 100, 1) + '%, but accuracy alone can mislead on imbalanced data — ' +
        'with ' + (TP + FN) + ' real positives out of ' + N + ', a classifier that always predicts “negative” would already score ' + fx((TN + FP) / N * 100, 1) + '%. ' +
        'Precision ' + fx(prec * 100, 1) + '% and recall ' + fx(rec * 100, 1) + '% describe the two error types separately.</div>';
      $('#mOut').innerHTML = h;
    }
    ['mTP', 'mFP', 'mFN', 'mTN'].forEach(function (id) { $('#' + id).addEventListener('input', run); });
    run();
  }

  /* ================================================== 9. REGRESSION ===== */
  function LABS_regression(host) {
    wrap(host, 'Linear regression — least squares by hand', [
      '<p class="hintline" style="margin-top:0">One point per line as <code>x,y</code>. The lab fits y = b₀ + b₁x by ordinary least squares and reports the coefficient of determination.</p>',
      '<div class="lab-split"><div><label class="field" for="rgData">Data points</label>' +
      '<textarea id="rgData">1,2\n2,4\n3,5\n4,4\n5,5\n6,7\n7,8</textarea>' +
      '<div class="controls" style="margin-top:10px"><label class="field">Predict at x =<input type="number" id="rgX" value="8" step="0.5"></label>' +
      '<button class="btn btn-sm btn-primary" id="rgRun">Fit line</button></div></div>' +
      '<div><div id="rgCanvas"></div></div></div><div class="out" id="rgOut"></div>'
    ].join(''), 'Lab');
    var W = 620, H = 340;
    var cv = canvasIn($('#rgCanvas'), W, H);
    var ctx = cv.getContext('2d');
    function run() {
      var pts = $('#rgData').value.split('\n').map(function (l) {
        var p = l.split(',');
        return { x: parseFloat(p[0]), y: parseFloat(p[1]) };
      }).filter(function (p) { return isFinite(p.x) && isFinite(p.y); });
      if (pts.length < 2) { $('#rgOut').innerHTML = '<div class="err">Enter at least two valid points.</div>'; return; }
      var n = pts.length;
      var sx = pts.reduce(function (s, p) { return s + p.x; }, 0);
      var sy = pts.reduce(function (s, p) { return s + p.y; }, 0);
      var sxy = pts.reduce(function (s, p) { return s + p.x * p.y; }, 0);
      var sxx = pts.reduce(function (s, p) { return s + p.x * p.x; }, 0);
      var syy = pts.reduce(function (s, p) { return s + p.y * p.y; }, 0);
      var b1 = (n * sxy - sx * sy) / (n * sxx - sx * sx);
      var b0 = (sy - b1 * sx) / n;
      var ssTot = syy - sy * sy / n;
      var ssRes = pts.reduce(function (s, p) { var e = p.y - (b0 + b1 * p.x); return s + e * e; }, 0);
      var r2 = ssTot ? 1 - ssRes / ssTot : 0;
      var xq = parseFloat($('#rgX').value) || 0;

      var maxX = Math.max.apply(null, pts.map(function (p) { return p.x; })) * 1.15 + 1;
      var maxY = Math.max.apply(null, pts.map(function (p) { return p.y; })) * 1.15 + 1;
      var pad = axes(ctx, W, H, maxX, maxY);
      ctx.strokeStyle = '#b4690e'; ctx.lineWidth = 2;
      var a = toPx(0, b0, W, H, maxX, maxY, pad), b = toPx(maxX, b0 + b1 * maxX, W, H, maxX, maxY, pad);
      ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py); ctx.stroke();
      pts.forEach(function (p) {
        var s = toPx(p.x, p.y, W, H, maxX, maxY, pad);
        ctx.beginPath(); ctx.arc(s.px, s.py, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#3f4fd8'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
      });

      var h = '<h4>Working</h4>' + table(['Sum', 'Value'], [
        ['n', { num: n }], ['Σx', { num: fx(sx, 3) }], ['Σy', { num: fx(sy, 3) }],
        ['Σxy', { num: fx(sxy, 3) }], ['Σx²', { num: fx(sxx, 3) }], ['Σy²', { num: fx(syy, 3) }]
      ]);
      h += '<div class="formula"><span class="fx">b₁ = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²) = ' + fx(b1, 4) + '<br>b₀ = (Σy − b₁Σx)/n = ' + fx(b0, 4) + '<br>y = ' + fx(b0, 3) + ' + ' + fx(b1, 3) + 'x</span></div>';
      h += '<p style="font-size:13.6px">SS<sub>total</sub> = ' + fx(ssTot, 3) + ', SS<sub>residual</sub> = ' + fx(ssRes, 3) + ' → R² = 1 − SS<sub>res</sub>/SS<sub>tot</sub> = <b>' + fx(r2, 4) + '</b></p>';
      h += '<div class="ans">Prediction at x = ' + xq + ': ŷ = ' + fx(b0 + b1 * xq, 3) + '. The model explains ' + fx(r2 * 100, 1) + '% of the variance in y.</div>';
      $('#rgOut').innerHTML = h;
    }
    $('#rgRun').addEventListener('click', run);
    $('#rgData').addEventListener('change', run);
    $('#rgX').addEventListener('input', run);
    run();
  }

  /* ================================================= 10. PROXIMITY ===== */
  function LABS_similarity(host) {
    wrap(host, 'Proximity measures — distance and similarity between two records', [
      '<p class="hintline" style="margin-top:0">Numeric vectors use Euclidean, Manhattan, Minkowski, cosine and correlation; binary vectors additionally use the Jaccard coefficient.</p>',
      '<div class="controls">',
      '<label class="field" style="flex:1">Vector A<input type="text" id="pmA" value="1, 2, 3, 4"></label>',
      '<label class="field" style="flex:1">Vector B<input type="text" id="pmB" value="2, 4, 3, 1"></label>',
      '<button class="btn btn-sm btn-primary" id="pmRun">Compute</button>',
      '</div><div class="out" id="pmOut"></div>'
    ].join(''), 'Lab');
    function run() {
      var A = $('#pmA').value.split(/[\s,]+/).map(Number).filter(function (v) { return isFinite(v); });
      var B = $('#pmB').value.split(/[\s,]+/).map(Number).filter(function (v) { return isFinite(v); });
      if (A.length !== B.length || !A.length) { $('#pmOut').innerHTML = '<div class="err">Both vectors must have the same number of numeric components.</div>'; return; }
      var n = A.length;
      var euc = Math.sqrt(A.reduce(function (s, v, i) { return s + Math.pow(v - B[i], 2); }, 0));
      var man = A.reduce(function (s, v, i) { return s + Math.abs(v - B[i]); }, 0);
      var mink = A.reduce(function (s, v, i) { return s + Math.pow(Math.abs(v - B[i]), 3); }, 0);
      mink = Math.cbrt(mink);
      var dot = A.reduce(function (s, v, i) { return s + v * B[i]; }, 0);
      var na = Math.sqrt(A.reduce(function (s, v) { return s + v * v; }, 0));
      var nb = Math.sqrt(B.reduce(function (s, v) { return s + v * v; }, 0));
      var cos = dot / (na * nb);
      var ma = A.reduce(function (s, v) { return s + v; }, 0) / n, mb = B.reduce(function (s, v) { return s + v; }, 0) / n;
      var cov = A.reduce(function (s, v, i) { return s + (v - ma) * (B[i] - mb); }, 0);
      var va = Math.sqrt(A.reduce(function (s, v) { return s + Math.pow(v - ma, 2); }, 0));
      var vb = Math.sqrt(B.reduce(function (s, v) { return s + Math.pow(v - mb, 2); }, 0));
      var corr = cov / (va * vb);
      var bin = A.every(function (v) { return v === 0 || v === 1; }) && B.every(function (v) { return v === 0 || v === 1; });
      var f11 = 0, f10 = 0, f01 = 0, f00 = 0;
      if (bin) A.forEach(function (v, i) { if (v && B[i]) f11++; else if (v) f10++; else if (B[i]) f01++; else f00++; });
      var jac = bin ? f11 / (f11 + f10 + f01 || 1) : null;

      var h = table(['Measure', 'Formula', { num: 'Value' }], [
        ['Euclidean distance', '√Σ(aᵢ−bᵢ)²', { num: fx(euc, 4) }],
        ['Manhattan distance', 'Σ|aᵢ−bᵢ|', { num: fx(man, 4) }],
        ['Minkowski distance (p = 3)', '(Σ|aᵢ−bᵢ|³)^(1/3)', { num: fx(mink, 4) }],
        ['Cosine similarity', 'a·b / (‖a‖‖b‖)', { num: fx(cos, 4) }],
        ['Cosine distance', '1 − cosine similarity', { num: fx(1 - cos, 4) }],
        ['Pearson correlation', 'cov(a,b)/(σₐσ_b)', { num: fx(corr, 4) }]
      ]);
      if (bin) {
        h += '<h4>Binary attributes</h4>' + table(['Quantity', { num: 'Count' }], [
          ['f₁₁ (both 1)', { num: f11 }], ['f₁₀ (A=1, B=0)', { num: f10 }],
          ['f₀₁ (A=0, B=1)', { num: f01 }], ['f₀₀ (both 0)', { num: f00 }]
        ]);
        h += '<div class="ans">Jaccard coefficient = f₁₁/(f₁₁+f₁₀+f₀₁) = ' + f11 + '/' + (f11 + f10 + f01) + ' = <b>' + fx(jac, 4) + '</b>. Simple matching would also count f₀₀ and give ' + fx((f11 + f00) / n, 4) + '.</div>';
      }
      h += '<p class="hintline">Cosine ignores magnitude (direction only); correlation additionally removes the mean; Euclidean and Manhattan are sensitive to scale, so normalise attributes first.</p>';
      $('#pmOut').innerHTML = h;
    }
    $('#pmRun').addEventListener('click', run);
    run();
  }

  window.LABS = {
    apriori: LABS_apriori,
    knn: LABS_knn,
    kmeans: LABS_kmeans,
    entropy: LABS_entropy,
    bayes: LABS_bayes,
    dbscan: LABS_dbscan,
    olap: LABS_olap,
    metrics: LABS_metrics,
    regression: LABS_regression,
    similarity: LABS_similarity
  };
})();
