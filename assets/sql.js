/* ==========================================================================
   SQL Playground — real SQLite compiled to WebAssembly (sql.js).
   Runs entirely in the browser. Nothing is sent anywhere.
   ========================================================================== */
(function () {
  'use strict';

  var CDN = 'https://cdn.jsdelivr.net/npm/sql.js@1.10.2/dist/';
  var db = null, SQL = null;

  var SCHEMA = [
    "CREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT, brand TEXT);",
    "CREATE TABLE dim_city (city_key INTEGER PRIMARY KEY, city TEXT, state TEXT, region TEXT);",
    "CREATE TABLE dim_date (date_key INTEGER PRIMARY KEY, year INTEGER, quarter INTEGER, month INTEGER, month_name TEXT);",
    "CREATE TABLE fact_sales (sale_id INTEGER PRIMARY KEY, product_key INTEGER, city_key INTEGER, date_key INTEGER, units INTEGER, unit_price REAL, revenue REAL);",

    "INSERT INTO dim_product VALUES (1,'Laptop','Computing','Zenith'),(2,'Phone','Mobile','Zenith'),(3,'Tablet','Mobile','Orbit'),(4,'Monitor','Computing','Orbit');",
    "INSERT INTO dim_city VALUES (1,'Mumbai','Maharashtra','West'),(2,'Delhi','Delhi','North'),(3,'Bengaluru','Karnataka','South'),(4,'Chennai','Tamil Nadu','South');",
    "INSERT INTO dim_date VALUES (1,2024,1,1,'Jan'),(2,2024,1,2,'Feb'),(3,2024,2,4,'Apr'),(4,2024,3,7,'Jul'),(5,2025,1,1,'Jan'),(6,2025,1,2,'Feb'),(7,2025,2,4,'Apr'),(8,2025,3,7,'Jul');",

    "INSERT INTO fact_sales VALUES " +
      "(1,1,1,1,12,55000,660000),(2,2,1,1,40,22000,880000),(3,3,2,1,25,18000,450000),(4,4,2,1,18,12000,216000)," +
      "(5,1,3,2,9,55000,495000),(6,2,3,2,55,22000,1210000),(7,3,4,2,30,18000,540000),(8,4,1,2,22,12000,264000)," +
      "(9,1,1,3,15,54000,810000),(10,2,1,3,48,21500,1032000),(11,3,3,3,28,17500,490000),(12,4,3,3,20,12000,240000)," +
      "(13,1,2,4,11,54000,594000),(14,2,2,4,62,21500,1333000),(15,3,4,4,33,17500,577500),(16,4,4,4,25,12000,300000)," +
      "(17,1,3,5,18,52000,936000),(18,2,3,5,70,20500,1435000),(19,3,1,5,35,17000,595000),(20,4,1,5,28,11500,322000)," +
      "(21,1,2,6,14,52000,728000),(22,2,2,6,66,20500,1353000),(23,3,2,6,31,17000,527000),(24,4,3,6,24,11500,276000)," +
      "(25,1,4,7,10,52000,520000),(26,2,4,7,58,20500,1189000),(27,3,4,7,29,17000,493000),(28,4,2,7,21,11500,241500)," +
      "(29,1,1,8,20,51000,1020000),(30,2,1,8,75,20000,1500000),(31,3,3,8,38,16500,627000),(32,4,3,8,30,11500,345000);"
  ];

  var SAMPLES = {
    'Star join — revenue by category and region':
      "SELECT p.category, c.region, SUM(f.revenue) AS revenue\nFROM fact_sales f\nJOIN dim_product p ON p.product_key = f.product_key\nJOIN dim_city c    ON c.city_key    = f.city_key\nGROUP BY p.category, c.region\nORDER BY revenue DESC;",

    'Year-over-year revenue by product':
      "SELECT p.product_name,\n       SUM(CASE WHEN d.year = 2024 THEN f.revenue ELSE 0 END) AS rev_2024,\n       SUM(CASE WHEN d.year = 2025 THEN f.revenue ELSE 0 END) AS rev_2025\nFROM fact_sales f\nJOIN dim_product p ON p.product_key = f.product_key\nJOIN dim_date d    ON d.date_key    = f.date_key\nGROUP BY p.product_name\nORDER BY rev_2025 DESC;",

    'HAVING — categories above a revenue threshold':
      "SELECT p.category, SUM(f.revenue) AS revenue, COUNT(*) AS sale_lines\nFROM fact_sales f\nJOIN dim_product p ON p.product_key = f.product_key\nGROUP BY p.category\nHAVING SUM(f.revenue) > 3000000\nORDER BY revenue DESC;",

    'Subquery — cities above the average city revenue':
      "SELECT city, revenue\nFROM (\n  SELECT c.city, SUM(f.revenue) AS revenue\n  FROM fact_sales f\n  JOIN dim_city c ON c.city_key = f.city_key\n  GROUP BY c.city\n)\nWHERE revenue > (SELECT AVG(revenue) FROM (\n  SELECT SUM(f2.revenue) AS revenue\n  FROM fact_sales f2\n  JOIN dim_city c2 ON c2.city_key = f2.city_key\n  GROUP BY c2.city\n))\nORDER BY revenue DESC;",

    'Window function — rank products within each category':
      "SELECT p.category, p.product_name,\n       SUM(f.revenue) AS revenue,\n       RANK() OVER (PARTITION BY p.category ORDER BY SUM(f.revenue) DESC) AS rnk\nFROM fact_sales f\nJOIN dim_product p ON p.product_key = f.product_key\nGROUP BY p.category, p.product_name\nORDER BY p.category, rnk;",

    'ROLL-UP substitute — detail rows plus a grand total':
      "SELECT p.category, d.year, SUM(f.revenue) AS revenue\nFROM fact_sales f\nJOIN dim_product p ON p.product_key = f.product_key\nJOIN dim_date d    ON d.date_key    = f.date_key\nGROUP BY p.category, d.year\nUNION ALL\nSELECT 'ALL CATEGORIES', NULL, SUM(revenue) FROM fact_sales\nORDER BY 1, 2;",

    'Drill-down — revenue by quarter for one city':
      "SELECT c.city, d.year, d.quarter, SUM(f.revenue) AS revenue\nFROM fact_sales f\nJOIN dim_city c ON c.city_key = f.city_key\nJOIN dim_date d ON d.date_key = f.date_key\nWHERE c.city = 'Mumbai'\nGROUP BY c.city, d.year, d.quarter\nORDER BY d.year, d.quarter;",

    'Slice — one year, all products':
      "SELECT p.product_name, SUM(f.units) AS units, SUM(f.revenue) AS revenue\nFROM fact_sales f\nJOIN dim_product p ON p.product_key = f.product_key\nJOIN dim_date d    ON d.date_key    = f.date_key\nWHERE d.year = 2025\nGROUP BY p.product_name\nORDER BY revenue DESC;"
  };

  function out(html) {
    var el = document.getElementById('sql-out');
    if (el) el.innerHTML = html;
  }

  function renderResult(res) {
    if (!res.length) { out('<p class="sql-note">Query returned no rows.</p>'); return; }
    var r = res[0];
    var h = '<div class="tablewrap"><table><thead><tr>';
    r.columns.forEach(function (c) { h += '<th>' + c + '</th>'; });
    h += '</tr></thead><tbody>';
    r.values.forEach(function (row) {
      h += '<tr>';
      row.forEach(function (v) {
        h += '<td>' + (v === null ? '<em style="color:var(--ink-3)">NULL</em>' : String(v)) + '</td>';
      });
      h += '</tr>';
    });
    h += '</tbody></table></div>';
    h += '<p class="sql-note">' + r.values.length + ' row' + (r.values.length === 1 ? '' : 's') + ' returned.</p>';
    out(h);
  }

  function runQuery() {
    var ta = document.getElementById('sql-input');
    if (!db || !ta) return;
    var sql = ta.value.trim();
    if (!sql) { out('<p class="sql-note">Type a query first.</p>'); return; }
    try {
      var res = db.exec(sql);
      renderResult(res);
    } catch (e) {
      out('<pre class="sql-error">' + String(e.message || e) + '</pre>');
    }
  }

  function buildDb() {
    db = new SQL.Database();
    SCHEMA.forEach(function (s) { db.run(s); });
    var n = db.exec('SELECT COUNT(*) FROM fact_sales')[0].values[0][0];
    var status = document.getElementById('sql-status');
    if (status) status.textContent = 'Database ready — ' + n + ' fact rows loaded.';
  }

  function init() {
    var ta = document.getElementById('sql-input');
    if (!ta) return;
    var sel = document.getElementById('sql-samples');
    if (sel) {
      Object.keys(SAMPLES).forEach(function (k) {
        var o = document.createElement('option');
        o.value = k; o.textContent = k;
        sel.appendChild(o);
      });
      sel.addEventListener('change', function () {
        if (SAMPLES[sel.value]) { ta.value = SAMPLES[sel.value]; }
      });
    }
    ta.value = SAMPLES['Star join — revenue by category and region'];

    var run = document.getElementById('sql-run');
    if (run) run.addEventListener('click', runQuery);
    ta.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runQuery(); }
    });
    var reset = document.getElementById('sql-reset');
    if (reset) reset.addEventListener('click', function () { buildDb(); out('<p class="sql-note">Database reset to its original state.</p>'); });

    out('<p class="sql-note">Loading the SQLite engine…</p>');
    var s = document.createElement('script');
    s.src = CDN + 'sql-wasm.js';
    s.onload = function () {
      window.initSqlJs({ locateFile: function (f) { return CDN + f; } }).then(function (sql) {
        SQL = sql;
        buildDb();
        runQuery();
      }).catch(function (err) {
        out('<p class="sql-note">Could not load the SQLite engine (' + err + '). The playground needs a network connection on first load; the rest of the site works offline.</p>');
      });
    };
    s.onerror = function () {
      out('<p class="sql-note">Could not reach the SQLite engine at jsDelivr. The playground needs a network connection on first load. Every sample query is printed on this page so you can still read them.</p>');
    };
    document.head.appendChild(s);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
