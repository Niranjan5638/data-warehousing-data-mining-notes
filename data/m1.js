/* Module 1 — Data Warehousing and Business Analysis */
window.DWDM.topics = window.DWDM.topics || [];
window.DWDM.topics.push(

{
  id: 'u1-intro', unit: 1, num: '1.1',
  title: 'Introduction: Why Warehouses and Mining, and How They Differ from OLTP',
  subtopics: ['Limits of transactional databases', 'OLTP versus OLAP', 'Warehouse and mining in one picture'],
  summary: 'Traditional databases run the business; warehouses and mining analyse it. This topic establishes the problem the rest of the course solves.',
  body: `
<h2 id="why">Why this topic comes first</h2>
<p>Every later topic — schemas, ETL, OLAP, Apriori, decision trees — exists because an operational database cannot answer an analytical question. If you do not see that gap clearly, the design rules of a warehouse look arbitrary. They are not: each one is a direct answer to a limitation of transaction processing.</p>

<h2 id="problem">The fundamental problem</h2>
<p>A bank's core banking system is built to record transactions correctly and fast: debit ₹5,000 from account A, credit account B, commit, move on. It is <em>normalised</em> so that no fact is stored twice, it holds <em>current</em> state (an address change overwrites the old address), and it is tuned for many small concurrent writes.</p>
<p>Now the same bank asks: "Which customer segments churned most in the last three years, and did they call the helpline before leaving?" Answering that needs (a) three years of history, (b) data from core banking, the call centre and the CRM, (c) aggregation over millions of rows, and (d) consistency across sources. The operational database has none of these. Running the query on it either fails, takes hours, or locks the system that customers are using.</p>
<div class="keypoint"><span class="label">The one-line answer</span>A <b>data warehouse</b> is where integrated historical data is organised so that it can be analysed. <b>Data mining</b> is how useful patterns are discovered in that data. OLTP records what happened now; the warehouse preserves what happened over time; mining explains why it happened and what happens next.</div>

<h2 id="definitions">Definitions</h2>
<div class="def"><span class="label">OLTP — online transaction processing</span><p>A workload of short, frequent, concurrent read/write operations on current, highly normalised operational data, where accuracy of each transaction matters more than analytical richness.</p></div>
<div class="def"><span class="label">OLAP — online analytical processing</span><p>A workload of few, long, complex, read-only queries that aggregate historical data along multiple dimensions.</p></div>
<div class="def"><span class="label">Data warehouse</span><p>"A subject-oriented, integrated, time-variant and non-volatile collection of data in support of management's decision-making process" (W. H. Inmon). Topic 1.2 unpacks each of those four words.</p></div>
<div class="def"><span class="label">Data mining</span><p>The semi-automatic discovery of previously unknown, potentially useful patterns in large data sets — patterns too complex or too numerous to be found by hand-written queries.</p></div>

<h2 id="compare">OLTP versus OLAP, point by point</h2>
<div class="table-wrap"><table>
<thead><tr><th>Aspect</th><th>OLTP</th><th>OLAP</th></tr></thead>
<tbody>
<tr><td>Question answered</td><td>What happened just now?</td><td>What happened over time, and why?</td></tr>
<tr><td>Data</td><td>Current, detailed, volatile</td><td>Historical, aggregated, non-volatile</td></tr>
<tr><td>Operations</td><td>INSERT, UPDATE, DELETE</td><td>SELECT with GROUP BY and aggregation</td></tr>
<tr><td>Typical query</td><td>Fetch one customer's balance</td><td>Total sales by region by quarter for 5 years</td></tr>
<tr><td>Rows touched</td><td>One or a few</td><td>Millions, reduced to tens of output rows</td></tr>
<tr><td>Schema</td><td>Normalised to 3NF</td><td>Dimensional: star or snowflake</td></tr>
<tr><td>Users</td><td>Thousands of clerks, concurrent</td><td>Dozens of analysts, sequential heavy queries</td></tr>
<tr><td>Optimised for</td><td>Transaction throughput</td><td>Query throughput over large scans</td></tr>
<tr><td>Backup / recovery</td><td>Point-in-time, critical</td><td>Bulk reload acceptable</td></tr>
</tbody></table></div>
<p>The distinction is not about size alone. A warehouse is different in <em>shape</em> (dimensional), <em>content</em> (history, integrated) and <em>usage</em> (read-mostly aggregation). A 5 TB OLTP database is still OLTP.</p>

<h2 id="onepicture">Warehouse and mining in one picture</h2>
<figure>
<svg viewBox="0 0 760 210" role="img" aria-label="Three-stage flow: OLTP sources feed a data warehouse, which feeds data mining">
<defs><marker id="ar" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#5b6785"/></marker></defs>
<rect x="8" y="34" width="196" height="132" rx="12" fill="#eef2f9" stroke="#cfd7e8"/>
<text x="106" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#1b2540">Operational systems</text>
<text x="106" y="82" text-anchor="middle" font-size="11.5" fill="#5b6785">POS · CRM · ERP · call centre</text>
<text x="106" y="102" text-anchor="middle" font-size="11.5" fill="#5b6785">current state, normalised</text>
<text x="106" y="122" text-anchor="middle" font-size="11.5" fill="#5b6785">many small writes</text>
<text x="106" y="148" text-anchor="middle" font-size="11" fill="#3f4fd8">"What happened now?"</text>

<line x1="206" y1="100" x2="272" y2="100" stroke="#5b6785" stroke-width="2" marker-end="url(#ar)"/>
<text x="239" y="90" text-anchor="middle" font-size="10.5" fill="#5b6785">ETL</text>

<rect x="276" y="24" width="204" height="152" rx="12" fill="#f2fbf9" stroke="#bfe4dc"/>
<text x="378" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#0b3f39">Data warehouse</text>
<text x="378" y="72" text-anchor="middle" font-size="11.5" fill="#0a6d61">integrated · historical</text>
<text x="378" y="92" text-anchor="middle" font-size="11.5" fill="#0a6d61">cleaned · consistent</text>
<text x="378" y="112" text-anchor="middle" font-size="11.5" fill="#0a6d61">dimensional model</text>
<text x="378" y="132" text-anchor="middle" font-size="11.5" fill="#0a6d61">OLAP cubes, marts</text>
<text x="378" y="158" text-anchor="middle" font-size="11" fill="#0d8b7d">"What happened over time?"</text>

<line x1="482" y1="100" x2="548" y2="100" stroke="#5b6785" stroke-width="2" marker-end="url(#ar)"/>
<text x="515" y="90" text-anchor="middle" font-size="10.5" fill="#5b6785">models</text>

<rect x="552" y="34" width="200" height="132" rx="12" fill="#f4f6ff" stroke="#d5daf9"/>
<text x="652" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#1b2540">Data mining</text>
<text x="652" y="82" text-anchor="middle" font-size="11.5" fill="#3f4fd8">patterns · segments</text>
<text x="652" y="102" text-anchor="middle" font-size="11.5" fill="#3f4fd8">rules · predictions</text>
<text x="652" y="122" text-anchor="middle" font-size="11.5" fill="#3f4fd8">anomalies</text>
<text x="652" y="148" text-anchor="middle" font-size="11" fill="#3f4fd8">"What next, and why?"</text>
</svg>
<figcaption>Three different jobs, three different data stores. Mining without a warehouse usually means mining dirty, unintegrated data.</figcaption>
</figure>

<h2 id="scenario">A worked business scenario</h2>
<p>An online store records the transaction <code>C1025 bought Laptop (₹55,000) + Wireless Mouse, payment successful, stock 24 → 23</code>. That row belongs in OLTP: it must be exact and immediate.</p>
<ul>
<li><b>Warehouse view:</b> the same event is stored as a fact row (sale of 1 unit, ₹55,000) linked to dimension rows for the customer, product, date, channel and region. Five years of such rows, across sales, CRM and payments, let the analyst see that laptop sales peak in the festive quarter in the south region.</li>
<li><b>Mining view:</b> across millions of baskets, the rule {laptop} → {wireless mouse} holds with 38% confidence and lift 2.4, and customers who bought a gaming laptop have a 3× higher probability of buying a bag next month.</li>
</ul>
<div class="industry"><span class="label">Industry: banking</span>Core banking (OLTP) answers "what is the balance now". The warehouse answers "which branches' loan portfolios deteriorated last year". Mining on the warehouse answers "which transactions look like the pattern behind last quarter's fraud ring" — and a fraud score must be produced in milliseconds, so it is deployed back into the transaction path as a model, not run as an ad hoc query.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>"A warehouse is just a big copy of the database."</b> A copy without integration, history and a dimensional model is a replica, not a warehouse.</li>
<li><b>"OLAP is a database product."</b> OLAP is an analytical workload; MOLAP, ROLAP and HOLAP are ways to implement it.</li>
<li><b>"Mining finds the answer automatically."</b> Mining finds patterns; deciding whether a pattern is useful and causal is human work.</li>
<li><b>Reporting on the OLTP system "just this once".</b> That is how production outages and contradictory numbers begin.</li>
</ul>

<h2 id="summary">Summary</h2>
<ul>
<li>OLTP optimises single-transaction accuracy and throughput; OLAP optimises aggregation over history.</li>
<li>A warehouse supplies integrated, historical, non-volatile data in a dimensional shape.</li>
<li>Mining consumes that data to produce patterns and models.</li>
<li>Every subsequent topic in this course elaborates one of those three sentences.</li>
</ul>`,
  examples: [
    {
      title: 'Choosing the right data store for four business questions',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>A university collects data from a student portal, examination system, attendance system and library. For each requirement, say which store and which technique you would use and why.</p><ol><li>A student registers for a course.</li><li>Management wants to compare five-year academic performance across departments.</li><li>The dean wants to know which combination of attendance and library use predicts poor results.</li><li>Examination section prints one student\'s marksheet.</li></ol>',
      solution: '<ol class="steps"><li><b>Course registration → OLTP relational database.</b> It is a single-row insert with a uniqueness constraint on (student, course, semester). Needs immediate consistency, not analysis.</li><li><b>Five-year comparison → data warehouse plus OLAP.</b> Requires history that the portal overwrites each semester, integration across four systems, and aggregation by department and year. A star schema with fact <code>results</code> and dimensions student, course, department, time supports roll-up by year.</li><li><b>Attendance + library as predictors → data mining (classification) on the warehouse.</b> This is a supervised question: label students by outcome (pass/fail or grade band), build a model on attendance and borrowing features, and report precision and recall, not just accuracy, because failures are the minority class.</li><li><b>One marksheet → OLTP query.</b> Single record retrieval; a warehouse would be stale by a day and is the wrong tool.</li></ol><p><b>Interpretation.</b> The same data supports four different workloads; choosing the store first and the technique second is the habit this course builds.</p>'
    }
  ],
  mcq: [
    { q: 'Which property is <b>not</b> a characteristic of OLTP workloads?', options: ['Short, frequent transactions', 'Highly normalised schema', 'Queries that aggregate millions of historical rows', 'Many concurrent users'], a: 2, exp: 'Large-scale aggregation over history is an OLAP characteristic. OLTP touches few rows per transaction.', level: 'basic' },
    { q: 'A retail chain keeps five years of sales in a warehouse. Its <b>primary</b> purpose is to:', options: ['Replace the POS database', 'Support analysis and decision making over integrated history', 'Reduce storage cost by compressing transactions', 'Enforce referential integrity on sales'], a: 1, exp: 'A warehouse exists to support decision making on integrated, historical data. Integrity enforcement belongs to the operational system.', level: 'basic' },
    { q: 'The statement "data mining discovers causal relationships" is:', options: ['Correct, because association rules prove causation', 'Incorrect: mining finds patterns and associations; causation needs domain reasoning or experiments', 'Correct only for decision trees', 'Correct only when lift exceeds 1'], a: 1, exp: 'Lift above 1 shows dependence, not causation. Establishing causation needs domain knowledge, controls or experiments.', level: 'intermediate' },
    { q: 'Which pair of workloads is correctly matched?', options: ['OLTP — complex multidimensional aggregation; OLAP — single-row updates', 'OLTP — read-mostly history; OLAP — write-heavy transactions', 'OLTP — write-heavy short transactions; OLAP — read-heavy aggregation over history', 'Both are read-heavy and differ only in data volume'], a: 2, exp: 'OLTP is write-heavy and short; OLAP is read-heavy, aggregating history. Volume alone does not distinguish them.', level: 'basic' }
  ],
  short: [
    { q: 'State four ways in which a data warehouse differs from an operational database.', a: '<p>(1) <b>Content:</b> the warehouse is integrated from many sources; the operational database is application-specific. (2) <b>Time:</b> the warehouse is time-variant and keeps history; the operational database keeps current state. (3) <b>Stability:</b> the warehouse is non-volatile, refreshed in bulk; the operational database is updated continuously. (4) <b>Design:</b> the warehouse is dimensional and denormalised for query speed; the operational database is normalised for update integrity. A fifth difference worth adding is <b>purpose</b>: decision support versus transaction processing.</p>' },
    { q: 'Why can an analytical query on a production OLTP database be harmful?', a: '<p>It scans millions of rows, holds shared locks or long read snapshots, consumes buffer cache and I/O bandwidth, and competes with the short transactions the business depends on — so customer-facing latency rises and, under lock-based isolation, transactions may block. It is also unreliable analytically: the schema is normalised (many joins), history may be overwritten, and the same entity may be coded differently in different modules, so two analysts can get two different numbers for "revenue".</p>' }
  ],
  long: [
    { q: 'Explain, with a diagram and a running example, how OLTP, a data warehouse and data mining complement each other in an organisation. Your answer should state what each layer stores, how data moves between layers, and one decision each layer supports.', a: '<p><b>Definition and framing.</b> OLTP systems run day-to-day operations; a data warehouse stores integrated history for analysis; data mining extracts patterns from that history. They form a pipeline, not alternatives.</p><p><b>Layer 1 — OLTP.</b> Normalised, current-state, write-optimised. Example: a telecom billing system records each call, recharge and complaint as it happens. Decision supported: whether to approve a recharge right now.</p><p><b>Layer 2 — warehouse.</b> Extract–transform–load copies data from billing, CRM, network logs and payments into a dimensional model: a fact table of usage and revenue events, dimensions for customer, plan, cell tower, date. Data is cleaned, conformed (one customer key across sources) and historised, so a customer\'s plan change last year is still visible. Decision supported: which plans are losing high-value customers in the north circle, by month.</p><p><b>Layer 3 — mining.</b> On the warehouse, classification predicts churn probability per customer; clustering segments usage profiles; association rules find which service bundles are bought together. Decision supported: which 5,000 customers to call this week with a retention offer, and with which bundle.</p><p><b>Movement and feedback.</b> Data flows left to right through scheduled ETL; model scores flow back into the operational system as a real-time feature, which is why the loop is closed rather than one-way.</p><p><b>Why the separation is necessary.</b> The billing system cannot hold five years of history at query speed, cannot join across sources reliably, and must not be slowed by analysts. Conversely, a warehouse cannot approve a recharge. Each layer is optimised for a different question.</p><p><b>Diagram to draw.</b> Three boxes labelled OLTP → (ETL) → Warehouse (star schema, OLAP) → (models) → Mining, with the feedback arrow from mining back to OLTP, and one example question under each box.</p><p><b>Limitation.</b> Latency: nightly ETL means the warehouse is one day behind, which is why streaming ingestion and lakehouse architectures are used when decisions must be near-real-time.</p>' }
  ]
},

{
  id: 'u1-characteristics', unit: 1, num: '1.2',
  title: 'The Data Warehouse: Definition and Four Characteristics',
  subtopics: ['Subject-oriented', 'Integrated', 'Time-variant', 'Non-volatile', 'Warehouse versus data mart'],
  summary: 'Inmon\'s four characteristics are the acceptance test for any warehouse design. Each one has a concrete design consequence.',
  body: `
<h2 id="definition">The standard definition</h2>
<div class="def"><span class="label">Definition (Inmon)</span><p>A data warehouse is a <b>subject-oriented</b>, <b>integrated</b>, <b>time-variant</b> and <b>non-volatile</b> collection of data in support of management's decision-making process.</p></div>
<p>Learn this sentence and be ready to expand each adjective with an example — that expansion is the standard 8-mark answer.</p>

<h2 id="subject">1. Subject-oriented</h2>
<p>The warehouse is organised around the subjects the business analyses — customer, product, sale, claim — not around the applications that generate the data. An insurance company's operational world is organised by function (policy administration, claims processing, billing). Its warehouse is organised by <em>customer</em> and <em>claim</em>, so a single customer view can be assembled from all three systems.</p>
<p><b>Design consequence:</b> the dimensional model is built from business processes, and one subject area (a data mart) can be delivered at a time.</p>

<h2 id="integrated">2. Integrated</h2>
<p>Data from heterogeneous sources is made consistent in coding, naming, units and semantics before it is stored. This is the hardest of the four and the one that most often fails in practice.</p>
<div class="table-wrap"><table>
<thead><tr><th>Source</th><th>Gender coding</th><th>Date format</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Core banking</td><td>M / F</td><td>DD-MM-YYYY</td><td>₹, paise</td></tr>
<tr><td>CRM</td><td>1 / 0</td><td>YYYY-MM-DD</td><td>₹, rupees</td></tr>
<tr><td>Legacy branch system</td><td>Male / Female / blank</td><td>MM/DD/YY</td><td>thousands of ₹</td></tr>
</tbody></table></div>
<p>The warehouse must map all three to one convention (say <code>M/F/U</code>, ISO dates, amounts in paise) and record the mapping rule in metadata. Without this, "number of female customers" is not one number but three.</p>
<p><b>Design consequence:</b> ETL includes conforming logic and a mapping document; integration is a design activity, not a copy step.</p>

<h2 id="time">3. Time-variant</h2>
<p>Every record carries a time context, and the warehouse keeps history rather than overwriting it. A customer who moved from Delhi to Pune in March should appear in Delhi for January–February sales and in Pune from March. Operational systems typically keep only the current address.</p>
<ul>
<li>Primary keys in the warehouse usually include a date or a version, and dimension rows are versioned (slowly changing dimensions).</li>
<li>Data is stored as snapshots or as transaction history at a defined grain — daily, monthly, or per event.</li>
<li>Typical horizon: 5–10 years, versus days or months in OLTP.</li>
</ul>
<p><b>Design consequence:</b> decide the time grain early, and choose an SCD strategy for every dimension that can change.</p>

<h2 id="nonvolatile">4. Non-volatile</h2>
<p>Data is loaded and refreshed in bulk; users do not update or delete it. There is no on-line update transaction inside the warehouse. A correction is made by loading a new version or re-running a partition, and the old value remains visible historically if the design requires it.</p>
<p>This is why warehouse queries can be long and can be cached or pre-aggregated safely: nothing changes underneath them during the day.</p>
<p><b>Design consequence:</b> the load window and refresh policy are architectural decisions; the warehouse needs no row-level locking design for users.</p>

<h2 id="alsoknown">Other properties often quoted</h2>
<ul>
<li><b>Summarised and granular.</b> The warehouse keeps detail at a defined grain plus aggregates above it. Detail is what makes drill-down possible.</li>
<li><b>Metadata-rich.</b> Definitions, lineage and refresh history are part of the warehouse (topic 1.7).</li>
<li><b>Oriented to the enterprise, not a department.</b> That is the difference from a data mart.</li>
</ul>

<h2 id="mart">Warehouse versus data mart</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Data warehouse</th><th>Data mart</th></tr></thead>
<tbody>
<tr><td>Scope</td><td>Enterprise-wide, multiple subjects</td><td>One subject or department</td></tr>
<tr><td>Size</td><td>Large (terabytes and up)</td><td>Smaller (gigabytes to low terabytes)</td></tr>
<tr><td>Integration</td><td>Conformed across the enterprise</td><td>Conformed within its own scope, ideally using shared dimensions</td></tr>
<tr><td>Build order</td><td>Top-down (Inmon) or as a union of marts (Kimball)</td><td>Delivered first in a bottom-up programme</td></tr>
<tr><td>Users</td><td>Analysts across functions</td><td>One business unit</td></tr>
</tbody></table></div>

<h2 id="approach">Inmon versus Kimball, in one paragraph each</h2>
<p><b>Inmon (top-down, "corporate information factory"):</b> build a normalised enterprise warehouse first, then derive department marts from it. Consistent integration, slower first delivery.</p>
<p><b>Kimball (bottom-up, dimensional):</b> build one business-process data mart at a time using star schemas and conformed dimensions, and let the warehouse emerge as the union of marts. Fast first value, requires discipline on conformed dimensions to avoid inconsistent numbers later.</p>
<p>Both agree on the four characteristics; they disagree on the order of construction.</p>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Confusing "non-volatile" with "read-only".</b> It is about load-and-refresh semantics, not file permissions.</li>
<li><b>Claiming a warehouse is "just denormalised".</b> Denormalisation is one mechanism; subject orientation, integration and history are the defining properties.</li>
<li><b>Skipping integration.</b> A union of source extracts with source-specific codes fails the second characteristic and produces the "two versions of the truth" problem.</li>
<li><b>Treating a mart as a warehouse.</b> A single-department store with department-specific codes is a mart.</li>
</ul>

<h2 id="summary">Summary</h2>
<ul>
<li>Subject-oriented: organised by what is analysed, not by application.</li>
<li>Integrated: one coding convention, one set of definitions, one truth.</li>
<li>Time-variant: history is kept and every fact has a time context.</li>
<li>Non-volatile: bulk load, no user updates, stable for long queries.</li>
</ul>`,
  examples: [
    {
      title: 'Testing a design against the four characteristics',
      type: 'conceptual', difficulty: 'intermediate',
      problem: '<p>A hospital proposes a "warehouse" that is a nightly full copy of the admissions database, with the same table structure, no history of bed transfers, and codes as entered by each department. Evaluate it against the four characteristics and list the minimum changes needed.</p>',
      solution: '<ol class="steps"><li><b>Subject-oriented — fails partly.</b> Copying the admissions schema preserves application structure, not subject orientation. Restructure around patient, encounter and diagnosis.</li><li><b>Integrated — fails.</b> Department-specific codes mean "cardiac" and "cardio" remain separate values. Add a conforming map and a shared dimension.</li><li><b>Time-variant — fails.</b> No history of bed transfers and a full overwrite each night destroy the timeline. Add a dated snapshot or an event-level fact table.</li><li><b>Non-volatile — passes.</b> A nightly bulk copy is load-and-refresh; users are not updating it.</li><li><b>Minimum changes:</b> (a) define grain as one row per patient-encounter-day; (b) build conformed dimensions for patient, ward, diagnosis and time; (c) add SCD type 2 on ward and diagnosis; (d) store a mapping table for department codes and document it in metadata; (e) keep detail, then add monthly aggregates.</li></ol><p><b>Interpretation.</b> Only one of four properties held. The fix is design work, not more storage.</p>'
    }
  ],
  mcq: [
    { q: '"Time-variant" in a warehouse definition means that:', options: ['Data is updated every hour', 'Data carries a time context and history is retained', 'Only time-series data may be stored', 'Queries must include a date filter'], a: 1, exp: 'Time-variance means every record has a time dimension and historical values are kept rather than overwritten.', level: 'basic' },
    { q: 'Which activity best illustrates the "integrated" characteristic?', options: ['Loading nightly extracts unchanged', 'Mapping M/F, 1/0 and Male/Female to a single code', 'Adding an index to the fact table', 'Partitioning the fact table by month'], a: 1, exp: 'Integration is the resolution of inconsistent coding and semantics across sources.', level: 'basic' },
    { q: '"Non-volatile" implies:', options: ['The warehouse is backed up daily', 'Users cannot update or delete warehouse data; it is refreshed in bulk', 'The warehouse never changes', 'The warehouse is stored on read-only media'], a: 1, exp: 'Non-volatility is about load-and-refresh semantics. Data does change, but through controlled bulk loads, not user transactions.', level: 'intermediate' },
    { q: 'In a bottom-up (Kimball) programme, the enterprise warehouse is:', options: ['Built first as a normalised model', 'The union of business-process marts built on conformed dimensions', 'Never built', 'A synonym for the staging area'], a: 1, exp: 'Kimball builds one business-process star at a time and relies on conformed dimensions to keep the marts consistent.', level: 'intermediate' }
  ],
  short: [
    { q: 'Distinguish a data warehouse from a data mart.', a: '<p>A warehouse is enterprise-wide, integrates several subject areas, and is usually much larger; a mart is scoped to one department or subject. In a top-down programme marts are derived from the warehouse; in a bottom-up programme they are built first and the warehouse emerges from them. Both should use conformed dimensions if they are to be compared meaningfully.</p>' },
    { q: 'Why is integration the hardest characteristic to achieve?', a: '<p>Because sources disagree on codes, units, key structures and meaning, and those disagreements are usually undocumented. Resolving them requires business agreement on definitions (what counts as an "active customer"), a mapping specification, and ongoing governance as sources change. It is organisational work as much as technical work, and it is where most warehouse projects lose credibility.</p>' }
  ],
  long: [
    { q: 'Explain the four characteristics of a data warehouse, giving a concrete example and one design consequence for each. Then state how a data mart differs.', a: '<p><b>Introduction.</b> Inmon defines a data warehouse as a subject-oriented, integrated, time-variant and non-volatile collection of data in support of management decision making. Each word constrains the design.</p><p><b>Subject-oriented.</b> Organised by the entities analysed — customer, product, claim — rather than by application. Example: an insurer\'s warehouse holds customer and claim, assembled from policy, claims and billing systems. Consequence: model by business process and deliver subject by subject.</p><p><b>Integrated.</b> One consistent coding, naming and unit convention across sources. Example: gender coded M/F, 1/0 and Male/Female becomes one code with a documented map. Consequence: conforming logic in ETL and a metadata record of every mapping.</p><p><b>Time-variant.</b> Every record has a time context and history is retained. Example: a customer\'s March relocation changes the region attributed to later sales but not to earlier ones. Consequence: choose the time grain early and define slowly changing dimension strategy.</p><p><b>Non-volatile.</b> Bulk load and refresh; no user updates. Example: the daily sales partition is replaced wholesale; analysts query it while nothing changes underneath. Consequence: design the load window and refresh policy, and pre-aggregate freely.</p><p><b>Data mart.</b> A subset for one department, smaller, conformed within its own scope; in a top-down programme it is derived from the warehouse, in a bottom-up one it is built first. The distinction is scope and governance, not technology.</p><p><b>Conclusion.</b> The four characteristics are an acceptance checklist: if a proposed design fails any one, it is a reporting database or a replica, not a warehouse.</p>' }
  ]
},

{
  id: 'u1-architecture', unit: 1, num: '1.3',
  title: 'Components and Architecture of a Data Warehouse',
  subtopics: ['Three-tier architecture', 'Source, staging and presentation layers', 'Metadata repository', 'OLAP server and front-end tools'],
  summary: 'The reference architecture: source systems, ETL and staging, the warehouse server with marts, and the analysis layer — with metadata spanning all of them.',
  body: `
<h2 id="layers">The three-tier reference architecture</h2>
<p>Almost every warehouse diagram in the textbook literature is a variant of one structure: a <b>bottom tier</b> of source systems and data acquisition, a <b>middle tier</b> of the warehouse server and OLAP services, and a <b>top tier</b> of query, reporting, analysis and mining tools. Metadata cuts across all three.</p>

<figure>
<svg viewBox="0 0 820 430" role="img" aria-label="Three-tier data warehouse architecture with source systems, ETL, warehouse, marts and front-end tools, and metadata spanning all tiers">
<defs><marker id="a2" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#5b6785"/></marker></defs>
<rect x="10" y="10" width="800" height="112" rx="12" fill="#eef2f9" stroke="#cfd7e8"/>
<text x="26" y="32" font-size="11" font-weight="700" fill="#5b6785">BOTTOM TIER — DATA ACQUISITION</text>
<rect x="26" y="44" width="150" height="62" rx="8" fill="#fff" stroke="#c7d0e3"/>
<text x="101" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Source systems</text>
<text x="101" y="86" text-anchor="middle" font-size="10.5" fill="#5b6785">ERP · CRM · POS · files</text>
<rect x="196" y="44" width="150" height="62" rx="8" fill="#fff" stroke="#c7d0e3"/>
<text x="271" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Extract</text>
<text x="271" y="86" text-anchor="middle" font-size="10.5" fill="#5b6785">full · incremental · CDC</text>
<rect x="366" y="44" width="160" height="62" rx="8" fill="#fff" stroke="#c7d0e3"/>
<text x="446" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Staging area</text>
<text x="446" y="86" text-anchor="middle" font-size="10.5" fill="#5b6785">clean · conform · dedupe</text>
<rect x="546" y="44" width="140" height="62" rx="8" fill="#fff" stroke="#c7d0e3"/>
<text x="616" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Transform</text>
<text x="616" y="86" text-anchor="middle" font-size="10.5" fill="#5b6785">derive · aggregate</text>
<rect x="706" y="44" width="90" height="62" rx="8" fill="#fff" stroke="#c7d0e3"/>
<text x="751" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Load</text>
<text x="751" y="86" text-anchor="middle" font-size="10.5" fill="#5b6785">bulk / upsert</text>
<line x1="176" y1="75" x2="194" y2="75" stroke="#5b6785" stroke-width="1.8" marker-end="url(#a2)"/>
<line x1="346" y1="75" x2="364" y2="75" stroke="#5b6785" stroke-width="1.8" marker-end="url(#a2)"/>
<line x1="526" y1="75" x2="544" y2="75" stroke="#5b6785" stroke-width="1.8" marker-end="url(#a2)"/>
<line x1="686" y1="75" x2="704" y2="75" stroke="#5b6785" stroke-width="1.8" marker-end="url(#a2)"/>

<rect x="10" y="136" width="800" height="130" rx="12" fill="#f2fbf9" stroke="#bfe4dc"/>
<text x="26" y="158" font-size="11" font-weight="700" fill="#0a6d61">MIDDLE TIER — WAREHOUSE SERVER</text>
<rect x="26" y="170" width="210" height="80" rx="8" fill="#fff" stroke="#a9d8cd"/>
<text x="131" y="194" text-anchor="middle" font-size="12" font-weight="600" fill="#0b3f39">Enterprise warehouse</text>
<text x="131" y="212" text-anchor="middle" font-size="10.5" fill="#0a6d61">detail + aggregates</text>
<text x="131" y="230" text-anchor="middle" font-size="10.5" fill="#0a6d61">star / snowflake</text>
<rect x="256" y="170" width="180" height="80" rx="8" fill="#fff" stroke="#a9d8cd"/>
<text x="346" y="194" text-anchor="middle" font-size="12" font-weight="600" fill="#0b3f39">OLAP server</text>
<text x="346" y="212" text-anchor="middle" font-size="10.5" fill="#0a6d61">MOLAP / ROLAP</text>
<text x="346" y="230" text-anchor="middle" font-size="10.5" fill="#0a6d61">cubes, materialised views</text>
<rect x="456" y="170" width="160" height="80" rx="8" fill="#fff" stroke="#a9d8cd"/>
<text x="536" y="194" text-anchor="middle" font-size="12" font-weight="600" fill="#0b3f39">Data marts</text>
<text x="536" y="212" text-anchor="middle" font-size="10.5" fill="#0a6d61">sales · finance · HR</text>
<text x="536" y="230" text-anchor="middle" font-size="10.5" fill="#0a6d61">department scope</text>
<rect x="636" y="170" width="160" height="80" rx="8" fill="#fff" stroke="#a9d8cd"/>
<text x="716" y="194" text-anchor="middle" font-size="12" font-weight="600" fill="#0b3f39">Metadata repository</text>
<text x="716" y="212" text-anchor="middle" font-size="10.5" fill="#0a6d61">definitions · lineage</text>
<text x="716" y="230" text-anchor="middle" font-size="10.5" fill="#0a6d61">refresh · access rules</text>
<line x1="236" y1="210" x2="254" y2="210" stroke="#0d8b7d" stroke-width="1.8" marker-end="url(#a2)"/>
<line x1="436" y1="210" x2="454" y2="210" stroke="#0d8b7d" stroke-width="1.8" marker-end="url(#a2)"/>

<rect x="10" y="278" width="800" height="142" rx="12" fill="#f4f6ff" stroke="#d5daf9"/>
<text x="26" y="300" font-size="11" font-weight="700" fill="#3f4fd8">TOP TIER — ANALYSIS AND PRESENTATION</text>
<rect x="26" y="312" width="150" height="70" rx="8" fill="#fff" stroke="#c3cbf0"/>
<text x="101" y="338" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Query &amp; reporting</text>
<text x="101" y="356" text-anchor="middle" font-size="10.5" fill="#5b6785">SQL, dashboards</text>
<rect x="196" y="312" width="150" height="70" rx="8" fill="#fff" stroke="#c3cbf0"/>
<text x="271" y="338" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">OLAP analysis</text>
<text x="271" y="356" text-anchor="middle" font-size="10.5" fill="#5b6785">slice, dice, drill</text>
<rect x="366" y="312" width="150" height="70" rx="8" fill="#fff" stroke="#c3cbf0"/>
<text x="441" y="338" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Data mining</text>
<text x="441" y="356" text-anchor="middle" font-size="10.5" fill="#5b6785">classify, cluster, rules</text>
<rect x="536" y="312" width="150" height="70" rx="8" fill="#fff" stroke="#c3cbf0"/>
<text x="611" y="338" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Applications</text>
<text x="611" y="356" text-anchor="middle" font-size="10.5" fill="#5b6785">scorecards, alerts</text>
<rect x="706" y="312" width="90" height="70" rx="8" fill="#fff" stroke="#c3cbf0"/>
<text x="751" y="338" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Users</text>
<text x="751" y="356" text-anchor="middle" font-size="10.5" fill="#5b6785">analysts</text>
<line x1="131" y1="266" x2="131" y2="310" stroke="#3f4fd8" stroke-width="1.8" marker-end="url(#a2)"/>
</svg>
<figcaption>Figure 1.1 — Reference three-tier architecture. Metadata is drawn inside the middle tier for space, but conceptually it spans every tier and every tool.</figcaption>
</figure>

<h2 id="components">Component by component</h2>
<h3>Source systems</h3>
<p>Operational databases, flat files, spreadsheets, web logs, streaming event buses, third-party data. They are <em>not</em> modified to suit the warehouse; the warehouse adapts to them.</p>
<h3>Extraction and staging</h3>
<p>Data is pulled out (full or incremental), landed in a <b>staging area</b> — a scratch schema with the same shape as the sources — and then cleaned, conformed and de-duplicated. Staging is not a warehouse: it holds raw and intermediate data, can be truncated after each load, and its retention is a debugging convenience.</p>
<h3>Warehouse server</h3>
<p>The relational engine holding detail and aggregate tables in a dimensional model. It provides query processing, indexing, partitioning, materialised views and workload management. In modern deployments this may be a cloud columnar warehouse (BigQuery, Snowflake, Redshift, Synapse) rather than an on-premises RDBMS.</p>
<h3>OLAP server</h3>
<p>Presents multidimensional views: MOLAP pre-computes cubes, ROLAP translates MDX/SQL against the relational model, HOLAP mixes both. See topic 1.9.</p>
<h3>Data marts</h3>
<p>Department-scoped projections of the warehouse. Dependent marts are derived from the warehouse; independent marts are built directly from sources (risking inconsistency).</p>
<h3>Metadata repository</h3>
<p>Definitions, source-to-target mappings, transformation rules, lineage, refresh schedules, ownership and access policies. Without it the warehouse is unusable by anyone who did not build it. Topic 1.7 covers this in depth.</p>
<h3>Front-end tools</h3>
<p>Query and reporting tools, spreadsheets, BI dashboards, OLAP clients, statistical and mining packages, and applications that embed analytics (credit scoring, campaign targeting).</p>

<h2 id="variants">Two-tier, three-tier and four-tier variants</h2>
<ul>
<li><b>Two-tier:</b> sources → warehouse server → client tools. Fine for a small mart, weak for scalability and security.</li>
<li><b>Three-tier (reference):</b> adds an explicit middle tier between raw data and clients; this is the standard answer.</li>
<li><b>Four-tier / lakehouse:</b> sources → data lake (raw, cheap storage) → warehouse or lakehouse tables → semantic/BI layer. Used when semi-structured or very large data must be retained cheaply.</li>
</ul>

<h2 id="quality">Non-functional requirements that drive architecture</h2>
<div class="table-wrap"><table>
<thead><tr><th>Requirement</th><th>Architectural response</th></tr></thead>
<tbody>
<tr><td>Load must not disturb queries</td><td>Separate load window, partition swap, or elastic compute in the cloud</td></tr>
<tr><td>Sub-second dashboards</td><td>Aggregate tables, materialised views, MOLAP cubes, BI extracts</td></tr>
<tr><td>Regulatory audit of numbers</td><td>Immutable history, lineage metadata, versioned dimensions</td></tr>
<tr><td>Data privacy (PII)</td><td>Column-level masking, row-level security, separate PII vault, tokenisation at ETL</td></tr>
<tr><td>Growth to petabytes</td><td>Partitioning, columnar storage, columnar compression, distribution keys</td></tr>
</tbody></table></div>

<div class="industry"><span class="label">Industry note</span>Cloud warehouses decouple storage from compute, so the classic "load window" constraint disappears; the architecture question becomes cost governance — how much compute each workload may consume — rather than scheduling. The logical three tiers remain the same.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Letting users query the staging area.</b> Staging has no guarantees of cleanliness, history or stability.</li>
<li><b>Omitting metadata from the diagram.</b> It is a component, not documentation.</li>
<li><b>Treating ETL as a black box outside the architecture.</b> It is usually 60–70% of the build effort.</li>
<li><b>Designing marts independently.</b> Independent marts with their own dimension keys cannot be joined later.</li>
</ul>`,
  examples: [
    {
      title: 'Sizing a staging area and choosing an extraction strategy',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>A warehouse loads four source tables nightly. Sizes: <code>orders</code> 40 GB, <code>order_items</code> 120 GB, <code>customers</code> 6 GB, <code>products</code> 1 GB. (a) What staging capacity is needed if staging keeps two full copies for restart safety and 30% overhead for indexes and temporary sorts? (b) Only 2% of <code>orders</code> and 0.5% of <code>customers</code> change daily. Compare full vs incremental extraction volume per night.</p>',
      solution: '<ol class="steps"><li><b>Total source size.</b> 40 + 120 + 6 + 1 = 167 GB.</li><li><b>Two copies.</b> 167 × 2 = 334 GB.</li><li><b>Add 30% overhead.</b> 334 × 1.30 = 434.2 GB. Provision at least 500 GB to leave headroom for a reload.</li><li><b>Full extraction per night.</b> 167 GB moved every night, roughly 5 TB per month.</li><li><b>Incremental extraction per night.</b> 2% of 40 GB = 0.8 GB from orders; 0.5% of 6 GB = 0.03 GB from customers; assume order_items changes with its parent, 2% of 120 GB = 2.4 GB; products 1% of 1 GB = 0.01 GB. Total ≈ 3.24 GB.</li><li><b>Comparison.</b> 3.24 GB vs 167 GB — about 51× less data movement.</li><li><b>Verification.</b> 0.8 + 2.4 + 0.03 + 0.01 = 3.24 GB ✓.</li></ol><div class="ans"><b>Answer.</b> Staging ≈ 434 GB (provision 500 GB); incremental extraction moves about 3.2 GB per night instead of 167 GB.</div><p><b>Interpretation.</b> Incremental extraction needs a reliable change indicator — a timestamp column, a log-based CDC stream, or a hash comparison. If the source cannot provide one, full extraction with a merge is the safe fallback.</p>'
    },
    {
      title: 'Why the middle tier exists',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>Why not let BI tools query the source systems directly and skip the warehouse and OLAP tiers altogether?</p>',
      solution: '<p>Four reasons. <b>(1) Performance isolation:</b> analytical scans on production systems slow down transactions. <b>(2) Integration:</b> a BI tool cannot reconcile three different customer codes; the warehouse can. <b>(3) History:</b> sources overwrite; a warehouse retains. <b>(4) Consistency of definitions:</b> if every report writes its own SQL against sources, "revenue" acquires several definitions. The middle tier is where integration, history and semantics are enforced once, so that every front-end tool inherits them.</p>'
    }
  ],
  mcq: [
    { q: 'The staging area in a warehouse architecture is best described as:', options: ['The final presentation layer', 'A transient store for extracted and intermediate data', 'The metadata repository', 'A synonym for a data mart'], a: 1, exp: 'Staging holds raw and intermediate data during transformation; it is not designed for end-user querying.', level: 'basic' },
    { q: 'Which tier contains the OLAP server?', options: ['Bottom (data acquisition)', 'Middle (warehouse server)', 'Top (presentation)', 'Outside the architecture'], a: 1, exp: 'The OLAP server sits in the middle tier alongside the warehouse and marts.', level: 'basic' },
    { q: 'Metadata in the reference architecture is:', options: ['Stored only in the top tier', 'A component that spans all tiers', 'Optional documentation', 'Only produced by the source systems'], a: 1, exp: 'Definitions, lineage and refresh information are needed at every tier, so metadata is drawn across the architecture.', level: 'intermediate' },
    { q: 'A "dependent" data mart is one that:', options: ['Cannot be queried by BI tools', 'Is derived from the enterprise warehouse', 'Is built directly from source systems', 'Has no dimension tables'], a: 1, exp: 'Dependent marts are sourced from the warehouse; independent marts are built straight from operational sources and risk inconsistency.', level: 'intermediate' }
  ],
  short: [
    { q: 'List the four main components of the middle tier and state the role of each.', a: '<p>(1) <b>Warehouse server</b> — stores detail and aggregate data in a dimensional model and executes queries. (2) <b>OLAP server</b> — exposes multidimensional views through cubes (MOLAP) or relational aggregation (ROLAP). (3) <b>Data marts</b> — department-scoped subsets for focused reporting. (4) <b>Metadata repository</b> — definitions, lineage, transformation rules and refresh policy that make the other three usable and auditable.</p>' },
    { q: 'Why is the staging area usually excluded from user access?', a: '<p>Staging contains raw extracts and intermediate results with no cleanliness, history or stability guarantees; its contents can be truncated or reloaded at any time. Allowing queries against it would produce numbers that differ from the warehouse and could break during a load. It is retained only long enough to debug and restart a pipeline.</p>' }
  ],
  long: [
    { q: 'Draw and explain the three-tier architecture of a data warehouse, describing the function of every component and the flow of data between tiers.', a: '<p><b>Bottom tier — data acquisition.</b> Source systems (ERP, CRM, POS, flat files, streams) are extracted by full or incremental methods, landed in a staging area, and transformed: cleaned, conformed to common codes, de-duplicated, derived and aggregated. This tier is where integration is achieved.</p><p><b>Middle tier — warehouse server.</b> The transformed data is loaded into an enterprise warehouse holding detail and aggregates in a star or snowflake model, together with dependent data marts, an OLAP server for multidimensional access, and the metadata repository that records definitions, lineage and refresh policy.</p><p><b>Top tier — presentation.</b> Query and reporting tools, OLAP clients, statistical and mining packages, dashboards and embedded applications consume the middle tier. Users never see staging or raw source structures.</p><p><b>Data flow.</b> Sources → extract → staging → transform → load → warehouse → (aggregate) → marts and cubes → query/report/mine. Metadata is written at each step, so any number in a report can be traced back to a source column and a transformation rule.</p><p><b>Why three tiers.</b> Separation of concerns: acquisition can fail and restart without touching the presentation layer; heavy loads are isolated from queries; security boundaries are clear; and front-end tools can be replaced without rebuilding the warehouse.</p><p><b>Variants.</b> Two-tier omits the explicit middle tier and suits small marts; four-tier/lakehouse adds a raw data lake for cheap retention of semi-structured data. Cloud warehouses remove the nightly load-window constraint but keep the same logical tiers.</p><p><b>Diagram.</b> Draw the three horizontal bands with the components as boxes and arrows for ETL, load, aggregate and query; place metadata as a vertical band crossing all three.</p>' }
  ]
},

{
  id: 'u1-building', unit: 1, num: '1.4',
  title: 'Building a Data Warehouse',
  subtopics: ['Top-down, bottom-up and hybrid approaches', 'Kimball four-step dimensional design', 'Bus matrix', 'Implementation lifecycle and success factors'],
  summary: 'How a warehouse actually gets built: choose an approach, pick a business process, declare the grain, and manage the project risks that sink most warehouse programmes.',
  body: `
<h2 id="approaches">Three approaches to building</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Top-down (Inmon)</th><th>Bottom-up (Kimball)</th><th>Hybrid</th></tr></thead>
<tbody>
<tr><td>First deliverable</td><td>Normalised enterprise warehouse</td><td>One business-process star schema (a mart)</td><td>Warehouse core plus a pilot mart</td></tr>
<tr><td>Time to first value</td><td>Long (12–24 months)</td><td>Short (weeks to months)</td><td>Medium</td></tr>
<tr><td>Consistency risk</td><td>Low — one model</td><td>Higher unless dimensions are conformed</td><td>Managed through a bus matrix</td></tr>
<tr><td>Cost to start</td><td>High</td><td>Low</td><td>Medium</td></tr>
<tr><td>Best when</td><td>Large enterprise with strong central governance</td><td>Urgent business need, distributed teams</td><td>Most real programmes</td></tr>
</tbody></table></div>

<h2 id="kimball">The four-step dimensional design process</h2>
<p>This is the most examinable procedure in the module. It is deliberately ordered, because each step constrains the next.</p>
<ol>
<li><b>Select the business process.</b> Not a department, not a report — a process that produces measurable events: taking an order, shipping a line item, processing an insurance claim, admitting a patient. Choose one process per iteration.</li>
<li><b>Declare the grain.</b> State in one sentence what a single fact row represents: "one row per order line per day". Grain decides which dimensions are possible and which measures are valid. If you cannot state it in a sentence, the model is not ready.</li>
<li><b>Identify the dimensions.</b> The "who, what, where, when, how" that describe the event at that grain: date, customer, product, store, promotion, channel. Each becomes a dimension table with a surrogate key.</li>
<li><b>Identify the facts.</b> The numeric measurements produced by the event: quantity, extended cost, discount, net revenue, margin. Classify each as additive, semi-additive or non-additive.</li>
</ol>
<div class="note"><span class="label">Order matters</span>Choosing dimensions before declaring grain is the classic error: it produces fact tables that mix grains (some rows per order, some per line item), and every total is then wrong.</div>

<h2 id="bus">The bus matrix</h2>
<p>A grid with business processes as rows and conformed dimensions as columns; a tick means the process uses that dimension. It is the tool that keeps a bottom-up programme consistent: any two marts that share a tick share the same dimension table and therefore the same keys and definitions, so they can be drilled across.</p>
<div class="table-wrap"><table>
<thead><tr><th>Business process</th><th>Date</th><th>Customer</th><th>Product</th><th>Store</th><th>Promotion</th></tr></thead>
<tbody>
<tr><td>Retail sales</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td></tr>
<tr><td>Inventory snapshot</td><td>✔</td><td></td><td>✔</td><td>✔</td><td></td></tr>
<tr><td>Returns</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td></td></tr>
<tr><td>Web clickstream</td><td>✔</td><td>✔</td><td>✔</td><td></td><td>✔</td></tr>
</tbody></table></div>

<h2 id="lifecycle">Implementation lifecycle</h2>
<ol>
<li><b>Programme planning.</b> Business sponsorship, scope, funding, and the first business process to model.</li>
<li><b>Requirements.</b> Interview business users about decisions, not about reports; collect the metrics they need and the questions they ask.</li>
<li><b>Three-track design.</b> Dimensional model, technical architecture, and ETL design proceed in parallel and must agree.</li>
<li><b>Development.</b> Build dimensions, facts, ETL jobs, aggregates; historical backfill is usually the largest single effort.</li>
<li><b>Testing.</b> Unit tests on transformations, reconciliation against source totals, performance tests on realistic volumes, user acceptance.</li>
<li><b>Deployment and operations.</b> Scheduling, monitoring, alerting on load failures, data-quality checks, change control.</li>
</ol>

<h2 id="effort">Where the effort actually goes</h2>
<div class="table-wrap"><table>
<thead><tr><th>Activity</th><th>Typical share of effort</th><th>Why it dominates</th></tr></thead>
<tbody>
<tr><td>ETL design and development</td><td>60–70%</td><td>Many sources, inconsistent codes, historical backfill, error handling</td></tr>
<tr><td>Dimensional modelling</td><td>10–15%</td><td>Small in volume, decisive in quality</td></tr>
<tr><td>BI/report development</td><td>10–15%</td><td>Iterative with users</td></tr>
<tr><td>Testing and reconciliation</td><td>10%</td><td>Numbers must be provably correct</td></tr>
<tr><td>Metadata and documentation</td><td>5%</td><td>Chronically under-resourced, chronically regretted</td></tr>
</tbody></table></div>

<h2 id="risks">Why warehouse projects fail</h2>
<ul>
<li><b>No business sponsor.</b> The project becomes an IT data-movement exercise with no decisions attached.</li>
<li><b>Scope too broad in iteration one.</b> "All subjects, all history" guarantees that nothing ships.</li>
<li><b>Grain not declared.</b> Totals never reconcile; credibility is lost permanently.</li>
<li><b>Source data quality ignored.</b> The warehouse faithfully reproduces garbage and gets blamed for it.</li>
<li><b>No conformed dimensions.</b> Each mart invents its own customer key; cross-mart analysis becomes impossible.</li>
<li><b>Underestimated history load.</b> Backfilling five years of 12 sources is the biggest single job in most projects.</li>
</ul>

<h2 id="modern">Modern additions</h2>
<p><b>Lakehouse and medallion layers.</b> Bronze (raw), silver (cleaned, conformed), gold (dimensional, business-ready) — the same three-tier logic implemented on cheap object storage with open table formats. <b>ELT with in-warehouse transformation</b> (dbt-style) moves transformation into SQL models under version control, which improves testability and lineage compared with opaque ETL jobs.</p>

<div class="industry"><span class="label">Industry: retail</span>A grocery chain starts bottom-up with the retail-sales process at the grain "one row per receipt line". The bus matrix shows that inventory and returns will reuse date, product and store, so those dimensions are built as conformed dimensions from day one. Finance's margin mart then arrives later and joins without rework.</div>`,
  examples: [
    {
      title: 'Applying the four-step design to a cinema chain',
      type: 'conceptual', difficulty: 'intermediate',
      problem: '<p>A cinema chain wants to analyse ticket sales, concessions and screen utilisation. Apply Kimball\'s four steps to the ticket-sales process and produce a fact/dimension list.</p>',
      solution: '<ol class="steps"><li><b>Business process:</b> selling a ticket (one measurable event).</li><li><b>Grain:</b> one row per ticket sold per screening. Not per booking (a booking may hold four tickets) and not per day (that would destroy the ability to analyse screening times).</li><li><b>Dimensions:</b> Date (day, week, month, year, holiday flag), Time-of-day (slot band), Film (title, genre, certificate, language), Cinema (city, region, format), Screen (number, capacity, sound format), Customer (loyalty id or anonymous bucket), Channel (counter, app, aggregator), Promotion.</li><li><b>Facts:</b> tickets_sold (additive), gross_amount (additive), discount_amount (additive), seat_capacity (non-additive — must not be summed across screens), occupancy_rate (non-additive, computed as tickets/capacity).</li><li><b>Verification:</b> the grain supports every required question — revenue per film per city per week, occupancy per screen per slot, promotion lift — and every measure has a defined aggregation rule.</li></ol><div class="ans">Fact <code>fact_ticket_sales</code> with 8 dimension keys and 3 additive measures plus 1 computed ratio.</div><p><b>Interpretation.</b> Note how seat_capacity and occupancy_rate break if summed: this is the additive/semi-additive/non-additive distinction, which must be documented for each measure.</p>'
    },
    {
      title: 'Estimating the history backfill',
      type: 'numerical', difficulty: 'advanced',
      problem: '<p>A bank wants five years of history for three processes. Average daily event counts: payments 2,00,000; card transactions 6,00,000; account snapshots 50,000 accounts per day. Each fact row is 120 bytes before compression, and columnar compression achieves 5×. Estimate the fact-table size, and the load time if the pipeline sustains 8,000 rows per second.</p>',
      solution: '<ol class="steps"><li><b>Days:</b> 5 years × 365 = 1,825 days.</li><li><b>Payments rows:</b> 2,00,000 × 1,825 = 36,50,00,000 = 36.5 crore rows.</li><li><b>Card rows:</b> 6,00,000 × 1,825 = 1,09,50,00,000 = 109.5 crore rows.</li><li><b>Snapshot rows:</b> 50,000 × 1,825 = 9,12,50,000 = 9.125 crore rows.</li><li><b>Total rows:</b> 36.5 + 109.5 + 9.125 = 155.125 crore rows.</li><li><b>Raw size:</b> 155.125 × 10<sup>7</sup> × 120 bytes = 1.8615 × 10<sup>11</sup> bytes ≈ 186 GB.</li><li><b>After 5× compression:</b> 186 / 5 = 37.2 GB. With indexes and aggregates, plan for 60–80 GB.</li><li><b>Load time:</b> 155.125 × 10<sup>7</sup> rows ÷ 8,000 rows/s = 1,93,906 s ≈ 53.9 hours of pure insert throughput.</li><li><b>Verification:</b> 1,93,906 / 3,600 = 53.9 h ✓.</li></ol><div class="ans"><b>Answer.</b> About 155 crore fact rows, ~37 GB compressed (provision 60–80 GB), and roughly 54 hours of load throughput — so the backfill must be parallelised or run over a weekend in partitions.</div><p><b>Interpretation.</b> This is why history load is planned as a separate project phase and why columnar compression and partitioning matter more than row-store indexing at this scale.</p>'
    }
  ],
  mcq: [
    { q: 'In Kimball\'s four-step process, which step comes immediately after selecting the business process?', options: ['Identify the facts', 'Declare the grain', 'Identify the dimensions', 'Build the bus matrix'], a: 1, exp: 'Grain is declared second, because it constrains which dimensions and measures are valid.', level: 'basic' },
    { q: 'A bus matrix is used to:', options: ['Schedule ETL jobs', 'Show which conformed dimensions each business process shares', 'Size the warehouse hardware', 'Document source-to-target mappings'], a: 1, exp: 'Rows are business processes, columns are conformed dimensions; ticks show reuse and enforce consistency.', level: 'intermediate' },
    { q: 'The largest share of effort in a typical warehouse project goes to:', options: ['Dimensional modelling', 'ETL design and development', 'BI report formatting', 'Hardware procurement'], a: 1, exp: 'ETL typically consumes 60–70% because of source complexity, backfill and error handling.', level: 'basic' },
    { q: 'Which failure mode most directly destroys trust in warehouse numbers?', options: ['Using a star schema instead of snowflake', 'Mixing grains in one fact table', 'Storing metadata in a separate schema', 'Not using MOLAP'], a: 1, exp: 'Mixed grain makes every aggregate ambiguous, so totals fail to reconcile with source systems.', level: 'intermediate' }
  ],
  short: [
    { q: 'State Kimball\'s four steps and explain why the order cannot be changed.', a: '<p>(1) Select the business process, (2) declare the grain, (3) identify the dimensions, (4) identify the facts. The order is fixed because grain determines which dimensions are meaningful and which measures are additive at that level. Choosing dimensions first invites mixed-grain facts, and choosing measures first invites measures that cannot be summed at the declared grain.</p>' },
    { q: 'Give three reasons warehouse projects fail, and one control for each.', a: '<p>(1) <b>No business sponsor</b> → control: named sponsor with decision rights and a funding gate per iteration. (2) <b>Scope too broad</b> → control: one business process per delivery, with a published bus matrix for later phases. (3) <b>Poor source data quality</b> → control: data-profiling and reconciliation tests in the pipeline, with agreed thresholds before go-live. A fourth: underestimated history load → control: size the backfill explicitly (see the worked example) and parallelise by partition.</p>' }
  ],
  long: [
    { q: 'Describe how you would build a data warehouse for a university, from approach selection to first delivery. Include the design steps, the artefacts you would produce, and the risks you would manage.', a: '<p><b>Approach.</b> Choose bottom-up with a conformed bus matrix: it delivers a usable mart in one semester while protecting consistency. A pure top-down build would not ship within the academic year.</p><p><b>Step 1 — business process.</b> Start with student result and enrolment events, because they drive ranking, accreditation and fee decisions.</p><p><b>Step 2 — grain.</b> One row per student per course per semester attempt, with a separate snapshot fact for attendance at weekly grain.</p><p><b>Step 3 — dimensions.</b> Student (programme, batch, category, entry year), Course (department, credits, level), Faculty, Time (semester, week, exam session), Department. Build them as conformed dimensions so the library and hostel marts can reuse them.</p><p><b>Step 4 — facts.</b> marks_obtained, credits_registered, credits_earned, attendance_held, attendance_attended, fee_due, fee_paid. Mark pass/fail as a derived dimension attribute; credits_earned is additive, pass_percentage is not.</p><p><b>Artefacts.</b> Bus matrix; dimensional model diagram; source-to-target mapping with conforming rules; ETL job specifications and schedules; data-quality test list; metadata catalogue; UAT scripts; operations runbook.</p><p><b>Architecture.</b> Three tiers: extract from the ERP and examination systems into staging, transform to conformed dimensions and facts, load into a warehouse schema with dependent marts for academics and finance, expose through a BI layer with row-level security for departments.</p><p><b>Risks and controls.</b> (i) Inconsistent student keys across systems → build a master student dimension with a surrogate key and a matching rule. (ii) Five years of history → size and parallelise the backfill. (iii) Privacy of student data → column masking and role-based access. (iv) Scope creep into HR and hostel → park in the bus matrix for phase two. (v) Numbers disputed by departments → publish reconciliation reports against source totals before go-live.</p><p><b>Success criteria.</b> A single agreed enrolment and pass-rate number per department per semester, refreshed nightly, that the academic office and the dean both accept.</p>' }
  ]
},

{
  id: 'u1-schemas', unit: 1, num: '1.5',
  title: 'DBMS Schemas for Decision Support: Star, Snowflake and Fact Constellation',
  subtopics: ['Fact and dimension tables', 'Star schema', 'Snowflake schema', 'Fact constellation', 'Measures: additive, semi-additive, non-additive', 'Slowly changing dimensions'],
  summary: 'Dimensional modelling is the physical design of a warehouse. Learn the three schema shapes, the measure types, and the SCD problem.',
  body: `
<h2 id="why">Why dimensional, not normalised</h2>
<p>An analyst asks "revenue by product category by month by region". In a 3NF model that is a six-table join; in a star schema it is one join from the fact table to two dimensions and a <code>GROUP BY</code>. Denormalisation trades storage for scan efficiency, which is the right trade when storage is cheap and analyst time is not.</p>

<h2 id="parts">The two kinds of table</h2>
<div class="def"><span class="label">Fact table</span><p>The centre of the model. One row per measured event at the declared grain. It contains foreign keys to each dimension plus numeric <b>measures</b>. It is tall and narrow: few columns, many rows.</p></div>
<div class="def"><span class="label">Dimension table</span><p>A descriptive context for the event: who, what, where, when, how. It has a <b>surrogate key</b> (system-generated integer), the natural/business key, and descriptive attributes used for filtering, grouping and labelling. It is short and wide.</p></div>

<figure>
<svg viewBox="0 0 820 400" role="img" aria-label="Star schema with a central sales fact table joined to date, product, customer, store and promotion dimensions">
<defs><marker id="a3" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#8794b8"/></marker></defs>
<rect x="300" y="150" width="220" height="100" rx="10" fill="#f2fbf9" stroke="#0d8b7d" stroke-width="2"/>
<text x="410" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#0b3f39">fact_sales</text>
<text x="410" y="196" text-anchor="middle" font-size="10.5" fill="#0a6d61">date_key, product_key</text>
<text x="410" y="212" text-anchor="middle" font-size="10.5" fill="#0a6d61">customer_key, store_key</text>
<text x="410" y="228" text-anchor="middle" font-size="10.5" fill="#0a6d61">promo_key · qty, net_amount</text>

<rect x="300" y="20" width="220" height="76" rx="10" fill="#f4f6ff" stroke="#3f4fd8"/>
<text x="410" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b2540">dim_date</text>
<text x="410" y="62" text-anchor="middle" font-size="10.5" fill="#3f4fd8">date_key · day, month, quarter</text>
<text x="410" y="78" text-anchor="middle" font-size="10.5" fill="#3f4fd8">year, is_holiday</text>

<rect x="20" y="150" width="200" height="90" rx="10" fill="#f4f6ff" stroke="#3f4fd8"/>
<text x="120" y="174" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b2540">dim_product</text>
<text x="120" y="192" text-anchor="middle" font-size="10.5" fill="#3f4fd8">product_key · name, brand</text>
<text x="120" y="208" text-anchor="middle" font-size="10.5" fill="#3f4fd8">category, subcategory, pack</text>

<rect x="600" y="150" width="200" height="90" rx="10" fill="#f4f6ff" stroke="#3f4fd8"/>
<text x="700" y="174" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b2540">dim_customer</text>
<text x="700" y="192" text-anchor="middle" font-size="10.5" fill="#3f4fd8">customer_key · name, segment</text>
<text x="700" y="208" text-anchor="middle" font-size="10.5" fill="#3f4fd8">city, state, loyalty_tier</text>

<rect x="300" y="300" width="220" height="86" rx="10" fill="#f4f6ff" stroke="#3f4fd8"/>
<text x="410" y="324" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b2540">dim_store</text>
<text x="410" y="342" text-anchor="middle" font-size="10.5" fill="#3f4fd8">store_key · name, format</text>
<text x="410" y="358" text-anchor="middle" font-size="10.5" fill="#3f4fd8">city, region</text>

<rect x="20" y="300" width="200" height="80" rx="10" fill="#f4f6ff" stroke="#3f4fd8"/>
<text x="120" y="324" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b2540">dim_promotion</text>
<text x="120" y="342" text-anchor="middle" font-size="10.5" fill="#3f4fd8">promo_key · type, media</text>
<text x="120" y="358" text-anchor="middle" font-size="10.5" fill="#3f4fd8">start_date, end_date</text>

<line x1="410" y1="150" x2="410" y2="98" stroke="#8794b8" stroke-width="2" marker-end="url(#a3)"/>
<line x1="300" y1="185" x2="222" y2="185" stroke="#8794b8" stroke-width="2" marker-end="url(#a3)"/>
<line x1="520" y1="185" x2="598" y2="185" stroke="#8794b8" stroke-width="2" marker-end="url(#a3)"/>
<line x1="410" y1="250" x2="410" y2="298" stroke="#8794b8" stroke-width="2" marker-end="url(#a3)"/>
<line x1="300" y1="232" x2="200" y2="300" stroke="#8794b8" stroke-width="2" marker-end="url(#a3)"/>
</svg>
<figcaption>Figure 1.2 — Star schema. One fact table, denormalised dimensions, single-join paths.</figcaption>
</figure>

<h2 id="star">Star schema</h2>
<p>Dimensions are flattened: <code>dim_product</code> carries category and subcategory in the same row rather than in separate tables. Advantages: fewer joins, simpler SQL, fast aggregation, easy for BI tools to understand. Disadvantage: redundancy — the category name repeats for every product row — and update anomalies if category definitions change.</p>

<h2 id="snowflake">Snowflake schema</h2>
<p>Dimension tables are normalised into hierarchies: <code>dim_product → dim_category → dim_department</code>. Advantages: less redundancy, easier to maintain large shared hierarchies, smaller dimension storage. Disadvantages: more joins, slower queries, more complex SQL, and BI tools need a defined path.</p>

<figure>
<svg viewBox="0 0 760 300" role="img" aria-label="Snowflake schema where the product dimension is normalised into category and department tables">
<rect x="290" y="110" width="180" height="80" rx="10" fill="#f2fbf9" stroke="#0d8b7d" stroke-width="2"/>
<text x="380" y="140" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0b3f39">fact_sales</text>
<text x="380" y="160" text-anchor="middle" font-size="10.5" fill="#0a6d61">keys + measures</text>
<rect x="40" y="110" width="150" height="70" rx="9" fill="#fff" stroke="#3f4fd8"/>
<text x="115" y="136" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">dim_product</text>
<text x="115" y="156" text-anchor="middle" font-size="10.5" fill="#3f4fd8">product_key, name</text>
<text x="115" y="170" text-anchor="middle" font-size="10.5" fill="#3f4fd8">category_key</text>
<rect x="40" y="220" width="150" height="64" rx="9" fill="#fff" stroke="#3f4fd8"/>
<text x="115" y="244" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">dim_category</text>
<text x="115" y="262" text-anchor="middle" font-size="10.5" fill="#3f4fd8">category_key, name</text>
<rect x="220" y="220" width="150" height="64" rx="9" fill="#fff" stroke="#3f4fd8"/>
<text x="295" y="244" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">dim_department</text>
<text x="295" y="262" text-anchor="middle" font-size="10.5" fill="#3f4fd8">dept_key, name</text>
<rect x="560" y="110" width="170" height="70" rx="9" fill="#fff" stroke="#3f4fd8"/>
<text x="645" y="136" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">dim_customer</text>
<text x="645" y="156" text-anchor="middle" font-size="10.5" fill="#3f4fd8">customer_key</text>
<text x="645" y="170" text-anchor="middle" font-size="10.5" fill="#3f4fd8">city_key</text>
<line x1="290" y1="150" x2="192" y2="145" stroke="#8794b8" stroke-width="2"/>
<line x1="470" y1="150" x2="558" y2="145" stroke="#8794b8" stroke-width="2"/>
<line x1="115" y1="180" x2="115" y2="218" stroke="#8794b8" stroke-width="2"/>
<line x1="150" y1="252" x2="218" y2="252" stroke="#8794b8" stroke-width="2"/>
<text x="380" y="40" text-anchor="middle" font-size="11.5" fill="#5b6785">Normalised dimensions → more joins, less redundancy</text>
</svg>
<figcaption>Figure 1.3 — Snowflake schema: the product dimension is split into a hierarchy of tables.</figcaption>
</figure>

<h2 id="constellation">Fact constellation (galaxy)</h2>
<p>Several fact tables share dimensions: <code>fact_sales</code>, <code>fact_returns</code>, <code>fact_inventory_snapshot</code> all use <code>dim_product</code>, <code>dim_store</code> and <code>dim_date</code>. This is how an enterprise warehouse grows beyond a single mart, and it is why conformed dimensions matter — the shared dimension is the join path across processes.</p>

<h2 id="compare">Choosing a schema</h2>
<div class="table-wrap"><table>
<thead><tr><th>Criterion</th><th>Star</th><th>Snowflake</th></tr></thead>
<tbody>
<tr><td>Number of joins for a typical query</td><td>1–3</td><td>3–7</td></tr>
<tr><td>Storage for dimensions</td><td>Higher (repeated attributes)</td><td>Lower</td></tr>
<tr><td>Query performance</td><td>Faster</td><td>Slower, but acceptable with modern optimisers</td></tr>
<tr><td>Ease of understanding</td><td>High</td><td>Moderate</td></tr>
<tr><td>Maintenance when hierarchies change</td><td>Update many rows</td><td>Update one row</td></tr>
<tr><td>Best for</td><td>Most marts, BI self-service</td><td>Large shared dimensions, strict hierarchy governance</td></tr>
</tbody></table></div>

<h2 id="measures">Measures: what may be summed</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Rule</th><th>Examples</th></tr></thead>
<tbody>
<tr><td>Additive</td><td>Can be summed across every dimension</td><td>quantity sold, revenue, cost, discount</td></tr>
<tr><td>Semi-additive</td><td>Summable across some dimensions but not time</td><td>account balance, inventory on hand, headcount</td></tr>
<tr><td>Non-additive</td><td>Never summed; recomputed from components</td><td>ratios, percentages, unit price, occupancy rate</td></tr>
</tbody></table></div>
<p>Adding daily inventory balances across a month gives a meaningless number. This is the single most common reporting bug in warehouse practice: <em>summing a semi-additive measure over time</em>.</p>

<h2 id="scd">Slowly changing dimensions</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Mechanism</th><th>History kept</th><th>Use when</th></tr></thead>
<tbody>
<tr><td>Type 0</td><td>Never update (retain original)</td><td>None</td><td>Immutable attributes such as date of birth</td></tr>
<tr><td>Type 1</td><td>Overwrite the attribute</td><td>Lost</td><td>Corrections of errors</td></tr>
<tr><td>Type 2</td><td>Add a new row with new surrogate key, valid_from/valid_to, current flag</td><td>Full</td><td>Attributes whose history matters (region, segment, price band)</td></tr>
<tr><td>Type 3</td><td>Add a "previous value" column</td><td>One step back</td><td>Simple before/after comparisons</td></tr>
<tr><td>Type 4</td><td>Separate history table</td><td>Full, in another table</td><td>Very large dimensions</td></tr>
</tbody></table></div>
<p>Type 2 is the default for a warehouse because it preserves the ability to answer "what did sales look like under the old region assignment" — which is exactly the time-variance requirement from topic 1.2.</p>

<h2 id="sql">The model in SQL (PostgreSQL-compatible)</h2>
<pre><code>CREATE TABLE dim_date (
  date_key      integer PRIMARY KEY,
  full_date     date NOT NULL,
  day_of_week   smallint NOT NULL,
  month_no      smallint NOT NULL,
  quarter_no    smallint NOT NULL,
  year_no       smallint NOT NULL,
  is_holiday    boolean DEFAULT false
);

CREATE TABLE dim_product (
  product_key   integer PRIMARY KEY,
  product_id    varchar(20) NOT NULL,   -- natural key from source
  product_name  varchar(120) NOT NULL,
  category      varchar(60),
  subcategory   varchar(60),
  pack_size     numeric(8,2)
);

CREATE TABLE fact_sales (
  date_key      integer NOT NULL REFERENCES dim_date(date_key),
  product_key   integer NOT NULL REFERENCES dim_product(product_key),
  store_key     integer NOT NULL,
  customer_key  integer NOT NULL,
  quantity      integer NOT NULL,
  gross_amount  numeric(12,2) NOT NULL,
  discount_amt  numeric(12,2) NOT NULL DEFAULT 0,
  net_amount    numeric(12,2) NOT NULL,
  PRIMARY KEY (date_key, product_key, store_key, customer_key)
);

-- Revenue by category by quarter, star-schema style
SELECT p.category,
       d.year_no, d.quarter_no,
       SUM(f.net_amount) AS revenue
FROM   fact_sales f
JOIN   dim_product p USING (product_key)
JOIN   dim_date    d USING (date_key)
WHERE  d.year_no = 2026
GROUP  BY p.category, d.year_no, d.quarter_no
ORDER  BY p.category, d.quarter_no;</code></pre>
<p><b>Notes.</b> <code>USING (date_key)</code> is standard SQL and works in PostgreSQL; in SQL Server use <code>ON f.date_key = d.date_key</code>. The composite primary key enforces one row per (day, product, store, customer) — declare it only if that really is the grain; otherwise use a surrogate fact key.</p>

<div class="industry"><span class="label">Industry: e-commerce</span>Order, return and cart-abandonment facts share customer, product and date dimensions. Because dimensions are conformed, "return rate by category for customers acquired in a promotion" is a two-fact join on shared keys rather than a re-modelling project.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Using natural keys as warehouse keys.</b> Source keys change and collide across systems; use surrogate integers and keep the natural key as an attribute.</li>
<li><b>Putting descriptive text in the fact table.</b> It belongs in a dimension.</li>
<li><b>Mixing grains.</b> Order-level and line-level measures in one table make every total ambiguous.</li>
<li><b>Forgetting the unknown member.</b> A dimension needs a "key = 0, Unknown" row so that late-arriving or missing dimension references do not break the load.</li>
<li><b>Type 1 overwrite on an attribute whose history matters.</b> The past silently changes.</li>
</ul>`,
  examples: [
    {
      title: 'Designing a star schema for insurance claims',
      type: 'conceptual', difficulty: 'intermediate',
      problem: '<p>An insurer wants to analyse claim frequency, severity and settlement time. Declare the grain, list dimensions and measures, classify each measure, and state one SCD requirement.</p>',
      solution: '<ol class="steps"><li><b>Business process:</b> claim settlement (a claim is filed, assessed, and paid or rejected).</li><li><b>Grain:</b> one row per claim line (a claim may cover several procedures or parts), with claim-level attributes repeated. Alternatively one row per claim if no line detail exists — choose one and state it.</li><li><b>Dimensions:</b> date_of_loss, date_reported, date_settled (role-playing dates), policy, policyholder (with age band, region, segment), vehicle_or_property, cause_of_loss, workshop/garage, assessor.</li><li><b>Measures:</b> claim_count (additive), claimed_amount (additive), paid_amount (additive), deductible (additive), days_to_settle (non-additive — average it), sum_insured (non-additive — it is a policy attribute at a point in time).</li><li><b>SCD requirement:</b> policyholder region and segment change over time, so implement SCD type 2 on <code>dim_policyholder</code> with valid_from/valid_to and a current flag. Otherwise a customer who moved cannot be attributed to the region they lived in when the claim occurred.</li><li><b>Verification:</b> every required question is answerable at this grain — frequency = count per exposure, severity = average paid amount, settlement time = average days_to_settle — and no non-additive measure is summed.</li></ol><p><b>Interpretation.</b> Role-playing dimensions (three date columns pointing to one <code>dim_date</code>) are the standard technique here.</p>'
    },
    {
      title: 'Storage comparison: star versus snowflake',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>A product dimension has 50,000 products, 400 categories and 20 departments. Storing a category name (30 bytes) and department name (25 bytes) in the product row: (a) how much extra space does the star schema use for these two attributes? (b) In a snowflake, how many rows hold that information? (c) Which schema is smaller overall, and by how much?</p>',
      solution: '<ol class="steps"><li><b>Star overhead.</b> (30 + 25) bytes × 50,000 rows = 55 × 50,000 = 27,50,000 bytes ≈ 2.75 MB (before compression and row overhead).</li><li><b>Snowflake rows.</b> Category and department names live in 400 + 20 = 420 rows. Space ≈ 420 × 55 = 23,100 bytes ≈ 23 KB.</li><li><b>Saving.</b> 2.75 MB − 0.023 MB ≈ 2.73 MB, a saving of about 99% on these two attributes.</li><li><b>Context.</b> The fact table in the same mart may be 40 GB. A 2.73 MB saving is 0.007% of that.</li><li><b>Verification.</b> 55 × 50,000 = 2,750,000 ✓ and 2,750,000/420 ≈ 6,548× more space in the star.</li></ol><div class="ans"><b>Answer.</b> The star wastes ~2.73 MB on these attributes; the snowflake saves 99% of that, which is negligible next to the fact table.</div><p><b>Interpretation.</b> The storage argument for snowflaking is usually weak. Choose snowflake for <em>governance</em> — one place to change a hierarchy — not for bytes.</p>'
    }
  ],
  mcq: [
    { q: 'In a star schema, the fact table contains:', options: ['Descriptive text attributes', 'Foreign keys to dimensions plus numeric measures', 'Only surrogate keys', 'Normalised hierarchies'], a: 1, exp: 'Facts hold dimension keys and numeric measures; descriptions live in dimensions.', level: 'basic' },
    { q: 'Which measure is semi-additive?', options: ['Revenue', 'Quantity sold', 'Account balance', 'Discount amount'], a: 2, exp: 'Balances may be summed across accounts but not across time; adding daily balances gives a meaningless figure.', level: 'intermediate' },
    { q: 'SCD type 2 keeps history by:', options: ['Overwriting the attribute', 'Adding a previous-value column', 'Inserting a new row with a new surrogate key and validity dates', 'Moving old rows to a history table'], a: 2, exp: 'Type 2 versions the row, which preserves the ability to attribute historical facts to the old attribute value. Type 4 uses a separate history table.', level: 'intermediate' },
    { q: 'A fact constellation differs from a star schema because it:', options: ['Has no dimensions', 'Shares conformed dimensions across several fact tables', 'Uses only snowflaked dimensions', 'Stores no measures'], a: 1, exp: 'Multiple fact tables linked by shared dimensions form a galaxy or fact constellation.', level: 'basic' }
  ],
  short: [
    { q: 'Why are surrogate keys preferred over natural keys in a warehouse?', a: '<p>(1) Natural keys can change in the source; a surrogate is stable. (2) Different sources may reuse the same natural key for different entities, causing collisions. (3) Surrogates are compact integers, so joins and indexes are faster. (4) They make SCD type 2 possible: each version of a member gets its own key, so a fact can point to the version that was true when the event occurred. The natural key is retained as a regular attribute for traceability.</p>' },
    { q: 'State two advantages and two disadvantages of a snowflake schema.', a: '<p><b>Advantages:</b> less redundancy in large dimensions, and hierarchy changes are made in one place, which helps governance. <b>Disadvantages:</b> more joins make queries slower and SQL more complex, and BI tools need an explicitly defined join path, which raises the skill required for self-service analysis.</p>' }
  ],
  long: [
    { q: 'Compare star, snowflake and fact-constellation schemas with diagrams. For each, state the structure, advantages, disadvantages and a situation where it is the right choice.', a: '<p><b>Star.</b> One central fact table joined directly to denormalised dimension tables. Few joins, fast aggregation, simple SQL, ideal for BI self-service. Costs: redundant attribute values and update anomalies in dimensions. Right choice for most departmental marts.</p><p><b>Snowflake.</b> Dimensions normalised into hierarchies (product → category → department). Less redundancy, one place to change a hierarchy, smaller dimension storage. Costs: extra joins, slower queries, more complex SQL. Right choice when a large dimension is shared by many marts and its hierarchy is governed centrally.</p><p><b>Fact constellation (galaxy).</b> Several fact tables — sales, returns, inventory — sharing conformed dimensions. Enables cross-process analysis such as return rate by category. Costs: requires disciplined conformed dimensions and careful grain definition per fact; otherwise keys diverge. Right choice for an enterprise warehouse spanning several business processes.</p><p><b>Common foundation.</b> All three use surrogate keys, declared grain, additive/semi-additive/non-additive measures and slowly changing dimensions. The differences are in normalisation of dimensions and the number of fact tables.</p><p><b>Decision rule.</b> Start with a star; snowflake only the dimensions that are large, shared, or governed hierarchically; move to a constellation when a second business process reuses the same dimensions. Verify by checking that a two-fact query can be written on shared keys without re-modelling.</p>' }
  ]
},

{
  id: 'u1-etl', unit: 1, num: '1.6',
  title: 'Data Extraction, Cleanup and Transformation Tools',
  subtopics: ['Extraction strategies and CDC', 'Transformation and cleansing', 'Loading patterns', 'ETL versus ELT', 'Orchestration and data quality'],
  summary: 'The ETL layer is where most warehouse effort goes. Learn extraction strategies, the transformation operations, and how ETL differs from modern ELT.',
  body: `
<h2 id="what">What the layer must achieve</h2>
<p>ETL turns heterogeneous operational data into the clean, conformed, historised rows the dimensional model expects. Three stages, each with its own failure modes:</p>
<ul>
<li><b>Extract</b> — pull data from sources without disturbing them.</li>
<li><b>Transform</b> — clean, conform, derive, aggregate, assign keys.</li>
<li><b>Load</b> — write into the warehouse, handling inserts, updates, history and restarts.</li>
</ul>

<h2 id="extract">Extraction strategies</h2>
<div class="table-wrap"><table>
<thead><tr><th>Strategy</th><th>How</th><th>Advantages</th><th>Risks</th></tr></thead>
<tbody>
<tr><td>Full extraction</td><td>Copy the whole table each run</td><td>Simple, self-healing, no missed changes</td><td>Volume, load window, source impact</td></tr>
<tr><td>Incremental by timestamp</td><td><code>WHERE updated_at &gt; last_run</code></td><td>Small volumes</td><td>Misses hard deletes; clock skew; late-arriving rows</td></tr>
<tr><td>Log-based CDC</td><td>Read the database transaction log</td><td>Captures inserts, updates and deletes with low source impact</td><td>Requires log access and tooling; schema changes</td></tr>
<tr><td>Trigger-based CDC</td><td>Triggers write to a change table</td><td>Portable</td><td>Adds overhead and complexity to the source</td></tr>
<tr><td>Snapshot diffing</td><td>Compare today's extract with yesterday's</td><td>No source changes</td><td>Needs storage and compute to diff</td></tr>
</tbody></table></div>
<p><b>High-water mark.</b> Incremental loads need a stored last-successful value, updated only after the load commits — otherwise a failed run loses changes permanently.</p>

<h2 id="transform">Transformation operations</h2>
<ol>
<li><b>Cleansing.</b> Handle missing values (default, impute, reject), standardise formats (dates, phone numbers, casing), remove duplicates, correct invalid codes, trim whitespace.</li>
<li><b>Conforming.</b> Map source codes to the enterprise standard; split or merge fields; unify units and currency.</li>
<li><b>Derivation.</b> Compute new attributes: net_amount = gross − discount; margin = revenue − cost; age band from date of birth.</li>
<li><b>Key generation.</b> Look up or create surrogate keys, including the unknown member (key 0).</li>
<li><b>Historisation.</b> Apply the SCD policy: compare incoming values with the current dimension row, close the old row, insert the new version.</li>
<li><b>Aggregation.</b> Build aggregate tables or materialised views for frequent queries.</li>
<li><b>Rejection handling.</b> Route bad rows to an error table with the reason; never silently drop them.</li>
</ol>

<h2 id="load">Loading patterns</h2>
<ul>
<li><b>Bulk load</b> for initial and partition loads; row-by-row inserts are too slow at warehouse volumes.</li>
<li><b>Upsert/merge</b> for dimension changes and late-arriving facts.</li>
<li><b>Partition swap</b> for daily facts: build a new partition, validate, then exchange it in atomically.</li>
<li><b>Idempotency</b> — re-running a job must not duplicate data. Implement by deleting and re-inserting the affected partition, or by a deterministic merge on the business key plus timestamp.</li>
<li><b>Restartability</b> — each step records its status so a failed pipeline resumes rather than restarting from zero.</li>
</ul>

<h2 id="elt">ETL versus ELT</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>ETL</th><th>ELT</th></tr></thead>
<tbody>
<tr><td>Order</td><td>Transform before loading</td><td>Load raw, transform inside the target</td></tr>
<tr><td>Engine</td><td>Separate ETL server or tool</td><td>The warehouse's own compute</td></tr>
<tr><td>Raw data</td><td>Usually discarded after transform</td><td>Retained, enabling reprocessing</td></tr>
<tr><td>Best for</td><td>Strict pre-load validation, legacy targets, sensitive data that must not land raw</td><td>Cloud columnar warehouses, fast iteration, auditability</td></tr>
<tr><td>Skills</td><td>ETL tool expertise</td><td>SQL plus version control</td></tr>
</tbody></table></div>
<p>Modern practice leans to ELT with transformation expressed as version-controlled SQL models (for example dbt) and tests declared alongside models. The trade-off is that raw data, including personal data, lands in the warehouse and must be governed there.</p>

<h2 id="quality">Data quality checks that belong in the pipeline</h2>
<ul>
<li><b>Row-count reconciliation</b> against the source for every load.</li>
<li><b>Sum reconciliation</b> for key amount columns, with a tolerance.</li>
<li><b>Uniqueness</b> of business keys within a dimension.</li>
<li><b>Referential integrity</b> — every fact key exists in its dimension (or maps to unknown).</li>
<li><b>Null and range checks</b> on mandatory measures.</li>
<li><b>Freshness</b> — alert if the latest partition is older than expected.</li>
</ul>

<h2 id="example-code">A minimal Python transformation step</h2>
<pre><code>import pandas as pd

def conform_gender(value):
    if value is None:
        return 'U'
    v = str(value).strip().upper()
    if v in {'M', 'MALE', '1'}:
        return 'M'
    if v in {'F', 'FEMALE', '0'}:
        return 'F'
    return 'U'

raw = pd.read_csv('crm_customers.csv', dtype=str)
clean = (raw
    .assign(gender=raw['gender'].map(conform_gender),
            city=raw['city'].str.strip().str.title(),
            dob=pd.to_datetime(raw['dob'], errors='coerce', dayfirst=True))
    .drop_duplicates(subset=['customer_id'])
    .assign(is_valid=lambda d: d['dob'].notna()))
rejected = clean[~clean['is_valid']]
accepted = clean[clean['is_valid']]
accepted.to_parquet('stg_customer.parquet', index=False)
rejected.to_parquet('err_customer.parquet', index=False)
print(f'accepted={len(accepted)} rejected={len(rejected)}')</code></pre>
<p><b>What each part does.</b> <code>map(conform_gender)</code> applies the integration rule from topic 1.2; <code>str.strip().str.title()</code> standardises city names; <code>pd.to_datetime(..., errors='coerce')</code> turns unparseable dates into NaT rather than crashing; <code>drop_duplicates</code> keeps one row per customer; rejected rows are written to an error table instead of being dropped. The print line gives the reconciliation count the pipeline should log.</p>

<div class="industry"><span class="label">Industry: streaming ingestion</span>Retailers increasingly ingest point-of-sale events through a log-based bus (for example Kafka) into a raw landing zone, then micro-batch into the warehouse. The transformation logic is the same; what changes is latency, ordering guarantees and the need for exactly-once or idempotent writes.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>No high-water mark commit discipline.</b> A failed run silently skips rows.</li>
<li><b>Dropping bad rows without logging.</b> The warehouse becomes quietly incomplete.</li>
<li><b>Transforming without a specification.</b> Rules live in someone's head and cannot be audited.</li>
<li><b>Non-idempotent jobs.</b> Re-running duplicates facts and doubles revenue.</li>
<li><b>Treating ETL as a one-off.</b> Sources change; pipelines need tests and change control.</li>
</ul>`,
  examples: [
    {
      title: 'Choosing an extraction strategy under a four-hour window',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>A nightly window is four hours. Source tables total 800 GB. Full extraction sustains 60 MB/s; incremental extraction moves 3% of the volume at the same rate. Transformation and load take 90 minutes regardless. (a) Does full extraction fit the window? (b) Does incremental? (c) What is the minimum throughput needed for full extraction to fit?</p>',
      solution: '<ol class="steps"><li><b>Window in seconds.</b> 4 h = 14,400 s; 90 min of transform/load = 5,400 s, leaving 9,000 s for extraction.</li><li><b>Full extraction time.</b> 800 GB = 800 × 1,024 MB = 8,19,200 MB. At 60 MB/s: 8,19,200 / 60 = 13,653 s ≈ 3.79 h.</li><li><b>Total for full.</b> 13,653 + 5,400 = 19,053 s ≈ 5.29 h → exceeds the 4-hour window by about 1.3 hours.</li><li><b>Incremental volume.</b> 3% of 800 GB = 24 GB = 24,576 MB. Time = 24,576 / 60 = 410 s ≈ 6.8 min.</li><li><b>Total for incremental.</b> 410 + 5,400 = 5,810 s ≈ 1.61 h → fits comfortably.</li><li><b>Required throughput for full.</b> 8,19,200 MB / 9,000 s = 91 MB/s.</li><li><b>Verification.</b> 8,19,200 / 91 = 9,002 s ✓; 24,576/60 = 409.6 s ✓.</li></ol><div class="ans"><b>Answer.</b> Full extraction does not fit (5.3 h); incremental does (1.6 h). Full extraction would need at least 91 MB/s, a 52% throughput increase.</div><p><b>Interpretation.</b> Incremental extraction requires a reliable change indicator. If the source cannot provide one, the alternative is to shorten transform/load or parallelise extraction across tables.</p>'
    }
  ],
  mcq: [
    { q: 'Log-based change data capture is preferred over timestamp-based incremental extraction because it:', options: ['Is cheaper to licence', 'Also captures deletes and avoids clock-skew gaps', 'Requires no database access', 'Eliminates the need for transformation'], a: 1, exp: 'Reading the transaction log captures inserts, updates and deletes reliably, whereas a timestamp filter misses hard deletes and rows written with skewed clocks.', level: 'intermediate' },
    { q: 'In ELT, transformation happens:', options: ['On a separate ETL server before loading', 'Inside the target warehouse after raw data is loaded', 'In the source system', 'Only in the BI tool'], a: 1, exp: 'ELT loads raw data first and uses the warehouse engine to transform it, retaining raw data for reprocessing.', level: 'basic' },
    { q: 'A pipeline is idempotent if:', options: ['It runs faster on the second attempt', 'Re-running it does not change the resulting data', 'It never fails', 'It uses a queue'], a: 1, exp: 'Idempotency means repeated runs converge to the same state, typically via partition replacement or a deterministic merge.', level: 'intermediate' },
    { q: 'The unknown member (key 0) in a dimension exists to:', options: ['Speed up joins', 'Provide a valid reference when a fact\'s dimension member is missing or late', 'Store aggregates', 'Replace the natural key'], a: 1, exp: 'It keeps referential integrity intact and prevents load failures when a dimension lookup misses.', level: 'intermediate' }
  ],
  short: [
    { q: 'List four data-quality checks that should run inside every load, and say what each catches.', a: '<p>(1) <b>Row-count reconciliation</b> — catches missing or duplicated extracts. (2) <b>Sum reconciliation on amount columns</b> — catches truncation, unit errors and double counting. (3) <b>Business-key uniqueness</b> — catches duplicate dimension members. (4) <b>Referential-integrity check</b> — catches facts whose dimension member has not arrived. Add freshness checks to catch a stalled pipeline.</p>' },
    { q: 'Why must the high-water mark be committed only after the load succeeds?', a: '<p>If the mark advances before the data is committed, a failure between the two leaves a gap: the next run starts after the failed window and those changes are never re-extracted. Committing the mark after the load makes the pipeline restartable — a failure simply re-extracts the same window, which is safe if the load is idempotent.</p>' }
  ],
  long: [
    { q: 'Describe the ETL process for a retail chain merging point-of-sale, CRM and inventory data. Cover extraction, transformation rules, loading, quality checks and one failure scenario with its recovery.', a: '<p><b>Extraction.</b> POS sales via log-based CDC from the store databases, batched hourly; CRM customers by nightly incremental extract on <code>updated_at</code> plus a weekly full reconciliation; inventory by daily snapshot because balances are semi-additive and need a point-in-time copy.</p><p><b>Transformation.</b> Standardise store codes and currency; conform customer identity by matching on phone and email into a master customer key; derive net_amount, discount_pct and margin; assign surrogate keys with a lookup against the dimensions, falling back to the unknown member; historise the customer segment as SCD type 2 so that historical sales keep the segment in force at the time.</p><p><b>Loading.</b> Facts are loaded into a date partition which is validated and then swapped in atomically; dimensions are merged on business key with validity dates; aggregates are rebuilt from the new partition only.</p><p><b>Quality checks.</b> Row counts and net_amount sums reconciled per store per day with a 0.1% tolerance; uniqueness of customer_key; referential integrity from facts to all five dimensions; freshness alert if the newest partition is older than two hours.</p><p><b>Failure scenario.</b> The CRM extract fails at 60% because a phone number column changed type. Recovery: the pipeline marks the step failed, does not advance the high-water mark, routes unparsable rows to the error table, and alerts. The on-call engineer fixes the parser, re-runs the step; because loads are idempotent the same window is re-extracted without duplication, and the reconciliation report confirms totals match the source.</p><p><b>Governance.</b> Every transformation rule is recorded in metadata with owner and version, so an auditor can trace a reported revenue figure to a POS column and a specific rule version.</p>' }
  ]
},

{
  id: 'u1-metadata', unit: 1, num: '1.7',
  title: 'Metadata and the Metadata Repository',
  subtopics: ['Technical, business and operational metadata', 'Repository and data catalogue', 'Lineage and impact analysis', 'Governance uses'],
  summary: 'Metadata is the part of a warehouse that explains the warehouse. Without it, numbers cannot be trusted, traced or changed safely.',
  body: `
<h2 id="definition">Definition</h2>
<div class="def"><span class="label">Definition</span><p>Metadata is data about data: the definitions, structure, origin, transformation, ownership, refresh policy and usage of the data in the warehouse.</p></div>
<p>A warehouse without metadata is a set of tables that only its builders can interpret — and when they leave, the asset leaves with them.</p>

<h2 id="types">Three kinds of metadata</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Content</th><th>Typical consumer</th></tr></thead>
<tbody>
<tr><td><b>Technical</b> (structural)</td><td>Table and column names, data types, keys, indexes, partitions, source-to-target mappings, ETL job definitions, schedule, error logs</td><td>Engineers, DBAs, schedulers</td></tr>
<tr><td><b>Business</b> (semantic)</td><td>Business definitions, synonyms, calculations ("net revenue = gross − discount − returns"), hierarchies, ownership, data-quality rules, KPIs</td><td>Analysts, business users, auditors</td></tr>
<tr><td><b>Operational</b> (usage and audit)</td><td>Who ran which query when, row counts per load, load duration, failures, data volumes, access logs, freshness</td><td>Operations, security, compliance</td></tr>
</tbody></table></div>

<h2 id="repo">The repository</h2>
<p>The repository stores this metadata in a structured, queryable form and exposes it through a catalogue UI. It typically holds:</p>
<ul>
<li>the <b>business glossary</b> — agreed definitions of terms;</li>
<li>the <b>data dictionary</b> — every table and column with type, nullability and description;</li>
<li><b>source-to-target mappings</b> and transformation rules, versioned;</li>
<li><b>lineage</b> — the graph from source column to report field;</li>
<li><b>stewardship</b> — owner, steward, classification (public, internal, PII);</li>
<li><b>quality results</b> and refresh history.</li>
</ul>

<h2 id="lineage">Lineage and impact analysis</h2>
<p>Lineage answers "where did this number come from?" — the audit question. Read backwards (source → report) it is <b>provenance</b>; read forwards (change a source column → which reports break?) it is <b>impact analysis</b>. Both are the same graph traversed in opposite directions.</p>
<figure>
<svg viewBox="0 0 760 190" role="img" aria-label="Lineage graph from source column through staging and fact table to a dashboard KPI">
<defs><marker id="a4" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#8794b8"/></marker></defs>
<rect x="10" y="60" width="150" height="66" rx="9" fill="#eef2f9" stroke="#cfd7e8"/>
<text x="85" y="84" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1b2540">pos_sales.amount</text>
<text x="85" y="102" text-anchor="middle" font-size="10.5" fill="#5b6785">source column</text>
<rect x="196" y="60" width="150" height="66" rx="9" fill="#fff" stroke="#3f4fd8"/>
<text x="271" y="84" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1b2540">stg_sales.gross</text>
<text x="271" y="102" text-anchor="middle" font-size="10.5" fill="#5b6785">cleansed, cast</text>
<rect x="382" y="60" width="170" height="66" rx="9" fill="#fff" stroke="#0d8b7d"/>
<text x="467" y="80" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1b2540">fact_sales.net_amount</text>
<text x="467" y="98" text-anchor="middle" font-size="10.5" fill="#0a6d61">gross − discount</text>
<text x="467" y="114" text-anchor="middle" font-size="10.5" fill="#0a6d61">− returns</text>
<rect x="588" y="60" width="162" height="66" rx="9" fill="#f4f6ff" stroke="#3f4fd8"/>
<text x="669" y="84" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1b2540">KPI: net revenue</text>
<text x="669" y="102" text-anchor="middle" font-size="10.5" fill="#3f4fd8">monthly dashboard</text>
<line x1="160" y1="93" x2="194" y2="93" stroke="#8794b8" stroke-width="1.8" marker-end="url(#a4)"/>
<line x1="346" y1="93" x2="380" y2="93" stroke="#8794b8" stroke-width="1.8" marker-end="url(#a4)"/>
<line x1="552" y1="93" x2="586" y2="93" stroke="#8794b8" stroke-width="1.8" marker-end="url(#a4)"/>
<text x="380" y="160" text-anchor="middle" font-size="11" fill="#5b6785">Provenance: read left to right. Impact analysis: read right to left.</text>
</svg>
<figcaption>Figure 1.4 — A four-node lineage graph. In practice it is a graph with thousands of nodes and is queried, not drawn.</figcaption>
</figure>

<h2 id="uses">What metadata makes possible</h2>
<ul>
<li><b>Self-service analysis.</b> A user finds "net revenue", reads its definition and owner, and does not build a competing version.</li>
<li><b>Audit and compliance.</b> Regulators ask how a figure was produced; lineage answers with a path, not a guess.</li>
<li><b>Safe change.</b> Before renaming a source column, impact analysis lists the 40 downstream reports.</li>
<li><b>Operations.</b> Load durations, row counts and freshness drive alerting.</li>
<li><b>Security.</b> Classification tags drive masking and access policy (PII columns are identified once, not per query).</li>
<li><b>Cost control.</b> Usage metadata shows which tables and queries consume the most compute.</li>
</ul>

<h2 id="standards">Standards, briefly</h2>
<p>The OMG <b>Common Warehouse Metamodel (CWM)</b> is the classical standard for exchanging warehouse metadata between tools; <b>OpenLineage</b> is a widely used modern open specification for lineage events; catalogues in cloud platforms implement their own schemas. You do not need to memorise schemas — you need to know that a standard exists so that metadata is portable between tools.</p>

<h2 id="failure">What happens without it</h2>
<ul>
<li>Two dashboards report different revenue; nobody can say which is right.</li>
<li>An ETL job is changed and a downstream report silently breaks a week later.</li>
<li>New analysts take months to become productive.</li>
<li>Personal data is discovered in a report during an audit rather than at design time.</li>
</ul>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Metadata as an afterthought.</b> It must be generated by the pipeline, not typed into a wiki afterwards.</li>
<li><b>Technical metadata only.</b> Without business definitions, users cannot map their question to a column.</li>
<li><b>No ownership.</b> Definitions drift unless a named steward approves changes.</li>
<li><b>Lineage at table level only.</b> Audits need column level.</li>
</ul>`,
  examples: [
    {
      title: 'Designing the metadata record for one measure',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>Write the metadata record you would store for the measure <code>net_revenue</code> so that an auditor and an analyst can both use it without asking anyone.</p>',
      solution: '<ol class="steps"><li><b>Business definition:</b> revenue recognised after discounts, cancellations and returns, excluding tax.</li><li><b>Formula:</b> gross_amount − discount_amt − return_amt − tax_amt, computed at the fact grain (order line).</li><li><b>Grain and additivity:</b> additive across product, store, customer and time.</li><li><b>Source lineage:</b> pos_sales.amount → stg_sales.gross → fact_sales.net_amount → KPI "net revenue".</li><li><b>Quality rules:</b> net_revenue ≥ 0; monthly sum must reconcile with the finance ledger within 0.1%.</li><li><b>Owner and steward:</b> finance analytics (owner), revenue accounting (steward), reviewed quarterly.</li><li><b>Classification:</b> internal; no personal data.</li><li><b>Refresh:</b> hourly, partitioned by date; last successful load timestamp exposed.</li></ol><p><b>Interpretation.</b> Eight fields turn a column name into a governed asset. Every measure in a warehouse should have an equivalent record.</p>'
    }
  ],
  mcq: [
    { q: 'Business metadata primarily contains:', options: ['Index definitions', 'Agreed definitions, calculations and ownership of data', 'Query execution plans', 'Server configuration'], a: 1, exp: 'Business metadata is semantic: definitions, formulas, hierarchies and stewardship, aimed at analysts and auditors.', level: 'basic' },
    { q: 'Reading a lineage graph from report back to source column is called:', options: ['Impact analysis', 'Provenance', 'Profiling', 'Reconciliation'], a: 1, exp: 'Backward traversal establishes provenance; forward traversal from a source change is impact analysis.', level: 'intermediate' },
    { q: 'Which is a direct consequence of missing column-level lineage?', options: ['Slower ETL', 'A source change silently breaks downstream reports', 'Higher storage cost', 'Loss of referential integrity'], a: 1, exp: 'Without column-level lineage you cannot see which reports depend on a column before changing it.', level: 'intermediate' },
    { q: 'Metadata is best captured:', options: ['Manually in a wiki after go-live', 'Automatically by the pipeline and enriched by stewards', 'Only by the BI tool', 'In the source systems'], a: 1, exp: 'Automation keeps it accurate; steward enrichment adds the business meaning machines cannot infer.', level: 'intermediate' }
  ],
  short: [
    { q: 'Distinguish technical, business and operational metadata with one example each.', a: '<p><b>Technical:</b> the column <code>net_amount numeric(12,2)</code> in <code>fact_sales</code>, its source mapping and the ETL job that populates it. <b>Business:</b> the definition "net revenue = gross − discount − returns − tax", its owner and its hierarchy. <b>Operational:</b> the row count loaded at 02:14, the job duration, the failure log and the query counts by user.</p>' },
    { q: 'How does metadata support regulatory audit?', a: '<p>It provides provenance: for any reported figure, a path from the report field back through aggregates, facts and transformations to a named source column and a versioned rule. It also records who changed a definition and when, and which data is personal and how it is masked — the questions an auditor actually asks.</p>' }
  ],
  long: [
    { q: 'What is metadata? Explain its types, its role in a data warehouse, and how you would implement a metadata repository that supports lineage and impact analysis.', a: '<p><b>Definition.</b> Metadata is data about data — structure, meaning, origin, transformation, ownership, usage and quality of warehouse content.</p><p><b>Types.</b> Technical metadata describes structure and movement (tables, columns, types, keys, mappings, job definitions, schedules). Business metadata describes meaning (definitions, formulas, hierarchies, synonyms, owners, quality rules). Operational metadata describes behaviour (load times, row counts, failures, freshness, query and access logs).</p><p><b>Role.</b> Metadata is what makes the warehouse usable and trustworthy: self-service users find the right field with the right definition; auditors trace figures to sources; engineers assess the blast radius of a change; security teams apply masking by classification; operations alert on freshness; finance attributes compute cost by workload.</p><p><b>Implementation.</b> (1) Emit metadata automatically from the pipeline: every job writes source-to-target mappings and column-level lineage events to a central store as part of its run. (2) Model the repository as nodes (tables, columns, jobs, reports, KPIs) and edges (derives-from, populates, consumes), so lineage is a graph query in both directions. (3) Capture business definitions in a glossary keyed to the same column identifiers, with a named steward and a review date. (4) Record operational facts per run — start, end, rows, status, error — so freshness and reliability are queryable. (5) Expose a catalogue UI with search, definitions, sample data and lineage diagrams; add impact-analysis warnings when a user edits a definition. (6) Govern it: change approval for definitions, versioning of rules, and periodic reconciliation of the catalogue against the actual schema.</p><p><b>Verification.</b> Pick ten reported KPIs and confirm each resolves to a source column and a rule version without human help; pick three source columns and confirm the catalogue lists every downstream report.</p><p><b>Limitation.</b> Lineage from hand-written SQL in BI tools is hard to capture automatically; either standardise on a semantic layer or accept manual registration for those reports.</p>' }
  ]
},

{
  id: 'u1-reporting', unit: 1, num: '1.8',
  title: 'Reporting, Query Tools and Applications',
  subtopics: ['Report types', 'Query tools and the semantic layer', 'Materialised views and aggregates', 'Applications of warehouse data'],
  summary: 'How warehouse data reaches decisions: report classes, the semantic layer, pre-aggregation, and the applications that consume them.',
  body: `
<h2 id="classes">Classes of reporting</h2>
<div class="table-wrap"><table>
<thead><tr><th>Class</th><th>Description</th><th>Latency need</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Standard / static</td><td>Fixed layout, scheduled distribution</td><td>Daily or weekly</td><td>Daily sales summary emailed at 7 a.m.</td></tr>
<tr><td>Ad hoc query</td><td>Analyst writes the question at the moment</td><td>Minutes</td><td>"Revenue by category for stores opened after 2023"</td></tr>
<tr><td>Cube / OLAP</td><td>Pre-aggregated, interactive slicing</td><td>Seconds</td><td>Drag region and quarter into a pivot</td></tr>
<tr><td>Dashboard</td><td>Curated KPIs with trends and targets</td><td>Near real time to daily</td><td>Churn, NPS, fulfilment time</td></tr>
<tr><td>Exception / alert</td><td>Fires when a threshold is crossed</td><td>Minutes</td><td>Stock-out risk in 24 hours</td></tr>
<tr><td>Embedded analytics</td><td>Report or score served inside an operational app</td><td>Milliseconds</td><td>Credit limit shown to a loan officer</td></tr>
</tbody></table></div>

<h2 id="tools">Query tools and the semantic layer</h2>
<p>Three layers of tooling, from most flexible to most governed:</p>
<ol>
<li><b>SQL client</b> — maximum flexibility, no governance. Fine for analysts; dangerous as the only path, because every analyst re-implements "revenue".</li>
<li><b>Semantic layer / BI model</b> — dimensions, measures, joins and filters defined once; tools generate SQL from it. This is where definitions are enforced and where row-level security is applied.</li>
<li><b>Curated dashboards and apps</b> — no SQL exposed; the business consumes agreed KPIs.</li>
</ol>
<div class="note"><span class="label">Why the semantic layer matters</span>The warehouse makes data consistent in storage; the semantic layer makes it consistent in <em>use</em>. Without it, two dashboards on the same table can still disagree.</div>

<h2 id="perf">Making queries fast: three techniques</h2>
<h3>1. Materialised views</h3>
<p>Precompute an expensive aggregate and refresh it on a schedule. PostgreSQL supports <code>REFRESH MATERIALIZED VIEW</code> (and <code>CONCURRENTLY</code> with a unique index, avoiding read locks).</p>
<pre><code>CREATE MATERIALIZED VIEW mv_monthly_category_revenue AS
SELECT d.year_no, d.month_no, p.category,
       SUM(f.net_amount) AS revenue,
       COUNT(*)          AS line_count
FROM   fact_sales f
JOIN   dim_date d    USING (date_key)
JOIN   dim_product p USING (product_key)
GROUP  BY d.year_no, d.month_no, p.category;

CREATE UNIQUE INDEX ON mv_monthly_category_revenue (year_no, month_no, category);
REFRESH MATERIALIZED VIEW CONCURRENTLY mv_monthly_category_revenue;</code></pre>
<h3>2. Aggregate (summary) tables</h3>
<p>Physical tables at a coarser grain, loaded by ETL. The BI tool routes a query to the aggregate when it can satisfy it — "aggregate navigation".</p>
<h3>3. Partitioning and columnar storage</h3>
<p>Partition facts by date so a query for one quarter reads one partition. Columnar formats read only the columns referenced, which is why analytical scans are an order of magnitude cheaper than in a row store.</p>

<h2 id="sql">A reporting query with subtotals</h2>
<pre><code>-- Revenue by region and quarter, with a region subtotal and a grand total
SELECT COALESCE(r.region, 'ALL REGIONS') AS region,
       COALESCE(CAST(d.quarter_no AS text), 'ALL QUARTERS') AS quarter,
       SUM(f.net_amount) AS revenue
FROM   fact_sales f
JOIN   dim_store s USING (store_key)
JOIN   dim_region r USING (region_key)
JOIN   dim_date  d USING (date_key)
WHERE  d.year_no = 2026
GROUP  BY ROLLUP (r.region, d.quarter_no)
ORDER  BY r.region NULLS LAST, d.quarter_no NULLS LAST;</code></pre>
<p><code>ROLLUP</code> produces the detail rows plus a subtotal per region plus the grand total in a single pass. <code>GROUPING SETS</code> and <code>CUBE</code> are the variants: <code>CUBE</code> gives every combination of the listed columns, <code>GROUPING SETS</code> gives exactly the sets you list. PostgreSQL, SQL Server, Oracle and BigQuery all support <code>ROLLUP</code>; MySQL uses <code>WITH ROLLUP</code> after <code>GROUP BY</code>.</p>

<h2 id="apps">Applications that consume warehouse data</h2>
<div class="grid g2">
<div class="card card-pad"><h4 style="margin-top:0">Commercial</h4><ul style="margin-bottom:0"><li>Sales and margin analysis by product, channel and region</li><li>Customer segmentation and lifetime value</li><li>Campaign response and promotion lift</li><li>Inventory ageing and stock-out risk</li><li>Pricing and discount effectiveness</li></ul></div>
<div class="card card-pad"><h4 style="margin-top:0">Operational and strategic</h4><ul style="margin-bottom:0"><li>Balanced scorecard and KPI tracking</li><li>Fraud and anomaly monitoring</li><li>Capacity and workforce planning</li><li>Regulatory and statutory reporting</li><li>Supply-chain and logistics performance</li></ul></div>
</div>

<div class="industry"><span class="label">Industry: telecom</span>A monthly revenue report is a materialised aggregate; the churn dashboard reads a daily model score table; the retention campaign list is an embedded analytics output refreshed hourly. Three latency requirements, one warehouse, different pre-aggregation strategies.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Reporting directly from base tables for every dashboard.</b> Cost grows with users; pre-aggregate what is queried repeatedly.</li>
<li><b>Stale materialised views.</b> Refresh must be scheduled and monitored, or numbers drift silently.</li>
<li><b>No semantic layer.</b> Definitions proliferate in SQL snippets across teams.</li>
<li><b>Too many KPIs.</b> A dashboard with 40 metrics is a data dump; decisions need a few.</li>
</ul>`,
  examples: [
    {
      title: 'Choosing between live query, materialised view and aggregate table',
      type: 'conceptual', difficulty: 'intermediate',
      problem: '<p>A warehouse serves three queries: (a) a dashboard tile refreshed every 5 minutes by 200 users; (b) a monthly statutory report run once; (c) an ad hoc exploration by 3 analysts. Recommend an implementation for each and justify.</p>',
      solution: '<ol class="steps"><li><b>(a) Dashboard tile.</b> Materialised aggregate at the exact grain of the tile, refreshed every 5 minutes (concurrently), or a streaming aggregate table. Cost of computation is paid once per refresh rather than 200 times. Add a cache in the BI layer for repeated identical requests.</li><li><b>(b) Monthly statutory report.</b> Direct query against detail tables. Run once, must be traceable to detail for audit, so pre-aggregation adds risk without benefit. Snapshot the result for the record.</li><li><b>(c) Ad hoc exploration.</b> Direct SQL against detail through the semantic layer, with a compute quota. Pre-aggregating cannot anticipate the questions; governance comes from the semantic layer, not from caching.</li><li><b>Rule of thumb.</b> Precompute when the same aggregation is requested many times; query detail when the request is rare or must be auditable.</li></ol><p><b>Interpretation.</b> The decision variable is (requests × cost per request) versus (refresh cost + staleness risk).</p>'
    }
  ],
  mcq: [
    { q: 'A materialised view is best described as:', options: ['A saved SQL statement only', 'A stored result set refreshed on a schedule', 'An index on the fact table', 'A synonym for a dashboard'], a: 1, exp: 'A materialised view stores the computed rows; a plain view stores only the query text.', level: 'basic' },
    { q: 'The semantic layer in a BI stack exists mainly to:', options: ['Compress data', 'Define dimensions, measures and security once so all tools agree', 'Replace the warehouse', 'Schedule ETL'], a: 1, exp: 'It enforces consistent definitions and access rules across front-end tools.', level: 'intermediate' },
    { q: '<code>GROUP BY ROLLUP(region, quarter)</code> produces:', options: ['Only the detail rows', 'Detail rows plus region subtotals plus a grand total', 'Every possible combination of all columns', 'Only subtotals'], a: 1, exp: 'ROLLUP produces a hierarchy of subtotals; CUBE produces all combinations and GROUPING SETS exactly the listed sets.', level: 'intermediate' },
    { q: 'Which report class needs the lowest latency?', options: ['Monthly statutory report', 'Ad hoc exploration', 'Embedded analytics in a loan-approval screen', 'Weekly sales summary'], a: 2, exp: 'Embedded scoring sits in the transaction path and must answer in milliseconds.', level: 'basic' }
  ],
  short: [
    { q: 'When should you pre-aggregate rather than query detail?', a: '<p>When the same aggregation is requested many times by many users, the grain is predictable, and some staleness is acceptable. Pre-aggregation trades freshness and storage for query cost. Query detail directly when the request is rare, exploratory, or must be auditable to the row.</p>' },
    { q: 'Give two reasons a warehouse needs a semantic layer on top of a consistent dimensional model.', a: '<p>(1) Storage consistency does not guarantee consistent <em>definitions</em>: two analysts can still write two different "revenue" expressions against the same fact table. (2) Security and governance — row-level and column-level rules are defined once in the semantic layer instead of being re-implemented, and often forgotten, in each report.</p>' }
  ],
  long: [
    { q: 'Discuss the reporting and query tools layer of a data warehouse. Classify report types, explain the role of the semantic layer and pre-aggregation, and describe how you would design the reporting layer for a retail chain with 300 stores.', a: '<p><b>Report classes.</b> Standard scheduled reports (daily store sales), ad hoc queries by analysts, OLAP/cube analysis for interactive slicing, dashboards of curated KPIs, exception alerts (stock-out risk), and embedded analytics inside operational applications.</p><p><b>Semantic layer.</b> A governed model of dimensions, measures, joins, hierarchies and access rules that all front-end tools consume. It guarantees one definition of net revenue, applies row-level security by store or region, and lets users build queries without knowing the physical schema.</p><p><b>Pre-aggregation.</b> Materialised views and aggregate tables at the grains that are queried repeatedly (store × day, category × month, region × quarter). BI tools navigate to the aggregate automatically. Refresh is scheduled and monitored; a stale aggregate is worse than a slow query because it is confidently wrong.</p><p><b>Design for the retail chain.</b> (1) Identify consumers: store managers (daily store dashboard), regional managers (comparative dashboards, drill-down), category managers (product and promotion analysis), finance (monthly reconciliation and statutory reports), executives (scorecard). (2) Map each to a report class and a latency target. (3) Build aggregates for the store-daily and category-monthly grains; keep detail for audit and ad hoc. (4) Apply row-level security so a store manager sees only their store. (5) Standardise KPI definitions in the semantic layer with owners. (6) Provide a self-service path with a compute quota, and monitor the most expensive queries to decide what to pre-aggregate next.</p><p><b>Verification.</b> Reconcile dashboard totals with finance monthly totals; measure dashboard load time under 200 concurrent users; confirm that a store manager cannot see another store\'s rows.</p><p><b>Limitation.</b> Pre-aggregation cannot answer unanticipated questions; keep detail accessible and watch cost.</p>' }
  ]
},

{
  id: 'u1-olap', unit: 1, num: '1.9',
  title: 'OLAP and Multidimensional Data Analysis',
  subtopics: ['Data cube and cuboids', 'Roll-up, drill-down, slice, dice, pivot', 'MOLAP, ROLAP, HOLAP', 'OLAP versus OLAT', 'SQL support for cubes'],
  summary: 'OLAP is the analytical interface to a warehouse: a cube of measures indexed by dimensions, navigated by five operations.',
  body: `
<h2 id="cube">The data cube</h2>
<p>Arrange a measure — sales — along three axes: product, time and region. Each cell is an aggregate for one combination. That is a <b>data cube</b>; the name is historical, since n dimensions form an n-dimensional array, not necessarily three.</p>
<div class="def"><span class="label">Definitions</span><p><b>Base cuboid:</b> the finest aggregation, one cell per combination of dimension values. <b>Apex cuboid:</b> the grand total. <b>Cuboid:</b> any aggregation level obtained by dropping one or more dimensions. A full cube over n dimensions has 2<sup>n</sup> cuboids.</p></div>
<p>With four dimensions — product (2 values), time (4 quarters), region (2), customer segment (3) — the base cuboid has 2 × 4 × 2 × 3 = 48 cells and the full cube has 2<sup>4</sup> = 16 cuboids.</p>

<h2 id="ops">The five operations</h2>
<div class="table-wrap"><table>
<thead><tr><th>Operation</th><th>What it does</th><th>Sales example</th></tr></thead>
<tbody>
<tr><td><b>Roll-up</b></td><td>Aggregates along a hierarchy or drops a dimension</td><td>Quarter → year; or drop region to get product × time</td></tr>
<tr><td><b>Drill-down</b></td><td>The inverse: more detail along a hierarchy</td><td>Year → quarter → month; product → subcategory</td></tr>
<tr><td><b>Slice</b></td><td>Fixes one dimension to one value</td><td>region = 'North' leaves product × time</td></tr>
<tr><td><b>Dice</b></td><td>Selects a sub-cube by ranges on two or more dimensions</td><td>quarter ∈ {Q1, Q2} AND region = 'North'</td></tr>
<tr><td><b>Pivot</b></td><td>Rotates the axes (re-orientation, not aggregation)</td><td>Products become columns, regions become rows</td></tr>
</tbody></table></div>
<p>Two more terms appear in the literature: <b>drill-across</b> (querying two fact tables through shared dimensions) and <b>drill-through</b> (jumping from an aggregate cell to the underlying detail rows).</p>

<h2 id="worked">Worked cube arithmetic</h2>
<p>Take a small cube: two products (Laptop, Phone), four quarters, two regions, values in ₹ lakh.</p>
<div class="table-wrap"><table>
<thead><tr><th>Product</th><th>Q1 N</th><th>Q1 S</th><th>Q2 N</th><th>Q2 S</th><th>Q3 N</th><th>Q3 S</th><th>Q4 N</th><th>Q4 S</th></tr></thead>
<tbody>
<tr><td>Laptop</td><td class="num">120</td><td class="num">90</td><td class="num">140</td><td class="num">110</td><td class="num">150</td><td class="num">100</td><td class="num">180</td><td class="num">130</td></tr>
<tr><td>Phone</td><td class="num">200</td><td class="num">160</td><td class="num">210</td><td class="num">170</td><td class="num">230</td><td class="num">190</td><td class="num">260</td><td class="num">210</td></tr>
</tbody></table></div>
<ul>
<li><b>Roll-up over region:</b> Laptop Q1 = 120 + 90 = 210; Phone Q1 = 200 + 160 = 360.</li>
<li><b>Slice region = North:</b> Laptop total = 120 + 140 + 150 + 180 = 590; Phone = 200 + 210 + 230 + 260 = 900.</li>
<li><b>Dice Q1–Q2, North:</b> Laptop = 120 + 140 = 260; Phone = 200 + 210 = 410.</li>
<li><b>Grand total (apex):</b> 590 + 430 + 900 + 730 = 2,650. Check by summing all 16 cells: Laptop 1,020 + Phone 1,630 = 2,650 ✓.</li>
</ul>

<h2 id="models">MOLAP, ROLAP and HOLAP</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>MOLAP</th><th>ROLAP</th><th>HOLAP</th></tr></thead>
<tbody>
<tr><td>Storage</td><td>Proprietary multidimensional arrays</td><td>Relational star/snowflake</td><td>Hybrid: aggregates in MOLAP, detail in ROLAP</td></tr>
<tr><td>Query speed</td><td>Fastest for pre-computed cells</td><td>Good, depends on indexes and aggregates</td><td>Fast aggregates, flexible detail</td></tr>
<tr><td>Data volume limit</td><td>Limited by cube build time and memory</td><td>Scales to very large volumes</td><td>Scales</td></tr>
<tr><td>Freshness</td><td>Requires cube rebuild</td><td>Current as the tables</td><td>Mixed</td></tr>
<tr><td>Typical use</td><td>Small, dense cubes with fixed analysis</td><td>Large, sparse, frequently changing data</td><td>Large cubes with hot aggregates</td></tr>
</tbody></table></div>
<p><b>Sparsity</b> is the key trade-off: a 1,000 × 1,000 × 1,000 array has 10<sup>9</sup> cells but a retail chain may populate 1% of them. MOLAP engines compress sparse arrays; ROLAP simply stores the populated rows.</p>

<h2 id="sqlcube">Cubes in SQL</h2>
<pre><code>-- Every combination of product and region: CUBE
SELECT COALESCE(p.category, 'ALL') AS category,
       COALESCE(s.region,   'ALL') AS region,
       SUM(f.net_amount)           AS revenue
FROM   fact_sales f
JOIN   dim_product p USING (product_key)
JOIN   dim_store   s USING (store_key)
GROUP  BY CUBE (p.category, s.region)
ORDER  BY category, region;

-- Exactly the two groupings you want: GROUPING SETS
GROUP BY GROUPING SETS ((p.category), (s.region), ());</code></pre>
<p>These produce the cuboids without building a physical cube, which is why modern warehouses often implement OLAP as SQL over a star schema rather than as a separate MOLAP server.</p>

<div class="industry"><span class="label">Industry: FMCG</span>A distributor pre-builds monthly aggregates for the 400 dashboards that regional managers open every morning, and keeps detail for the ten analysts who drill into a stock-out. The aggregates are a materialised cube; the drill-through is a relational query — a HOLAP pattern without a specialist server.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Confusing pivot with roll-up.</b> Pivot changes orientation only; no aggregation happens.</li>
<li><b>Adding semi-additive measures across time in a cube.</b> Inventory totals become meaningless.</li>
<li><b>Assuming a cube is always faster.</b> A stale cube is confidently wrong; a well-indexed star can be faster for detail queries.</li>
<li><b>Ignoring sparsity.</b> Full materialisation of a sparse high-dimensional cube wastes enormous space.</li>
<li><b>Building every cuboid.</b> Materialise only the levels users actually query.</li>
</ul>`,
  lab: 'olap',
  examples: [
    {
      title: 'Counting cuboids and cells',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>A sales cube has dimensions: product with 3 levels (item → category → department), time with 4 levels (day → month → quarter → year), region with 2 levels (city → state), and channel with 1 level. (a) How many cuboids does a full cube have? (b) How many aggregate cells does the fully materialised cube contain if each dimension includes an "all" level? (c) If only roll-ups along complete hierarchies are materialised, how many cuboids are needed?</p>',
      solution: '<ol class="steps"><li><b>Dimensions n = 4</b> → full cube cuboids = 2<sup>4</sup> = 16, including the base and apex.</li><li><b>Levels per dimension including "all":</b> product 3+1 = 4, time 4+1 = 5, region 2+1 = 3, channel 1+1 = 2.</li><li><b>Cells</b> = 4 × 5 × 3 × 2 = 120 aggregate cells (one per level combination).</li><li><b>Hierarchy-only cuboids:</b> each dimension contributes (levels + 1) choices, but only monotone roll-ups are allowed, so the count is the product of level counts = 4 × 5 × 3 × 2 = 120 combinations, of which one is the base and one the apex.</li><li><b>Verification.</b> 2<sup>4</sup> = 16 ✓; 4 × 5 = 20, 20 × 3 = 60, 60 × 2 = 120 ✓.</li></ol><div class="ans"><b>Answer.</b> 16 cuboids in a full cube; 120 cells when hierarchies are materialised level by level; hierarchy-only roll-ups also need 120 level combinations.</div><p><b>Interpretation.</b> Full materialisation of arbitrary combinations (16 cuboids) is different from materialising every level of every hierarchy (120 cells). Real systems materialise a chosen subset, driven by query logs.</p>'
    },
    {
      title: 'Applying the five operations',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>Using the 2 × 4 × 2 cube in the topic, state the result of each operation and one business question it answers: (a) roll-up product, (b) drill-down Q2 to months, (c) slice region = South, (d) dice Q3–Q4 and region = South, (e) pivot with products as columns.</p>',
      solution: '<ol class="steps"><li><b>Roll-up over product:</b> total sales per quarter per region; Q1 North = 320, Q1 South = 250. Answers "how is the whole portfolio performing by region".</li><li><b>Drill-down Q2:</b> split 250 (Laptop N) into April, May, June, e.g. 80, 85, 85. Answers "which month drove the Q2 dip".</li><li><b>Slice South:</b> Laptop 430, Phone 730, total 1,160. Answers "what does the southern market buy".</li><li><b>Dice Q3–Q4, South:</b> Laptop 100 + 130 = 230, Phone 190 + 210 = 400, total 630. Answers "second-half southern performance".</li><li><b>Pivot:</b> rows become regions, columns become products, values unchanged. Answers "compare regions side by side by product".</li></ol><div class="ans">Each operation is a re-grouping of the same cells; none changes the grand total of 2,650.</div>'
    }
  ],
  mcq: [
    { q: 'How many cuboids does a full data cube with 5 dimensions have?', options: ['5', '10', '32', '25'], a: 2, exp: '2^5 = 32 cuboids, including the base cuboid and the apex.', level: 'basic' },
    { q: 'Which operation changes the orientation of a cube without aggregating?', options: ['Roll-up', 'Drill-down', 'Pivot', 'Slice'], a: 2, exp: 'Pivot rotates axes; roll-up and drill-down change aggregation level; slice fixes a dimension value.', level: 'basic' },
    { q: 'A slice operation produces:', options: ['A cube with one dimension fixed to a single value', 'A cube with one dimension removed by aggregation', 'Every combination of dimensions', 'The underlying detail rows'], a: 0, exp: 'Slice fixes one dimension value and leaves a lower-dimensional view; roll-up removes a dimension by aggregation.', level: 'intermediate' },
    { q: 'MOLAP is usually preferred over ROLAP when:', options: ['The data volume is enormous and sparse', 'The cube is small and dense with predictable queries', 'Data changes every minute', 'No pre-aggregation is possible'], a: 1, exp: 'MOLAP pre-computes dense cubes for fast fixed analysis; large sparse data favours ROLAP.', level: 'intermediate' }
  ],
  short: [
    { q: 'Distinguish slice from dice.', a: '<p>A <b>slice</b> fixes one dimension to a single value, reducing the dimensionality by one (region = "North" leaves product × time). A <b>dice</b> selects a sub-cube by specifying ranges on two or more dimensions (quarter in {Q1, Q2} and region = "North"), keeping the same number of dimensions but a smaller extent in each.</p>' },
    { q: 'Why is a data cube called a cube even when it has n dimensions?', a: '<p>The term is historical, from three-dimensional spreadsheet-style analysis. Mathematically it is an n-dimensional array (a hypercube) of aggregated measures indexed by dimension members; the visual metaphor persists because three dimensions — often product, time and geography — are the common analytical case.</p>' }
  ],
  long: [
    { q: 'Explain OLAP and multidimensional data analysis. Define a data cube, describe the five OLAP operations with examples, compare MOLAP, ROLAP and HOLAP, and explain how SQL supports cube computation.', a: '<p><b>OLAP.</b> Online analytical processing is interactive, fast, multidimensional analysis of aggregated warehouse data, characterised by read-only, complex queries over history and by the ability to navigate aggregation levels without waiting.</p><p><b>Data cube.</b> Measures arranged along dimensions; the base cuboid is the finest level, the apex the grand total, and any aggregation obtained by dropping dimensions is a cuboid. A full cube over n dimensions has 2<sup>n</sup> cuboids.</p><p><b>Operations.</b> Roll-up aggregates along a hierarchy or drops a dimension (quarter to year). Drill-down is its inverse (year to quarter to month). Slice fixes one dimension to one value. Dice selects a sub-cube by ranges on two or more dimensions. Pivot rotates the axes without aggregating. Drill-through and drill-across extend this to detail rows and to other fact tables.</p><p><b>Implementation.</b> MOLAP stores pre-computed arrays, fastest for small dense cubes but requires rebuilds. ROLAP computes from relational star schemas, scaling to large sparse data at some cost in speed. HOLAP stores hot aggregates multidimensionally and keeps detail relationally.</p><p><b>SQL support.</b> <code>GROUP BY ROLLUP(a,b)</code> gives the hierarchy of subtotals, <code>CUBE(a,b)</code> gives every combination, and <code>GROUPING SETS</code> gives exactly the listed groupings; <code>GROUPING()</code> distinguishes a genuine null from a subtotal null. This means a warehouse can offer OLAP semantics without a separate MOLAP server, which is the dominant modern approach.</p><p><b>Design cautions.</b> Do not materialise every cuboid — sparsity makes it wasteful; do not sum semi-additive measures across time; and remember that a stale cube is confidently wrong.</p>' }
  ]
}

);
