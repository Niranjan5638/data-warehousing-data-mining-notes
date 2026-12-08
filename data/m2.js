/* Module 2 — Data Mining, Preprocessing and Association Rules */
window.DWDM.topics = window.DWDM.topics || [];
window.DWDM.topics.push(

{
  id: 'u2-intro', unit: 2, num: '2.1',
  title: 'Data Mining: Concepts, the KDD Process and Functionalities',
  subtopics: ['Data mining in the KDD process', 'Mining functionalities', 'Interestingness', 'Major issues in mining'],
  summary: 'What mining is, where it sits in knowledge discovery, and the six kinds of knowledge it can produce.',
  body: `
<h2 id="def">Definition and position</h2>
<div class="def"><span class="label">Definition</span><p>Data mining is the process of discovering interesting, previously unknown, potentially useful and ultimately understandable patterns from large volumes of data.</p></div>
<p>It is one step — the central one — of <b>knowledge discovery in databases (KDD)</b>. Mining is not the whole process: raw data must first be cleaned, integrated, selected and transformed, and the patterns found must be evaluated and presented.</p>

<h2 id="kdd">The KDD process</h2>
<figure>
<svg viewBox="0 0 800 150" role="img" aria-label="Seven-step KDD pipeline from raw data to knowledge">
<defs><marker id="a5" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#8794b8"/></marker></defs>
<g font-size="10.4" fill="#1b2540" text-anchor="middle">
<rect x="6" y="46" width="104" height="56" rx="8" fill="#eef2f9" stroke="#cfd7e8"/><text x="58" y="70" font-weight="600">1 Data</text><text x="58" y="86" fill="#5b6785">sources</text>
<rect x="122" y="46" width="104" height="56" rx="8" fill="#fff" stroke="#c7d0e3"/><text x="174" y="70" font-weight="600">2 Clean</text><text x="174" y="86" fill="#5b6785">remove noise</text>
<rect x="238" y="46" width="104" height="56" rx="8" fill="#fff" stroke="#c7d0e3"/><text x="290" y="70" font-weight="600">3 Integrate</text><text x="290" y="86" fill="#5b6785">combine sources</text>
<rect x="354" y="46" width="104" height="56" rx="8" fill="#fff" stroke="#c7d0e3"/><text x="406" y="70" font-weight="600">4 Select</text><text x="406" y="86" fill="#5b6785">relevant data</text>
<rect x="470" y="46" width="104" height="56" rx="8" fill="#f2fbf9" stroke="#0d8b7d"/><text x="522" y="70" font-weight="600">5 Mine</text><text x="522" y="86" fill="#0a6d61">patterns</text>
<rect x="586" y="46" width="104" height="56" rx="8" fill="#fff" stroke="#c7d0e3"/><text x="638" y="70" font-weight="600">6 Evaluate</text><text x="638" y="86" fill="#5b6785">interestingness</text>
<rect x="702" y="46" width="92" height="56" rx="8" fill="#f4f6ff" stroke="#3f4fd8"/><text x="748" y="70" font-weight="600">7 Knowledge</text><text x="748" y="86" fill="#3f4fd8">present/use</text>
</g>
<line x1="110" y1="74" x2="120" y2="74" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a5)"/>
<line x1="226" y1="74" x2="236" y2="74" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a5)"/>
<line x1="342" y1="74" x2="352" y2="74" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a5)"/>
<line x1="458" y1="74" x2="468" y2="74" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a5)"/>
<line x1="574" y1="74" x2="584" y2="74" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a5)"/>
<line x1="690" y1="74" x2="700" y2="74" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a5)"/>
<text x="400" y="132" text-anchor="middle" font-size="11" fill="#5b6785">Step 5 is data mining. Steps 1–4 usually take more effort than step 5.</text>
</svg>
<figcaption>Figure 2.1 — KDD. Data preparation dominates effort; mining is the visible tip.</figcaption>
</figure>

<h2 id="functionalities">Mining functionalities: what can be discovered</h2>
<div class="table-wrap"><table>
<thead><tr><th>Functionality</th><th>Produces</th><th>Course unit</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Class description (characterisation and discrimination)</td><td>Summaries of a class versus contrasting classes</td><td>2 (descriptive)</td><td>Profile of high-value customers versus churners</td></tr>
<tr><td>Association analysis</td><td>Rules X → Y with support and confidence</td><td>2</td><td>Bread and milk bought together</td></tr>
<tr><td>Classification</td><td>A model mapping attributes to a label</td><td>3</td><td>Loan applicant: default or not</td></tr>
<tr><td>Prediction</td><td>A continuous value or a future state</td><td>3</td><td>Next quarter demand</td></tr>
<tr><td>Cluster analysis</td><td>Groups of similar objects without labels</td><td>4</td><td>Customer segments</td></tr>
<tr><td>Outlier analysis</td><td>Objects that do not fit any pattern</td><td>4</td><td>Fraudulent transaction</td></tr>
<tr><td>Evolution analysis</td><td>Trends and periodicities over time</td><td>3, 5</td><td>Rising complaint volume by region</td></tr>
</tbody></table></div>
<p>Two families: <b>descriptive</b> mining characterises the data (associations, clusters, summaries) and <b>predictive</b> mining builds a model to predict (classification, regression).</p>

<h2 id="interesting">Interestingness: the filter that makes mining useful</h2>
<p>A pattern is <b>interesting</b> if it is non-trivial, implicit, previously unknown and potentially useful. Two objective measures dominate this course: <b>support</b> (how often) and <b>confidence</b> (how reliable). Subjective measures involve novelty, actionability and surprise to a particular user — which is why a rule a domain expert already knows is uninteresting even if statistically strong.</p>
<div class="warn"><span class="label">Why interestingness matters</span>A database with 1,000 items has about 10<sup>9</sup> possible pairs. Without thresholds, mining returns an unusable flood. Objective pruning (support) plus a correlation check (lift) is the minimum discipline.</div>

<h2 id="issues">Major issues in data mining</h2>
<ul>
<li><b>Efficiency and scalability</b> — algorithms must be linear-ish in the number of rows, not exponential in the number of items.</li>
<li><b>Data quality and heterogeneity</b> — mining inherits every defect of its input.</li>
<li><b>Pattern evaluation</b> — separating genuine structure from coincidence (multiple-comparison problem).</li>
<li><b>Privacy and ethics</b> — the patterns may reveal individuals; aggregation and consent matter.</li>
<li><b>Interpretability</b> — a model that cannot be explained will not be deployed in regulated domains.</li>
<li><b>Incremental and stream data</b> — models must update without full retraining.</li>
</ul>

<div class="industry"><span class="label">Industry: retail</span>A supermarket runs association analysis on 4 crore baskets to find 30,000 rules at 0.1% support. Merchandising can act on perhaps 200 of them, so ranking by lift and by rupee impact — not by confidence alone — is what turns mining output into a planogram change.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Calling the whole project "data mining".</b> Cleaning and integration are separate, larger steps.</li>
<li><b>Reporting patterns without support.</b> An anecdote is not a pattern.</li>
<li><b>Ignoring the multiple-comparison problem.</b> Testing 10<sup>6</sup> hypotheses at 5% yields 50,000 false positives by construction.</li>
<li><b>Assuming mining output is causal.</b> It is associational.</li>
</ul>`,
  examples: [
    {
      title: 'Mapping business questions to mining functionalities',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>For each question, name the mining functionality and say whether it is descriptive or predictive: (a) Which products are bought together? (b) Will this customer repay the loan? (c) How many customer groups exist? (d) What will next month\'s demand be? (e) Which transactions look unlike anything seen before? (f) Describe typical high-value customers.</p>',
      solution: '<ol class="steps"><li>(a) Association analysis — descriptive.</li><li>(b) Classification — predictive.</li><li>(c) Cluster analysis — descriptive.</li><li>(d) Prediction/regression — predictive.</li><li>(e) Outlier analysis — descriptive (identifies anomalies).</li><li>(f) Class characterisation/description — descriptive.</li></ol><p><b>Interpretation.</b> Descriptive tasks produce insight for humans; predictive tasks produce a model that scores new records. Both consume the same preprocessed data.</p>'
    }
  ],
  mcq: [
    { q: 'In the KDD process, data mining is:', options: ['The first step', 'One step, after preprocessing and before pattern evaluation', 'The same as data cleaning', 'The final step'], a: 1, exp: 'Mining sits in the middle: after cleaning, integration, selection and transformation; before evaluation and presentation.', level: 'basic' },
    { q: 'Which functionality is predictive?', options: ['Association analysis', 'Clustering', 'Classification', 'Outlier analysis'], a: 2, exp: 'Classification builds a model to predict a label for unseen records; the others describe existing data.', level: 'basic' },
    { q: 'An objective measure of pattern interestingness used throughout this course is:', options: ['Surprise', 'Actionability', 'Support', 'Novelty'], a: 2, exp: 'Support and confidence are objective; surprise, novelty and actionability are subjective.', level: 'basic' },
    { q: 'Testing a million candidate rules at a 5% significance level without correction mainly risks:', options: ['Too few rules', 'Many false positives', 'Slower execution', 'Loss of support values'], a: 1, exp: 'This is the multiple-comparison problem: roughly 50,000 patterns would appear significant by chance alone.', level: 'intermediate' }
  ],
  short: [
    { q: 'List the steps of the KDD process and state the output of each.', a: '<p>(1) Data selection — target data. (2) Cleaning — data without noise or missing values. (3) Integration — combined, conformed data. (4) Transformation/reduction — a compact, mining-ready data set. (5) Data mining — patterns or a model. (6) Pattern evaluation — the interesting subset. (7) Knowledge presentation — visualisation and documentation for a decision.</p>' },
    { q: 'Why is interestingness a necessary filter?', a: '<p>Because the space of candidate patterns is combinatorially enormous — with n items there are 2<sup>n</sup> itemsets — and most are trivial or coincidental. Without objective thresholds (support, confidence) and a correlation check (lift), mining returns thousands of unactionable or spurious rules, and users stop trusting the output.</p>' }
  ],
  long: [
    { q: 'Explain the KDD process in detail and describe the mining functionalities with one example each. State why data preparation consumes most of the effort.', a: '<p><b>KDD.</b> Knowledge discovery in databases is the end-to-end process of turning raw data into actionable knowledge: selection, cleaning, integration, transformation/reduction, mining, evaluation and presentation. Each step has a defined output and each can fail independently.</p><p><b>Functionalities.</b> Class description summarises a target class (profile of defaulters). Association analysis finds co-occurrence rules (products bought together). Classification assigns labels (credit risk). Prediction estimates continuous values (demand). Clustering groups unlabelled objects (segments). Outlier analysis isolates anomalies (fraud). Evolution analysis finds trends over time (rising returns).</p><p><b>Why preparation dominates.</b> Real data is incomplete, noisy and inconsistent; sources disagree on codes and keys; the relevant attributes must be derived; and volumes must be reduced to fit memory and time. In practice cleaning, integration and transformation consume 60–80% of project effort, and every defect left in the data becomes a defect in the model — garbage in, garbage out, at scale.</p><p><b>Evaluation.</b> Patterns must be filtered for objective interestingness (support, confidence, correlation) and for subjective usefulness; a statistically strong rule that a merchandiser already knows is not knowledge.</p><p><b>Conclusion.</b> Mining is a small, visible step in a large pipeline; its quality is bounded by the steps before it and its usefulness by the evaluation after it.</p>' }
  ]
},

{
  id: 'u2-architecture', unit: 2, num: '2.2',
  title: 'Architecture of a Data Mining System and Classification of Mining Systems',
  subtopics: ['Four architectural components', 'Coupling with a database or warehouse', 'Classification by data, knowledge, technique and application'],
  summary: 'The standard block diagram of a mining system, how tightly it couples to a database, and the four axes along which mining systems are classified.',
  body: `
<h2 id="arch">The architecture</h2>
<figure>
<svg viewBox="0 0 780 300" role="img" aria-label="Data mining system architecture with database, data warehouse server, knowledge base, mining engine, evaluation and user interface">
<defs><marker id="a6" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#8794b8"/></marker></defs>
<rect x="14" y="30" width="170" height="72" rx="9" fill="#eef2f9" stroke="#cfd7e8"/>
<text x="99" y="56" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Database / data warehouse</text>
<text x="99" y="74" text-anchor="middle" font-size="10.4" fill="#5b6785">cleaned, integrated data</text>
<rect x="14" y="120" width="170" height="66" rx="9" fill="#eef2f9" stroke="#cfd7e8"/>
<text x="99" y="146" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">DB / DW server</text>
<text x="99" y="164" text-anchor="middle" font-size="10.4" fill="#5b6785">query, index, aggregate</text>
<rect x="14" y="204" width="170" height="72" rx="9" fill="#eef2f9" stroke="#cfd7e8"/>
<text x="99" y="230" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Knowledge base</text>
<text x="99" y="248" text-anchor="middle" font-size="10.4" fill="#5b6785">domain rules, hierarchies</text>

<rect x="256" y="96" width="200" height="120" rx="10" fill="#f2fbf9" stroke="#0d8b7d" stroke-width="2"/>
<text x="356" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#0b3f39">Data mining engine</text>
<text x="356" y="146" text-anchor="middle" font-size="10.6" fill="#0a6d61">characterisation</text>
<text x="356" y="162" text-anchor="middle" font-size="10.6" fill="#0a6d61">association · classification</text>
<text x="356" y="178" text-anchor="middle" font-size="10.6" fill="#0a6d61">clustering · outlier</text>
<text x="356" y="194" text-anchor="middle" font-size="10.6" fill="#0a6d61">evolution analysis</text>

<rect x="500" y="96" width="130" height="120" rx="10" fill="#fff" stroke="#3f4fd8"/>
<text x="565" y="130" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">Pattern</text>
<text x="565" y="148" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">evaluation</text>
<text x="565" y="170" text-anchor="middle" font-size="10.4" fill="#3f4fd8">interestingness</text>
<text x="565" y="186" text-anchor="middle" font-size="10.4" fill="#3f4fd8">filtering</text>

<rect x="656" y="96" width="110" height="120" rx="10" fill="#f4f6ff" stroke="#3f4fd8"/>
<text x="711" y="130" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">User</text>
<text x="711" y="148" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">interface</text>
<text x="711" y="172" text-anchor="middle" font-size="10.4" fill="#3f4fd8">query, visualise</text>

<line x1="184" y1="66" x2="254" y2="120" stroke="#8794b8" stroke-width="1.8" marker-end="url(#a6)"/>
<line x1="184" y1="153" x2="254" y2="153" stroke="#8794b8" stroke-width="1.8" marker-end="url(#a6)"/>
<line x1="184" y1="240" x2="254" y2="196" stroke="#8794b8" stroke-width="1.8" marker-end="url(#a6)"/>
<line x1="456" y1="156" x2="498" y2="156" stroke="#8794b8" stroke-width="1.8" marker-end="url(#a6)"/>
<line x1="630" y1="156" x2="654" y2="156" stroke="#8794b8" stroke-width="1.8" marker-end="url(#a6)"/>
</svg>
<figcaption>Figure 2.2 — Components: data source and server, knowledge base, mining engine, pattern evaluation, user interface.</figcaption>
</figure>
<ol>
<li><b>Database, data warehouse or other repository</b> — the data to be mined, ideally already cleaned and integrated.</li>
<li><b>Database or warehouse server</b> — responsible for fetching the relevant data efficiently: indexes, materialised aggregates, SQL pushdown.</li>
<li><b>Knowledge base</b> — domain knowledge: concept hierarchies, constraints, thresholds, prior rules. It is what allows a system to generalise (city → state) and to prune (only rules involving promoted items).</li>
<li><b>Data mining engine</b> — the set of algorithms implementing the functionalities.</li>
<li><b>Pattern evaluation module</b> — computes interestingness and filters; without it the engine returns noise.</li>
<li><b>User interface</b> — lets the user specify the task, thresholds and constraints, and view results as rules, trees, clusters or charts.</li>
</ol>

<h2 id="coupling">Coupling with the data source</h2>
<div class="table-wrap"><table>
<thead><tr><th>Mode</th><th>Description</th><th>Advantages</th><th>Limits</th></tr></thead>
<tbody>
<tr><td>No coupling</td><td>Data exported to a file; system mines offline</td><td>Simple, no source impact</td><td>Stale data, no pushdown, manual work</td></tr>
<tr><td>Loose coupling</td><td>Fetch into memory, mine there</td><td>Uses any source; easy to build</td><td>Memory-bound; no query optimisation</td></tr>
<tr><td>Semi-tight coupling</td><td>Some primitives (sort, aggregate, index) provided by the DB server</td><td>Better performance</td><td>Requires server extensions</td></tr>
<tr><td>Tight coupling</td><td>Mining primitives implemented inside the DBMS; queries and mining unified</td><td>Best performance, no data movement</td><td>Complex; tied to one engine</td></tr>
</tbody></table></div>
<p>Modern practice: push computation to the warehouse (SQL-based mining, user-defined functions, or libraries on the warehouse's distributed engine) — effectively semi-tight to tight coupling.</p>

<h2 id="classify">Classification of data mining systems</h2>
<h3>By the kind of data mined</h3>
<p>Relational, transactional, object-relational, spatial, temporal/time-series, text, multimedia, web, graph/network, stream.</p>
<h3>By the kind of knowledge discovered</h3>
<p>Characterisation, discrimination, association, classification, prediction, clustering, outlier, evolution. This axis maps directly onto the functionalities in topic 2.1.</p>
<h3>By the technique used</h3>
<p>Database-oriented (SQL, OLAP), machine learning (decision trees, SVM, neural networks, Bayesian), statistical (regression, hypothesis testing), information retrieval, visualisation-based, pattern-recognition.</p>
<h3>By the application adapted to</h3>
<p>Finance, telecom, retail, healthcare, bioinformatics, intrusion detection, web analytics. Application-specific systems add domain knowledge, constraints and presentation conventions.</p>
<div class="note"><span class="label">Exam tip</span>When asked to "classify data mining systems", give the four axes with two or three examples under each. Do not confuse this with "mining functionalities", which is only the second axis.</div>

<div class="industry"><span class="label">Industry</span>A fraud system is classified as: relational plus stream data; classification and outlier knowledge; machine-learning and rule-based techniques; finance application. That description tells you the architecture it needs — low-latency scoring, rule storage for audit, and a feedback loop for retraining.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Omitting the pattern evaluation module.</b> The diagram is incomplete without it, and so is the system.</li>
<li><b>Treating the knowledge base as optional.</b> Concept hierarchies and constraints are what make generalisation possible.</li>
<li><b>Listing functionalities when asked for classification axes.</b></li>
<li><b>Claiming tight coupling is always better.</b> It ties you to one engine; loose coupling is often the pragmatic choice.</li>
</ul>`,
  examples: [
    {
      title: 'Choosing a coupling mode',
      type: 'conceptual', difficulty: 'intermediate',
      problem: '<p>A bank wants to mine 3 TB of transaction data held in a cloud warehouse, with nightly model refreshes and no data export allowed by policy. Recommend a coupling mode and justify it; state one limitation.</p>',
      solution: '<ol class="steps"><li><b>Constraint:</b> no data export rules out no-coupling and loose coupling.</li><li><b>Volume:</b> 3 TB will not fit in a single machine\'s memory, so mining must run where the data is.</li><li><b>Cadence:</b> nightly refresh favours pushing computation into the warehouse engine rather than copying.</li><li><b>Recommendation:</b> tight or semi-tight coupling — run the algorithm inside the warehouse using SQL aggregations, user-defined functions or the platform\'s distributed ML library, reading only aggregated intermediate results into the client.</li><li><b>Limitation:</b> the mining code becomes tied to that warehouse dialect, and iterative algorithms that need many passes over detail data can be expensive in compute cost.</li></ol><p><b>Interpretation.</b> Coupling is chosen by data volume, policy and cadence — not by preference.</p>'
    }
  ],
  mcq: [
    { q: 'Which component filters patterns by interestingness?', options: ['Mining engine', 'Pattern evaluation module', 'Knowledge base', 'DB server'], a: 1, exp: 'The evaluation module applies thresholds and measures to the engine\'s output.', level: 'basic' },
    { q: 'The knowledge base in a mining system supplies:', options: ['Raw data', 'Domain knowledge such as concept hierarchies and constraints', 'Query plans', 'Hardware configuration'], a: 1, exp: 'Hierarchies, constraints and prior rules let the system generalise and prune.', level: 'basic' },
    { q: 'Loose coupling means:', options: ['Mining primitives are built into the DBMS', 'Data is fetched into memory and mined there', 'No data is used', 'Only streaming data is mined'], a: 1, exp: 'Loose coupling fetches data from the source into the mining process; tight coupling implements mining inside the DBMS.', level: 'intermediate' },
    { q: 'Classifying a system as "spatial, association, statistical, telecom" covers which axes?', options: ['Data, knowledge, technique, application', 'Technique, data, application, knowledge', 'Application, technique, knowledge, data', 'Only data and application'], a: 0, exp: 'Spatial = data type, association = knowledge kind, statistical = technique, telecom = application.', level: 'intermediate' }
  ],
  short: [
    { q: 'Name the six components of a data mining system and give the role of each in one line.', a: '<p>(1) Data source (database or warehouse) — supplies the data. (2) DB/DW server — retrieves it efficiently. (3) Knowledge base — domain hierarchies, constraints and prior knowledge. (4) Mining engine — implements the algorithms. (5) Pattern evaluation — filters by interestingness. (6) User interface — task specification and result presentation.</p>' },
    { q: 'Distinguish semi-tight from tight coupling.', a: '<p>In <b>semi-tight</b> coupling the mining system uses some primitives provided by the database server (sorting, aggregation, indexing) but the mining logic runs outside. In <b>tight</b> coupling the mining primitives themselves are implemented inside the DBMS, so mining and querying share one optimiser and no data moves. Tight coupling performs better but ties the solution to a single engine.</p>' }
  ],
  long: [
    { q: 'Draw and explain the architecture of a typical data mining system. Then classify data mining systems along their four axes, giving examples.', a: '<p><b>Architecture.</b> Six components. The data repository (database, warehouse, or stream) holds cleaned data; the DB/DW server retrieves subsets efficiently using indexes and aggregates; the knowledge base contributes domain knowledge — concept hierarchies, constraints, thresholds and existing rules — which enables generalisation and pruning; the mining engine implements the functionalities (characterisation, association, classification, clustering, outlier and evolution analysis); the pattern evaluation module computes interestingness and filters; and the user interface allows task specification, threshold setting and visual presentation.</p><p><b>Coupling.</b> No coupling (export and mine offline), loose (fetch into memory), semi-tight (use server primitives), tight (mining inside the DBMS). Choice depends on volume, policy and latency.</p><p><b>Classification axis 1 — data.</b> Relational, transactional, spatial, temporal, text, multimedia, web, graph, stream.</p><p><b>Axis 2 — knowledge.</b> Characterisation, discrimination, association, classification, prediction, clustering, outlier, evolution.</p><p><b>Axis 3 — technique.</b> Database/OLAP-oriented, machine learning, statistical, information retrieval, visualisation.</p><p><b>Axis 4 — application.</b> Finance, telecom, retail, healthcare, security, web analytics, each adding domain knowledge and constraints.</p><p><b>Why the axes matter.</b> Together they specify the architecture: a stream-data, classification-knowledge, machine-learning, fraud-detection system needs low-latency scoring inside the transaction path, a rule store for audit, and a retraining loop — none of which is implied by "data mining" alone.</p>' }
  ]
},

{
  id: 'u2-preprocessing', unit: 2, num: '2.3',
  title: 'Data Preprocessing: Why It Is Needed and What It Involves',
  subtopics: ['Data quality dimensions', 'Descriptive statistics', 'The five preprocessing tasks', 'Similarity and dissimilarity'],
  summary: 'Real data is incomplete, noisy and inconsistent. Preprocessing is the set of repairs and transformations that make mining possible.',
  body: `
<h2 id="why">Why preprocessing</h2>
<p>Real-world data is <b>incomplete</b> (missing attributes, missing values), <b>noisy</b> (errors, outliers, instrument faults) and <b>inconsistent</b> (different codes, formats, granularity). Mining algorithms assume a tidy table; unhandled defects become confident wrong answers.</p>
<div class="keypoint"><span class="label">Rule of thumb</span>If you preprocess well, simple algorithms perform well. If you do not, sophisticated algorithms perform badly. This is why the topic occupies a full section of the syllabus.</div>

<h2 id="quality">Data quality dimensions</h2>
<div class="table-wrap"><table>
<thead><tr><th>Dimension</th><th>Question</th><th>Typical defect</th></tr></thead>
<tbody>
<tr><td>Accuracy</td><td>Is the value correct?</td><td>Age = 210</td></tr>
<tr><td>Completeness</td><td>Are all values present?</td><td>Income blank for 30% of rows</td></tr>
<tr><td>Consistency</td><td>Do sources agree?</td><td>Date of birth differs between systems</td></tr>
<tr><td>Timeliness</td><td>Is it current?</td><td>Address from 2019</td></tr>
<tr><td>Believability</td><td>Would an expert trust it?</td><td>Sales negative without a return flag</td></tr>
<tr><td>Interpretability</td><td>Is the meaning clear?</td><td>Column named <code>flag2</code></td></tr>
</tbody></table></div>

<h2 id="stats">Descriptive statistics you must be able to compute</h2>
<p>Data summarisation is itself a preprocessing and exploration step. For a numeric attribute x with n values:</p>
<div class="formula"><span class="fx">mean x̄ = (1/n) Σ x_i &nbsp;&nbsp;·&nbsp;&nbsp; variance σ² = (1/n) Σ (x_i − x̄)² &nbsp;&nbsp;·&nbsp;&nbsp; σ = √σ²</span></div>
<ul>
<li><b>Median:</b> middle value after sorting (robust to outliers).</li>
<li><b>Mode:</b> most frequent value (the only option for nominal data).</li>
<li><b>Quartiles:</b> Q1, Q2 (median), Q3; <b>IQR</b> = Q3 − Q1.</li>
<li><b>Five-number summary:</b> min, Q1, median, Q3, max — the basis of the boxplot.</li>
<li><b>Outlier rule (boxplot):</b> a point below Q1 − 1.5·IQR or above Q3 + 1.5·IQR is flagged.</li>
</ul>

<h2 id="tasks">The five preprocessing tasks</h2>
<ol>
<li><b>Data cleaning</b> — fill missing values, smooth noise, remove or reconcile inconsistencies and duplicates (topic 2.4).</li>
<li><b>Data integration</b> — combine multiple sources, resolving schema and entity conflicts and removing redundancy (topic 2.5).</li>
<li><b>Data transformation</b> — smoothing, aggregation, generalisation, normalisation, attribute construction (topic 2.5).</li>
<li><b>Data reduction</b> — reduce volume by dimensionality, numerosity or compression while preserving the mining result (topic 2.6).</li>
<li><b>Discretisation and concept hierarchies</b> — replace continuous values with intervals and low-level values with higher-level concepts (topic 2.7).</li>
</ol>

<h2 id="proximity">Similarity and dissimilarity</h2>
<p>Mining algorithms — clustering, k-NN, outlier detection — need a numeric notion of "close". Proximity measures are therefore preprocessing decisions, not afterthoughts.</p>
<div class="table-wrap"><table>
<thead><tr><th>Data type</th><th>Measure</th><th>Note</th></tr></thead>
<tbody>
<tr><td>Numeric</td><td>Euclidean, Manhattan, Minkowski, cosine, correlation</td><td>Scale attributes first</td></tr>
<tr><td>Binary</td><td>Jaccard (asymmetric), simple matching (symmetric)</td><td>Choose by whether co-absence is informative</td></tr>
<tr><td>Nominal</td><td>d = (p − m)/p where m is the number of matching attributes</td><td>Simple match count</td></tr>
<tr><td>Ordinal</td><td>Map to ranks 1..M, then z-score or min-max</td><td>Preserves order only</td></tr>
<tr><td>Mixed</td><td>Weighted combination of per-type distances</td><td>Weights are a modelling choice</td></tr>
</tbody></table></div>
<p>Topic 4.1 develops these measures in full; here it is enough to know that the choice of measure changes the result of any distance-based algorithm.</p>

<h2 id="worked">A short worked summary</h2>
<p>Values: 4, 8, 9, 11, 13, 15, 40 (the last is an outlier).</p>
<ul>
<li>Mean = (4+8+9+11+13+15+40)/7 = 100/7 = 14.29.</li>
<li>Sorted, the median is the 4th value = 11. The mean is dragged up by 40; the median is not.</li>
<li>Q1 = 8, Q3 = 15, IQR = 7. Upper fence = 15 + 1.5×7 = 25.5, so 40 is an outlier.</li>
<li>Variance (population) = [(4−14.29)² + (8−14.29)² + (9−14.29)² + (11−14.29)² + (13−14.29)² + (15−14.29)² + (40−14.29)²]/7 = [105.9+39.6+28.0+10.8+1.7+0.5+661.1]/7 = 847.6/7 = 121.1, so σ = 11.0.</li>
</ul>

<div class="industry"><span class="label">Industry</span>In a churn project, 40% of tenure values are missing because the field was added later. Deleting those rows would delete the newest — and most churn-prone — customers. The right preprocessing decision is to impute from the account opening date, which is derivable, not to drop the column.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Deleting rows with missing values by default.</b> This biases the sample, often toward older records.</li>
<li><b>Using the mean for skewed data.</b> The median is the robust summary.</li>
<li><b>Normalising before splitting train and test.</b> That leaks test statistics into training; fit the scaler on the training set only.</li>
<li><b>Treating preprocessing as a one-off script.</b> It must run inside the pipeline, reproducibly.</li>
</ul>`,
  examples: [
    {
      title: 'Five-number summary and outlier flags',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>Daily orders for 9 days: 12, 15, 11, 14, 90, 13, 12, 16, 14. Compute the five-number summary, the IQR, the outlier fences, and state which values are outliers.</p>',
      solution: '<ol class="steps"><li><b>Sort:</b> 11, 12, 12, 13, 14, 14, 15, 16, 90.</li><li><b>Median:</b> 5th value = 14.</li><li><b>Q1:</b> median of the lower half (11, 12, 12, 13) = (12+12)/2 = 12.</li><li><b>Q3:</b> median of the upper half (14, 15, 16, 90) = (15+16)/2 = 15.5.</li><li><b>IQR</b> = 15.5 − 12 = 3.5.</li><li><b>Fences:</b> lower = 12 − 1.5(3.5) = 6.75; upper = 15.5 + 1.5(3.5) = 20.75.</li><li><b>Flag:</b> 90 &gt; 20.75 → outlier. No value is below 6.75.</li><li><b>Verification:</b> 14 sits between Q1 and Q3 ✓; the mean would be 197/9 = 21.9, which is above 8 of the 9 observations — clear evidence that the mean is not robust here.</li></ol><div class="ans"><b>Answer.</b> min 11, Q1 12, median 14, Q3 15.5, max 90; IQR 3.5; fences 6.75 and 20.75; 90 is an outlier.</div><p><b>Interpretation.</b> Do not delete 90 automatically — it may be a festival spike, which is exactly the pattern worth mining. Investigate before removing.</p>'
    }
  ],
  mcq: [
    { q: 'Which measure is robust to outliers?', options: ['Mean', 'Median', 'Range', 'Standard deviation'], a: 1, exp: 'The median depends on position, not magnitude, so extreme values do not move it.', level: 'basic' },
    { q: 'The five preprocessing tasks are cleaning, integration, transformation, reduction and:', options: ['Clustering', 'Discretisation', 'Classification', 'Prediction'], a: 1, exp: 'Discretisation and concept-hierarchy generation complete the list; clustering and classification are mining tasks.', level: 'basic' },
    { q: 'A value below Q1 − 1.5·IQR is:', options: ['Always an error', 'Flagged as a potential outlier by the boxplot rule', 'Impossible', 'A missing value'], a: 1, exp: 'The rule flags candidates for investigation; whether to remove them is a domain decision.', level: 'basic' },
    { q: 'Fitting a min-max scaler on the full data set before splitting into train and test:', options: ['Improves accuracy', 'Leaks information from the test set', 'Has no effect', 'Is required by scikit-learn'], a: 1, exp: 'Scaling parameters must be learned on training data only, otherwise test statistics leak into the model.', level: 'intermediate' }
  ],
  short: [
    { q: 'List the data quality dimensions and give a defect for each.', a: '<p><b>Accuracy</b> — age recorded as 210. <b>Completeness</b> — income missing for 30% of customers. <b>Consistency</b> — date of birth differs between two systems. <b>Timeliness</b> — address unchanged since 2019. <b>Believability</b> — negative sale without a return flag. <b>Interpretability</b> — a column named <code>flag2</code> with no definition.</p>' },
    { q: 'Why does the choice of proximity measure count as preprocessing?', a: '<p>Because it determines what "similar" means before any algorithm runs, and it interacts with scaling: an unscaled attribute dominates a Euclidean distance, while cosine ignores magnitude and correlation removes the mean. Two analysts using different measures on identical data can obtain different clusters or neighbours, so the measure must be chosen deliberately and documented alongside the cleaning rules.</p>' }
  ],
  long: [
    { q: 'Why is data preprocessing necessary? Describe the five preprocessing tasks with an example of each, and explain how descriptive statistics support preprocessing decisions.', a: '<p><b>Necessity.</b> Real data is incomplete, noisy and inconsistent. Mining algorithms assume a clean rectangular table; defects produce confident but wrong models, and the cost of repairing them grows the further downstream they are discovered.</p><p><b>Cleaning.</b> Fill or model missing values, smooth noise by binning or regression, resolve inconsistencies by rule, remove duplicates. Example: replacing an impossible age of 210 with the median age of the matching cohort.</p><p><b>Integration.</b> Combine sources, match entities, resolve schema conflicts, remove redundant attributes detected by correlation or χ². Example: merging customer records from CRM and billing on a matched phone number.</p><p><b>Transformation.</b> Smoothing, aggregation, generalisation (city to state), normalisation (min-max, z-score, decimal scaling) and attribute construction. Example: min-max scaling income to [0,1] so it does not dominate a distance.</p><p><b>Reduction.</b> Shrink the data by dimensionality (PCA, attribute selection), numerosity (sampling, clustering) or compression, preserving the mining outcome. Example: keeping the first two principal components that explain 85% of variance.</p><p><b>Discretisation.</b> Convert continuous attributes into intervals and build concept hierarchies. Example: age into youth/middle-aged/senior.</p><p><b>Role of descriptive statistics.</b> Mean, median, mode, variance, quartiles and the IQR tell you which repairs are appropriate: a mean far above the median signals skew and points to the median as summary; the IQR fences flag outliers for investigation rather than automatic deletion; variance and standard deviation guide whether normalisation is needed. In short, statistics diagnose the defect and justify the fix.</p>' }
  ]
},

{
  id: 'u2-cleaning', unit: 2, num: '2.4',
  title: 'Data Cleaning: Missing Values, Noise and Inconsistency',
  subtopics: ['Handling missing values', 'Noise and smoothing techniques', 'Inconsistency and duplicates'],
  summary: 'The specific repairs: what to do with a blank cell, a noisy value and a contradictory one — and the trade-off each choice makes.',
  body: `
<h2 id="missing">Missing values</h2>
<div class="table-wrap"><table>
<thead><tr><th>Method</th><th>How</th><th>Pros</th><th>Cons</th></tr></thead>
<tbody>
<tr><td>Ignore the tuple</td><td>Delete the row</td><td>Simple</td><td>Loses data; biases the sample if missingness is not random</td></tr>
<tr><td>Global constant</td><td>Fill with "unknown" or 0</td><td>Keeps rows</td><td>Distorts distributions and distances; 0 may be a valid value</td></tr>
<tr><td>Attribute mean/median/mode</td><td>Fill with the central value</td><td>Keeps rows, cheap</td><td>Shrinks variance, ignores relationships</td></tr>
<tr><td>Class-conditional mean</td><td>Fill with the mean of the same class</td><td>Preserves class differences</td><td>Requires a label; leaks label information in evaluation</td></tr>
<tr><td>Most probable value</td><td>Infer by regression, decision tree or Bayes from other attributes</td><td>Uses relationships, most accurate</td><td>Complex; can amplify existing bias</td></tr>
<tr><td>Treat as its own category</td><td>"Unknown" as a level for categorical attributes</td><td>Information-preserving if missingness is meaningful</td><td>Increases dimensionality</td></tr>
</tbody></table></div>
<div class="warn"><span class="label">Check first: is missingness informative?</span>If the field was added later, or blank means "not applicable", missingness itself is a signal. Then a separate "was_missing" flag or an explicit "Unknown" level is better than imputation, which destroys the signal.</div>

<h2 id="noise">Noise and smoothing</h2>
<p>Noise is a random error or variance in a measured variable. Four standard treatments:</p>
<h3>1. Binning</h3>
<p>Sort the values, partition into equal-frequency bins, then replace each value by the bin mean (smoothing by mean), the bin median, or the nearest bin boundary (smoothing by boundaries).</p>
<p><b>Example.</b> Sorted prices: 4, 8, 15, 21, 21, 24, 25, 28, 34. Into three bins of three: (4, 8, 15) mean 9 → 9, 9, 9; (21, 21, 24) mean 22 → 22, 22, 22; (25, 28, 34) mean 29 → 29, 29, 29. By boundaries (width 10): 4 → 0–10 bin, nearest boundary 10 or 0 → 10; 8 → 10; 15 → 20 or 10 → 20; and so on.</p>
<h3>2. Regression</h3>
<p>Fit the attribute against a related attribute (linear or multiple regression) and replace values with the fitted value. Suits data with a known smooth relationship.</p>
<h3>3. Clustering</h3>
<p>Group similar values; points far from every cluster centre are treated as outliers and either removed or corrected.</p>
<h3>4. Outlier analysis</h3>
<p>Detect by statistical rule (z-score, IQR fences), distance or density, then decide — correct, cap, or keep. In fraud detection the outlier is the signal, not the noise.</p>

<h2 id="inconsistent">Inconsistency and duplicates</h2>
<ul>
<li><b>Format inconsistency:</b> dates as DD-MM-YYYY and YYYY-MM-DD; phone numbers with and without country codes. Fix with a parsing rule, not manual editing.</li>
<li><b>Semantic inconsistency:</b> "weight" in kg in one system, pounds in another — a units error that silently changes every derived statistic.</li>
<li><b>Code inconsistency:</b> state names abbreviated, misspelled and translated. Fix with a reference table and fuzzy matching for the residue.</li>
<li><b>Duplicates:</b> the same entity entered twice. Detect by exact key match, then by fuzzy matching on name + date of birth + address; merge with a survivorship rule that records which value won and why.</li>
<li><b>Violations of business rules:</b> discount &gt; price, discharge date before admission date. Encode as validation rules that quarantine the row.</li>
</ul>

<h2 id="code">A cleaning function with an audit trail</h2>
<pre><code>import pandas as pd, numpy as np

def clean_orders(df: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame]:
    df = df.copy()
    issues = []

    # 1. numeric coercion: non-numeric becomes NaN instead of crashing
    df['amount'] = pd.to_numeric(df['amount'], errors='coerce')
    bad = df['amount'].isna()
    issues.append(pd.DataFrame({'order_id': df.loc[bad, 'order_id'], 'reason': 'non-numeric amount'}))

    # 2. business rule: amount must be positive
    neg = df['amount'] &lt;= 0
    issues.append(pd.DataFrame({'order_id': df.loc[neg, 'order_id'], 'reason': 'non-positive amount'}))

    # 3. missing values: median within the product category
    df['amount'] = df.groupby('category')['amount'].transform(lambda s: s.fillna(s.median()))

    # 4. clip extreme values to the 0.5th/99.5th percentile
    lo, hi = df['amount'].quantile([0.005, 0.995])
    df['amount'] = df['amount'].clip(lo, hi)

    ok = df.loc[~bad &amp; ~neg]
    return ok, pd.concat(issues, ignore_index=True)</code></pre>
<p><b>Why this shape.</b> Bad rows are collected with a reason rather than dropped silently; imputation is done within a group so it respects structure; clipping caps extremes without deleting them. The returned error frame is what a data-quality dashboard counts.</p>

<div class="industry"><span class="label">Industry</span>In hospital data, "discharge date before admission date" occurs in 0.3% of records, usually a midnight boundary error. The fix is a rule (+1 day) with a flag, not deletion — deleting them would remove the shortest, often most serious, admissions.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Imputing with the global mean when the data has strong groups.</b> Use group-wise or model-based imputation.</li>
<li><b>Dropping rows silently.</b> Every dropped row must be counted and explained.</li>
<li><b>Treating outliers as noise.</b> Decide by domain meaning, not by convenience.</li>
<li><b>Fixing inconsistencies by hand in a spreadsheet.</b> Not reproducible and not auditable.</li>
</ul>`,
  examples: [
    {
      title: 'Smoothing by binning',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>Values: 5, 9, 12, 18, 20, 22, 27, 31, 35. Apply (a) equal-frequency binning into 3 bins with smoothing by bin mean, and (b) smoothing by bin boundaries.</p>',
      solution: '<ol class="steps"><li><b>Bins (equal frequency, 3 each):</b> B1 = 5, 9, 12; B2 = 18, 20, 22; B3 = 27, 31, 35.</li><li><b>Bin means:</b> B1 = 26/3 = 8.67; B2 = 60/3 = 20; B3 = 93/3 = 31.</li><li><b>Smoothing by mean:</b> B1 → 8.67, 8.67, 8.67; B2 → 20, 20, 20; B3 → 31, 31, 31.</li><li><b>Smoothing by boundaries</b> (each value to its nearer boundary): B1 boundaries 5 and 12 → 5, 12, 12; B2 → 18, 18, 22; B3 → 27, 35, 35.</li><li><b>Verification:</b> the mean of B1 after smoothing = 8.67 ✓; the sum of B2 by boundaries = 58 versus 60 originally, so boundary smoothing does not preserve the total.</li></ol><div class="ans"><b>Answer.</b> Mean smoothing replaces each value by its bin mean and preserves each bin total; boundary smoothing replaces by the nearer edge and does not.</div><p><b>Interpretation.</b> Mean smoothing is stronger and destroys within-bin variation; boundary smoothing retains the range. Choose by how much signal you believe is noise.</p>'
    }
  ],
  mcq: [
    { q: 'Which missing-value strategy is most likely to bias a sample?', options: ['Ignore the tuple (delete the row)', 'Global constant', 'Class-conditional mean', 'Regression imputation'], a: 0, exp: 'Deletion removes records systematically — for example all records from a period when a field did not exist.', level: 'basic' },
    { q: 'Smoothing by bin mean:', options: ['Preserves each bin total', 'Preserves within-bin variation', 'Removes all values', 'Increases the number of values'], a: 0, exp: 'Every value becomes the mean, so the bin sum is unchanged but within-bin variation is lost.', level: 'intermediate' },
    { q: 'A discharge date earlier than the admission date is best handled by:', options: ['Deleting the record', 'A validation rule that flags and corrects the record with an audit entry', 'Imputing the mean date', 'Ignoring it'], a: 1, exp: 'Business-rule validation with a documented correction preserves the record and the audit trail.', level: 'intermediate' },
    { q: 'If missingness itself is informative, the best treatment is usually:', options: ['Mean imputation', 'An explicit "Unknown" category or a missing-indicator flag', 'Deleting the column', 'Zero-filling'], a: 1, exp: 'Imputation destroys the signal; an explicit level or flag preserves it.', level: 'advanced' }
  ],
  short: [
    { q: 'Describe three methods for handling missing values and one drawback of each.', a: '<p>(1) <b>Delete the tuple</b> — loses data and biases the sample if missingness is systematic. (2) <b>Fill with the attribute mean/mode</b> — cheap, but shrinks variance and ignores relationships between attributes. (3) <b>Infer by regression or a decision tree</b> — most accurate because it uses other attributes, but complex and can amplify bias already present in the data.</p>' },
    { q: 'How does binning reduce noise?', a: '<p>Binning sorts the values, groups them into equal-width or equal-frequency intervals, and replaces each value by a summary of its bin — the mean, the median, or the nearer boundary. Local random variation is averaged away while the overall distribution is preserved, which is why it works well for smooth attributes and badly for data where the within-bin differences are the signal.</p>' }
  ],
  long: [
    { q: 'Discuss data cleaning in detail: missing values, noisy data and inconsistent data. Give a method, a worked micro-example and a risk for each.', a: '<p><b>Missing values.</b> Methods: ignore the tuple; fill with a global constant; fill with the attribute mean, median or mode; fill with the class-conditional mean; infer the most probable value by regression, a decision tree or Bayes; or model "unknown" as its own category. Micro-example: income blank for 30% of rows; filling with the category median keeps all rows, whereas deletion would remove the newest customers. Risk: imputation shrinks variance and can hide a meaningful missingness pattern, so check whether the blank itself carries information.</p><p><b>Noisy data.</b> Methods: binning (equal-width or equal-frequency; smooth by mean, median or boundary); regression smoothing against a related attribute; clustering, treating points far from every centre as outliers; and outlier analysis by z-score or IQR fences. Micro-example: prices 5, 9, 12, 18, 20, 22, 27, 31, 35 in three equal-frequency bins smooth to 8.67, 20 and 31 by bin mean. Risk: over-smoothing removes genuine extremes; in fraud or fault detection the extreme is the finding.</p><p><b>Inconsistent data.</b> Sources differ in format, units, codes and business rules. Methods: parsing rules for dates and identifiers; reference tables for code mapping; fuzzy matching for near-duplicate names; validation rules that quarantine violations; and duplicate detection with a survivorship rule. Micro-example: weight in kilograms in one system and pounds in another inflates every derived average by 2.2×. Risk: a rule applied without an audit trail makes errors invisible; every correction must be logged.</p><p><b>Conclusion.</b> Cleaning is a sequence of explicit, documented, reproducible decisions. The test of a cleaning pipeline is that a second analyst can re-run it and obtain identical output, and that every removed or altered row can be accounted for.</p>' }
  ]
},

{
  id: 'u2-integration', unit: 2, num: '2.5',
  title: 'Data Integration and Transformation',
  subtopics: ['Schema and entity matching', 'Redundancy and correlation', 'Normalisation methods', 'Attribute construction'],
  summary: 'Combining sources without creating contradictions, then reshaping the data so that scale and distribution do not distort the mining.',
  body: `
<h2 id="integration">Data integration</h2>
<p>Integration combines data from multiple databases, files or services into a coherent store. Three problems must be solved:</p>
<ol>
<li><b>Schema integration</b> — the same concept has different names (<code>cust_id</code>, <code>customer_no</code>, <code>CUST</code>). Resolve with a metadata mapping.</li>
<li><b>Entity identification</b> — the same real-world entity has different keys, or different entities share a key. Resolve with matching rules (deterministic on a strong key, probabilistic on name + date of birth + postcode).</li>
<li><b>Value conflicts</b> — different units, scales, codes or precision for the same attribute.</li>
</ol>

<h2 id="redundancy">Redundancy and correlation</h2>
<p>Redundant attributes duplicate information; they slow mining and can distort distance-based methods. Detect them statistically.</p>
<div class="formula"><span class="label">Numeric attributes</span><span class="fx">r(A,B) = Σ(a_i − ā)(b_i − b̄) / (n σ_A σ_B) &nbsp;&nbsp;·&nbsp;&nbsp; Cov(A,B) = Σ(a_i − ā)(b_i − b̄) / n</span></div>
<p>If r(A,B) is strongly positive or negative, one of the pair may be removable. For categorical attributes use the χ² test.</p>
<div class="table-wrap"><table>
<thead><tr><th>Attribute pair</th><th>r</th><th>Action</th></tr></thead>
<tbody>
<tr><td>Age, years of service</td><td>0.98</td><td>Keep one, or replace both by a single derived feature</td></tr>
<tr><td>Income, spend</td><td>0.71</td><td>Keep both; related but not redundant</td></tr>
<tr><td>Zip code, city</td><td>0.94 (or χ² significant)</td><td>Keep one</td></tr>
<tr><td>Temperature, ice-cream sales</td><td>0.85</td><td>Correlated, not redundant — both may matter</td></tr>
</tbody></table></div>
<div class="warn"><span class="label">Correlation is not redundancy</span>Two attributes can be strongly correlated and both still be needed, because they carry different noise or because the relationship is non-linear. Remove an attribute only when it adds no information the other lacks — and check the mining result before and after.</div>

<h2 id="transform">Data transformation</h2>
<div class="table-wrap"><table>
<thead><tr><th>Operation</th><th>Formula / rule</th><th>When to use</th></tr></thead>
<tbody>
<tr><td>Smoothing</td><td>binning, regression, clustering</td><td>Remove noise (topic 2.4)</td></tr>
<tr><td>Aggregation</td><td>daily → monthly sums or averages</td><td>Reduce volume; stabilise noisy series</td></tr>
<tr><td>Generalisation</td><td>city → state → country</td><td>Raise data to a concept hierarchy</td></tr>
<tr><td>Min-max normalisation</td><td>v′ = (v − min)/(max − min) × (new_max − new_min) + new_min</td><td>Bound values to [0,1]; distance-based methods</td></tr>
<tr><td>Z-score standardisation</td><td>v′ = (v − x̄)/σ</td><td>Unknown range, outliers present, Gaussian assumptions</td></tr>
<tr><td>Decimal scaling</td><td>v′ = v / 10<sup>j</sup>, j = smallest integer with max|v′| &lt; 1</td><td>Quick rescaling without statistics</td></tr>
<tr><td>Attribute construction</td><td>new attributes from existing ones (ratio, difference, date parts)</td><td>Make implicit relationships explicit</td></tr>
</tbody></table></div>

<h2 id="worked">Worked normalisation</h2>
<p>Incomes (₹ thousand): 20, 35, 50, 80, 120. Mean = 61, population σ = 36.6 (computed below).</p>
<div class="table-wrap"><table>
<thead><tr><th>v</th><th>min-max to [0,1]</th><th>z-score</th><th>decimal scaling (j = 3)</th></tr></thead>
<tbody>
<tr><td>20</td><td>(20−20)/100 = 0.000</td><td>(20−61)/36.6 = −1.12</td><td>0.020</td></tr>
<tr><td>35</td><td>0.150</td><td>−0.71</td><td>0.035</td></tr>
<tr><td>50</td><td>0.300</td><td>−0.30</td><td>0.050</td></tr>
<tr><td>80</td><td>0.600</td><td>0.52</td><td>0.080</td></tr>
<tr><td>120</td><td>1.000</td><td>1.61</td><td>0.120</td></tr>
</tbody></table></div>
<p>Check: variance = [(20−61)² + (35−61)² + (50−61)² + (80−61)² + (120−61)²]/5 = (1681 + 676 + 121 + 361 + 3481)/5 = 6320/5 = 1264, σ = 35.6. (Using 35.6 gives z-scores −1.15, −0.73, −0.31, 0.53, 1.66.) Either rounding is acceptable if you state the σ used.</p>

<h2 id="when">Which normalisation?</h2>
<ul>
<li><b>Min-max</b> when you need a bounded range and the data has no extreme outliers; it is sensitive to a single outlier because min and max change.</li>
<li><b>Z-score</b> when the distribution is roughly symmetric or when outliers exist; it does not bound values.</li>
<li><b>Decimal scaling</b> when you want a fast, reversible rescale with no statistics.</li>
<li>Always fit the parameters on the training set only, then apply to test and production data.</li>
</ul>

<div class="industry"><span class="label">Industry</span>In credit scoring, income, age and loan amount have wildly different scales. Without standardisation, a Euclidean-distance model is effectively driven by income alone. After z-scoring, the model\'s variable importance reflects information rather than units.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Removing a correlated attribute without testing the model.</b> Correlation is not redundancy.</li>
<li><b>Normalising with min/max from the full data set.</b> Leakage.</li>
<li><b>Mixing units during integration.</b> The classic silent error: kilograms and pounds in one column.</li>
<li><b>Forgetting that z-scores are not bounded.</b> A test-set outlier can produce a value of 12.</li>
</ul>`,
  examples: [
    {
      title: 'Normalising two attributes and comparing distances',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Two records: A = (age 25, income 90,000), B = (age 45, income 30,000). The population has age mean 40, σ 10, and income mean 50,000, σ 20,000. (a) Compute the Euclidean distance before and after z-score standardisation. (b) Which attribute dominates before scaling? (c) Compute the min-max distance if age ranges 18–70 and income 10,000–2,00,000.</p>',
      solution: '<ol class="steps"><li><b>Raw Euclidean.</b> √((25−45)² + (90000−30000)²) = √(400 + 3,600,000,000) = √3,600,000,400 ≈ 60,000.0.</li><li><b>Z-scores.</b> Age: A = (25−40)/10 = −1.5, B = (45−40)/10 = 0.5. Income: A = (90000−50000)/20000 = 2.0, B = (30000−50000)/20000 = −1.0.</li><li><b>Z-score Euclidean.</b> √((−1.5−0.5)² + (2.0−(−1.0))²) = √(4 + 9) = √13 = 3.606.</li><li><b>Dominance.</b> Before scaling, income contributes 3,600,000,000 of 3,600,000,400 — 99.99999% of the squared distance. Age is invisible.</li><li><b>Min-max.</b> Age range 52, income range 1,90,000. A: age (25−18)/52 = 0.135, income (90000−10000)/190000 = 0.421. B: age (45−18)/52 = 0.519, income (30000−10000)/190000 = 0.105.</li><li><b>Min-max distance.</b> √((0.135−0.519)² + (0.421−0.105)²) = √(0.1475 + 0.0999) = √0.2474 = 0.497.</li><li><b>Verification.</b> √13 = 3.6056 ✓; 0.384² = 0.1475 ✓, 0.316² = 0.0999 ✓.</li></ol><div class="ans"><b>Answer.</b> Raw distance ≈ 60,000 (income dominates completely); z-score distance 3.606 (both attributes contribute); min-max distance 0.497.</div><p><b>Interpretation.</b> The records differ by 20 years of age and ₹60,000 of income. Only after standardisation does the distance reflect both facts.</p>'
    }
  ],
  mcq: [
    { q: 'Z-score standardisation computes:', options: ['(v − min)/(max − min)', 'v / 10^j', '(v − mean)/standard deviation', 'log(v)'], a: 2, exp: 'It centres on the mean and scales by the standard deviation.', level: 'basic' },
    { q: 'A Pearson correlation of 0.98 between two attributes indicates:', options: ['They are redundant and one must be removed', 'Strong linear association, a candidate for removal after testing', 'A causal relationship', 'A data-entry error'], a: 1, exp: 'High correlation suggests redundancy, but removal must be justified by the mining result, not the coefficient alone.', level: 'intermediate' },
    { q: 'Min-max normalisation is most sensitive to:', options: ['The mean', 'A single extreme outlier', 'The number of rows', 'The number of attributes'], a: 1, exp: 'One extreme value changes min or max and compresses all other values into a narrow band.', level: 'basic' },
    { q: 'Entity identification during integration means:', options: ['Renaming columns', 'Recognising that records from different sources refer to the same real-world entity', 'Compressing the data', 'Discretising attributes'], a: 1, exp: 'It is the matching problem — same entity, different keys — resolved by deterministic or probabilistic matching.', level: 'intermediate' }
  ],
  short: [
    { q: 'Give the three normalisation formulas and one situation favouring each.', a: '<p><b>Min-max:</b> v′ = (v−min)/(max−min)·(new_max−new_min)+new_min — favours bounded inputs for distance-based methods when there are no extreme outliers. <b>Z-score:</b> v′ = (v−x̄)/σ — favours data with outliers or roughly Gaussian spread; unbounded output. <b>Decimal scaling:</b> v′ = v/10<sup>j</sup> — favours a quick reversible rescale with no statistics.</p>' },
    { q: 'What is attribute construction and why does it help?', a: '<p>It creates new attributes from existing ones — ratios, differences, date parts, aggregates. It helps because many relationships are multiplicative or temporal rather than linear in the raw fields: debt-to-income predicts default far better than income and debt separately, and day-of-week captures a pattern that a raw date hides. Constructed attributes also give simpler models access to interactions they could not otherwise express.</p>' }
  ],
  long: [
    { q: 'Explain data integration and data transformation. Cover entity identification, redundancy analysis, the normalisation methods with formulas, and attribute construction, with examples.', a: '<p><b>Integration.</b> Combining data from multiple sources requires (i) schema integration — mapping different names for the same concept through metadata; (ii) entity identification — deciding when records from two sources describe the same entity, using deterministic matching on strong keys or probabilistic matching on name, date of birth and address; and (iii) resolution of value conflicts — units, scales, codes and precision.</p><p><b>Redundancy.</b> Duplicated information is detected by correlation for numeric attributes (Pearson r) and by χ² for categorical ones; covariance indicates how two attributes vary together. A very high correlation is a candidate for removal, but correlation is not redundancy — two correlated attributes may still carry distinct information, so test the mining result.</p><p><b>Transformation.</b> Smoothing removes noise; aggregation reduces volume and stabilises series; generalisation raises values to a concept hierarchy; normalisation puts attributes on a comparable scale. Min-max maps to a bounded range but is outlier-sensitive; z-score centres and scales but is unbounded; decimal scaling is a quick reversible rescale.</p><p><b>Attribute construction.</b> New features such as ratios, differences and calendar parts make implicit relationships explicit and often improve simple models more than a more complex algorithm would.</p><p><b>Worked check.</b> With age (mean 40, σ 10) and income (mean 50,000, σ 20,000), the raw Euclidean distance between two records is ≈60,000 and is 99.99% income; after z-scoring it is 3.606 and both attributes contribute. This single calculation demonstrates why transformation is not optional for distance-based mining.</p>' }
  ]
},

{
  id: 'u2-reduction', unit: 2, num: '2.6',
  title: 'Data Reduction',
  subtopics: ['Dimensionality reduction: PCA and attribute selection', 'Numerosity reduction: sampling and histograms', 'Data compression', 'Wavelet and clustering-based reduction'],
  summary: 'Getting a smaller data set that produces essentially the same mining result — by fewer attributes, fewer rows, or a compressed representation.',
  body: `
<h2 id="why">Why reduce</h2>
<p>A mining algorithm that runs in hours on 1% of the data with the same accuracy is a better algorithm for the purpose. Reduction has three axes:</p>
<ul>
<li><b>Dimensionality</b> — fewer attributes (columns).</li>
<li><b>Numerosity</b> — fewer rows, or a parametric model instead of the rows.</li>
<li><b>Compression</b> — a smaller encoding of the same information.</li>
</ul>

<h2 id="dim">Dimensionality reduction</h2>
<h3>Attribute subset selection</h3>
<p>Greedy search over attribute subsets, guided by a measure such as information gain or a statistical test:</p>
<ol>
<li><b>Forward selection:</b> start empty, add the attribute that most improves the criterion, stop when improvement falls below a threshold.</li>
<li><b>Backward elimination:</b> start with all attributes, remove the least useful repeatedly.</li>
<li><b>Stepwise:</b> combine both, allowing re-addition.</li>
<li><b>Decision-tree induction</b> as a selector: attributes that never appear in the tree are discarded.</li>
</ol>
<h3>Principal component analysis (PCA)</h3>
<p>PCA finds new orthogonal axes (components) ordered by the variance they explain. Keep the first k components that explain enough variance.</p>
<div class="formula"><span class="fx">share of component i = λ_i / Σ_j λ_j &nbsp;&nbsp;·&nbsp;&nbsp; keep k while Σ_{i≤k} share_i ≥ threshold (e.g. 0.85)</span></div>
<p><b>Example.</b> Covariance eigenvalues 4.0, 1.6, 0.3, 0.1 (total 6.0). Shares: 66.7%, 26.7%, 5%, 1.7%. Two components explain 93.3% of variance, so four attributes collapse to two.</p>
<p><b>Caution.</b> Components are linear combinations and are not interpretable in business terms; PCA also requires standardised numeric attributes.</p>
<h3>Wavelet transform</h3>
<p>Decomposes a signal or image into coefficients at multiple resolutions; keeping the largest coefficients compresses the data while preserving overall shape. Used mainly for spatial and multimedia data (Unit 5).</p>

<h2 id="num">Numerosity reduction</h2>
<h3>Parametric models</h3>
<p>Fit a model (linear regression, log-linear model, mixture) and store only its parameters. Mining then operates on the model. Works when the model fits well; loses information when it does not.</p>
<h3>Non-parametric: histograms</h3>
<p>Partition values into buckets and store bucket counts or averages. Equal-width, equal-frequency and multi-dimensional variants. Cheap, fast, and a natural input to approximate query answering.</p>
<h3>Non-parametric: sampling</h3>
<div class="table-wrap"><table>
<thead><tr><th>Scheme</th><th>How</th><th>Note</th></tr></thead>
<tbody>
<tr><td>Simple random sampling without replacement (SRSWOR)</td><td>Draw n of N, each subset equally likely</td><td>Standard choice</td></tr>
<tr><td>Simple random sampling with replacement (SRSWR)</td><td>Draw n times independently</td><td>Allows duplicates; used in bootstrap</td></tr>
<tr><td>Stratified sampling</td><td>Sample within each stratum proportionally</td><td>Preserves rare classes</td></tr>
<tr><td>Cluster sampling</td><td>Select whole groups, then sample within</td><td>Cheaper when groups are geographically spread</td></tr>
<tr><td>Reservoir sampling</td><td>Maintain a fixed-size uniform sample over a stream</td><td>One pass, constant memory</td></tr>
</tbody></table></div>
<p><b>How large a sample?</b> For an estimate with margin of error e at confidence 1−α: n ≈ z²p(1−p)/e². For p = 0.5, 95% confidence, e = 0.02: n ≈ 1.96² × 0.25 / 0.0004 = 2,401. Proportional sampling is also common: n = 1–5% of a large data set.</p>
<h3>Non-parametric: clustering and data cubes</h3>
<p>Replace many points by their cluster representatives (micro-clusters), or precompute aggregates in a data cube so queries read a small aggregate instead of detail.</p>

<h2 id="compression">Compression</h2>
<ul>
<li><b>Lossless:</b> the original can be reconstructed exactly (dictionary encoding, run-length, columnar encoding).</li>
<li><b>Lossy:</b> reconstruction is approximate (wavelet, PCA, JPEG). Acceptable when the mining result is unchanged.</li>
</ul>

<h2 id="tradeoff">The reduction trade-off</h2>
<div class="table-wrap"><table>
<thead><tr><th>Technique</th><th>Reduces</th><th>Cost</th><th>Risk</th></tr></thead>
<tbody>
<tr><td>Attribute selection</td><td>Columns</td><td>Search time</td><td>Discarding a weak-but-useful attribute</td></tr>
<tr><td>PCA</td><td>Columns</td><td>Eigendecomposition O(d³)</td><td>Loss of interpretability</td></tr>
<tr><td>Sampling</td><td>Rows</td><td>Negligible</td><td>Missing rare events</td></tr>
<tr><td>Histograms / cubes</td><td>Rows</td><td>Precompute</td><td>Approximation error in detail queries</td></tr>
<tr><td>Compression</td><td>Bytes</td><td>Encode/decode</td><td>Lossy schemes alter results</td></tr>
</tbody></table></div>

<div class="industry"><span class="label">Industry</span>An anomaly-detection pipeline keeps only the top 30 of 400 features (by mutual information), samples 5% of normal traffic but 100% of flagged traffic (stratified), and stores the rest as daily histograms. Volume falls by 98% while recall on the rare class is preserved — the sampling design, not the algorithm, produced that result.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Sampling without stratification when a class is rare.</b> The rare class disappears.</li>
<li><b>Reducing before cleaning.</b> You then reduce noise, not signal.</li>
<li><b>Using PCA components in a report as if they were business variables.</b></li>
<li><b>Assuming a lossy reduction is safe without measuring the mining result before and after.</b></li>
</ul>`,
  examples: [
    {
      title: 'Choosing k in PCA and computing the sample size',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>(a) Eigenvalues of a 5-attribute covariance matrix are 5.2, 2.4, 1.1, 0.9, 0.4. How many components are needed for at least 85% of the variance? (b) How many records are needed to estimate a proportion near 0.5 with a margin of error of 3% at 95% confidence?</p>',
      solution: '<ol class="steps"><li><b>Total variance.</b> 5.2 + 2.4 + 1.1 + 0.9 + 0.4 = 10.0.</li><li><b>Cumulative shares.</b> PC1 = 52%; PC1–2 = 76%; PC1–3 = 87%; PC1–4 = 96%; PC1–5 = 100%.</li><li><b>k for 85%.</b> 87% ≥ 85% at three components, so k = 3.</li><li><b>Sample size.</b> n = z²p(1−p)/e² with z = 1.96, p = 0.5, e = 0.03: n = 3.8416 × 0.25 / 0.0009 = 1,067.1.</li><li><b>Round up.</b> n = 1,068 records.</li><li><b>Verification.</b> (5.2+2.4+1.1)/10 = 8.7/10 = 0.87 ✓; 3.8416 × 0.25 = 0.9604; 0.9604/0.0009 = 1,067.1 ✓.</li></ol><div class="ans"><b>Answer.</b> k = 3 principal components; about 1,068 records for a ±3% estimate.</div><p><b>Interpretation.</b> Five attributes become three with 13% of variance discarded. If those attributes were customer-behaviour flags, the discarded variance may matter — always check the mining result, not just the variance share.</p>'
    }
  ],
  mcq: [
    { q: 'PCA reduces dimensionality by:', options: ['Removing rows', 'Projecting onto orthogonal components ordered by variance', 'Binning values', 'Sampling'], a: 1, exp: 'Components are new orthogonal axes; keeping the leading ones retains most variance.', level: 'basic' },
    { q: 'Stratified sampling is preferred when:', options: ['The data is very large and uniform', 'A class is rare and must be preserved', 'No statistics are available', 'The data is a stream'], a: 1, exp: 'Sampling within strata preserves class proportions, so rare classes survive.', level: 'intermediate' },
    { q: 'A histogram is which kind of reduction?', options: ['Dimensionality', 'Numerosity, non-parametric', 'Lossless compression', 'Discretisation only'], a: 1, exp: 'It replaces many rows with bucket counts or summaries — a non-parametric numerosity reduction.', level: 'intermediate' },
    { q: 'Reservoir sampling is used for:', options: ['Bounded memory sampling of a stream', 'Eigenvalue decomposition', 'Attribute selection', 'Lossy compression'], a: 0, exp: 'It maintains a uniform sample of fixed size in one pass over a stream.', level: 'advanced' }
  ],
  short: [
    { q: 'Compare forward selection, backward elimination and stepwise selection.', a: '<p>Forward selection starts with no attributes and adds the best at each step until improvement stops. Backward elimination starts with all attributes and removes the worst repeatedly. Stepwise combines both, allowing an attribute removed earlier to be re-added if it becomes useful. Forward is cheaper when there are many attributes; backward is better when many attributes are useless; stepwise is the most thorough and the most expensive.</p>' },
    { q: 'State two risks of dimensionality reduction and how to control them.', a: '<p>(1) <b>Discarding a weak but useful attribute</b> — control by validating the mining result with and without the attribute, and by using cross-validation rather than a single split. (2) <b>Loss of interpretability</b> when using PCA components — control by keeping PCA for computation and reporting results mapped back to original variables, or by preferring attribute selection when explanations are required.</p>' }
  ],
  long: [
    { q: 'Explain data reduction in detail: dimensionality reduction, numerosity reduction and compression. Give the main technique in each, a formula where relevant, and state how you would verify that the reduction preserved the mining result.', a: '<p><b>Purpose.</b> Reduction produces a smaller representation that yields essentially the same mining outcome, cutting time and memory.</p><p><b>Dimensionality reduction.</b> Attribute subset selection uses greedy forward selection, backward elimination or stepwise search, or discards attributes that never appear in an induced decision tree. PCA replaces correlated attributes with orthogonal components ordered by explained variance: keep k while Σλ<sub>i</sub>/Σλ ≥ 0.85. Wavelet transforms compress multi-resolution signals.</p><p><b>Numerosity reduction.</b> Parametric methods fit a model and store its parameters; non-parametric methods use histograms, clustering representatives or sampling. Sampling schemes include SRSWOR, SRSWR, stratified, cluster and reservoir sampling; sample size for a proportion follows n = z²p(1−p)/e², giving about 1,068 records for ±3% at 95% confidence.</p><p><b>Compression.</b> Lossless schemes (dictionary, run-length, columnar) reconstruct exactly; lossy schemes (wavelet, PCA) do not.</p><p><b>Verification.</b> Run the same mining algorithm on the reduced and full data and compare the outcome — classification accuracy, the set of frequent itemsets above a threshold, or the cluster assignment agreement (Adjusted Rand Index). Accept the reduction only if the difference is within a stated tolerance; never accept it merely because the variance retained is high.</p>' }
  ]
},

{
  id: 'u2-discretization', unit: 2, num: '2.7',
  title: 'Data Discretisation and Concept Hierarchy Generation',
  subtopics: ['Binning methods', 'Entropy-based discretisation', 'Concept hierarchies by schema, grouping, clustering and distinct counts'],
  summary: 'Turning continuous values into intervals and low-level values into higher-level concepts — a prerequisite for association rules on numeric attributes and for roll-up.',
  body: `
<h2 id="why">Why discretise</h2>
<ul>
<li>Many algorithms (Apriori on categorical items, naive Bayes with categorical likelihoods, rule learners) require discrete values.</li>
<li>Discretisation reduces noise and the number of distinct values, which shortens rules and improves generalisation.</li>
<li>Concept hierarchies enable roll-up in OLAP and generalised rules such as "urban customers buy premium phones".</li>
</ul>

<h2 id="binning">Binning methods</h2>
<div class="table-wrap"><table>
<thead><tr><th>Method</th><th>Rule</th><th>Strength</th><th>Weakness</th></tr></thead>
<tbody>
<tr><td>Equal-width</td><td>w = (max − min)/k; boundaries at min + i·w</td><td>Simple, easy to explain</td><td>Skewed data puts most values in one bin</td></tr>
<tr><td>Equal-frequency (equal-depth)</td><td>Each bin holds about n/k values</td><td>Balanced bins</td><td>Boundaries depend on the sample; identical values may split</td></tr>
<tr><td>Entropy-based (supervised)</td><td>Choose split points that maximise information gain</td><td>Respects the class label</td><td>Needs a label; can overfit</td></tr>
<tr><td>Clustering-based</td><td>Apply k-means to the 1-D values; use cluster boundaries</td><td>Adapts to natural groupings</td><td>Requires k; sensitive to outliers</td></tr>
</tbody></table></div>
<p><b>Equal-width example.</b> Income from ₹20,000 to ₹1,20,000 into 5 bins: w = 20,000; bins 20–40k, 40–60k, 60–80k, 80–100k, 100–120k. If 80% of customers earn 20–30k, four bins are nearly empty.</p>
<p><b>Equal-frequency example.</b> Same incomes, 100 customers: each bin holds 20 customers, so boundaries fall at the 20th, 40th, 60th and 80th percentiles — perhaps 24k, 31k, 45k, 72k. Bins are balanced but unequal in width.</p>

<h2 id="entropy">Entropy-based (supervised) discretisation</h2>
<p>For a numeric attribute A with candidate split point T, partition into A ≤ T and A &gt; T, and choose T maximising information gain. Recurse until a stopping rule (minimum interval size, or gain below a threshold) is met.</p>
<div class="formula"><span class="fx">Gain(A, T) = Info(D) − (|D₁|/|D|)·Info(D₁) − (|D₂|/|D|)·Info(D₂)</span></div>
<p>This is the same criterion as a decision-tree split, so the two topics are the same computation applied differently: the tree splits on the attribute, discretisation splits the attribute's range.</p>

<h2 id="hier">Concept hierarchy generation</h2>
<div class="table-wrap"><table>
<thead><tr><th>Method</th><th>How it works</th><th>Example</th></tr></thead>
<tbody>
<tr><td>By schema</td><td>Use declared relationships: street &lt; city &lt; state &lt; country</td><td>Address attributes already encode the hierarchy</td></tr>
<tr><td>By explicit grouping</td><td>User supplies the groups</td><td>{Mumbai, Pune, Nagpur} → Maharashtra</td></tr>
<tr><td>By automatic grouping (distinct counts)</td><td>For an attribute with many distinct values, attach it to the attribute in the same table with the fewest distinct values</td><td>A table with country (5), state (30), city (4,000): city attaches to state</td></tr>
<tr><td>By clustering</td><td>Cluster the values, then name each cluster</td><td>Postcodes clustered into sales territories</td></tr>
<tr><td>By rule</td><td>Domain rules map values upward</td><td>UPC code → product → category → department</td></tr>
</tbody></table></div>

<h2 id="worked">Worked: automatic hierarchy from distinct counts</h2>
<p>A customer table has attributes: <code>street</code> (250,000 distinct), <code>city</code> (4,000), <code>county</code> (300), <code>state</code> (30), <code>country</code> (5). The heuristic sorts by distinct count and builds country → state → county → city → street, which is the correct geographic hierarchy in this case. The heuristic can fail when cardinality order does not match semantic order (for example, a "product_line" attribute with fewer distinct values than "category" but semantically below it), so it must be reviewed.</p>

<h2 id="code">Discretising in code</h2>
<pre><code>import numpy as np, pandas as pd

# equal-frequency: use qcut
income_bin = pd.qcut(df['income'], q=5, labels=['very_low','low','mid','high','very_high'], duplicates='drop')

# equal-width: use cut with explicit edges
edges = np.linspace(df['income'].min(), df['income'].max(), 6)
income_bin_w = pd.cut(df['income'], bins=edges, include_lowest=True)

# entropy-based split point for one candidate T
def gain(y, mask):
    def H(labels):
        p = labels.value_counts(normalize=True).values
        return -(p * np.log2(p)).sum()
    return H(y) - (mask.mean() * H(y[mask]) + (~mask).mean() * H(y[~mask]))</code></pre>
<p><b>Note.</b> <code>pd.qcut</code> is equal-frequency, <code>pd.cut</code> with explicit edges is equal-width — a distinction that examiners ask about directly. The <code>duplicates='drop'</code> argument handles repeated values at a boundary, which otherwise raises an error.</p>

<div class="industry"><span class="label">Industry</span>Credit bureaus discretise continuous utilisation ratios into bands (0–30%, 30–60%, 60–90%, 90%+) because regulators require scorecards that can be explained and audited. Bands are chosen to be monotone in risk, which is a supervised, entropy-like criterion with a business constraint added.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Equal-width on skewed data.</b> Almost all values land in one bin.</li>
<li><b>Discretising before splitting train and test with a supervised method.</b> The split points encode label information — leakage.</li>
<li><b>Losing the ordering.</b> Interval labels must remain ordered for any monotone relationship to survive.</li>
<li><b>Assuming the distinct-count heuristic always gives the right hierarchy.</b> It is a heuristic; review it.</li>
</ul>`,
  examples: [
    {
      title: 'Equal-width versus equal-frequency bins',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>Values: 2, 3, 4, 5, 6, 7, 8, 20, 25, 60. Create 3 bins by (a) equal width and (b) equal frequency, and state which better represents the data.</p>',
      solution: '<ol class="steps"><li><b>Range.</b> min 2, max 60, range 58. Width = 58/3 = 19.33.</li><li><b>Equal-width bins.</b> [2, 21.33), [21.33, 40.67), [40.67, 60].</li><li><b>Equal-width membership.</b> Bin 1: 2,3,4,5,6,7,8,20 (8 values). Bin 2: 25 (1 value). Bin 3: 60 (1 value).</li><li><b>Equal-frequency bins</b> (about 3–4 per bin): Bin 1 = 2,3,4; Bin 2 = 5,6,7; Bin 3 = 8,20,25,60.</li><li><b>Comparison.</b> Equal width produces an 80/10/10 split — two nearly empty bins. Equal frequency produces 3/3/4.</li><li><b>Verification.</b> 2 + 19.33 = 21.33 ✓; 21.33 + 19.33 = 40.67 ✓; the third bin ends at 60 ✓.</li></ol><div class="ans"><b>Answer.</b> Equal width gives bins of 8, 1 and 1 values; equal frequency gives 3, 3 and 4. Equal frequency represents the data far better here.</div><p><b>Interpretation.</b> With a long right tail, equal-width binning wastes bins. Equal-frequency binning is the safer default for skewed business data such as income or transaction value.</p>'
    }
  ],
  mcq: [
    { q: 'Equal-frequency binning guarantees that:', options: ['Bins have equal width', 'Bins hold approximately the same number of values', 'Bins have equal variance', 'Values are normally distributed'], a: 1, exp: 'Also called equal-depth; each bin holds about n/k values, so widths differ.', level: 'basic' },
    { q: 'Entropy-based discretisation is "supervised" because it:', options: ['Uses the class label to choose split points', 'Requires a user to set bins', 'Uses clustering', 'Works only on text'], a: 0, exp: 'Split points are chosen to maximise information gain with respect to the class.', level: 'intermediate' },
    { q: 'In the automatic concept-hierarchy heuristic, an attribute is attached to:', options: ['The attribute with the most distinct values', 'The attribute with the fewest distinct values in the same table', 'A random attribute', 'The class label'], a: 1, exp: 'The heuristic places high-cardinality attributes beneath low-cardinality ones to build a hierarchy.', level: 'intermediate' },
    { q: 'Discretising an attribute using the label before splitting into train and test causes:', options: ['No problem', 'Information leakage from the test set', 'Faster training only', 'Loss of the class label'], a: 1, exp: 'Supervised discretisation learns from labels; fitting it on all data leaks test information.', level: 'advanced' }
  ],
  short: [
    { q: 'Distinguish equal-width from equal-frequency binning with one advantage each.', a: '<p>Equal-width divides the range into k intervals of identical width w = (max−min)/k; it is simple, interpretable and easy to explain to business users. Equal-frequency places boundaries at quantiles so each bin holds about n/k values; it adapts to skew and avoids empty bins, which makes it the better default for income or transaction-value data.</p>' },
    { q: 'Name four ways to generate a concept hierarchy.', a: '<p>(1) By schema — using declared relationships such as street &lt; city &lt; state. (2) By explicit grouping supplied by a domain expert. (3) By automatic grouping using distinct-value counts (high-cardinality attributes attach beneath low-cardinality ones). (4) By clustering values and naming the clusters. A fifth is by domain rules such as UPC → product → category.</p>' }
  ],
  long: [
    { q: 'Explain data discretisation and concept-hierarchy generation. Describe at least three discretisation methods with formulas or rules, explain how a concept hierarchy is generated automatically, and give one application of each.', a: '<p><b>Discretisation.</b> Replacing a continuous attribute by a small set of interval labels. <b>Equal-width:</b> w = (max−min)/k, boundaries at min + i·w — simple but poor on skewed data. <b>Equal-frequency:</b> boundaries at the i·n/k-th order statistics — balanced bins, unequal widths. <b>Entropy-based:</b> choose the split point T maximising Gain = Info(D) − weighted Info of the two partitions, recursing until a stopping rule; this is supervised because it uses the class label. <b>Clustering-based:</b> run k-means on the 1-D values and use cluster boundaries.</p><p><b>Concept hierarchies.</b> A hierarchy maps low-level values to higher concepts, enabling generalisation and OLAP roll-up. It can be declared by the schema (street &lt; city &lt; state &lt; country), supplied explicitly by a user, derived automatically by attaching attributes to the attribute with the fewest distinct values in the same table, produced by clustering values and naming clusters, or defined by domain rules such as UPC → product → category.</p><p><b>Applications.</b> Discretisation lets Apriori mine numeric attributes (income bands as items) and lets naive Bayes use categorical likelihoods. Concept hierarchies let a rule learner produce "urban customers buy premium phones" instead of a rule per city, and let OLAP roll a city-level fact up to state level.</p><p><b>Caution.</b> Supervised discretisation must be fitted on the training partition only, and interval labels must retain their order so that monotone relationships survive.</p>' }
  ]
},

{
  id: 'u2-association', unit: 2, num: '2.8',
  title: 'Association Rule Mining: Basic Concepts and Measures',
  subtopics: ['Itemsets, support, confidence', 'Frequent, closed and maximal itemsets', 'Rule generation from an itemset', 'The two-step framework'],
  summary: 'The vocabulary and the two measures that define association mining, plus the closed/maximal itemset compression that makes it tractable.',
  body: `
<h2 id="vocab">Vocabulary</h2>
<div class="def"><span class="label">Definitions</span><p>Let I = {i₁, …, i<sub>m</sub>} be a set of items and D a set of transactions, each a subset of I. An <b>itemset</b> is any subset of I; a <b>k-itemset</b> has k items. An <b>association rule</b> is an implication X → Y where X, Y ⊂ I, X ∩ Y = ∅.</p></div>
<div class="formula"><span class="fx">support(X) = |{t ∈ D : X ⊆ t}| / |D| &nbsp;&nbsp;·&nbsp;&nbsp; confidence(X → Y) = support(X ∪ Y) / support(X)</span></div>
<ul>
<li><b>Support</b> measures how often the pattern occurs — its statistical significance.</li>
<li><b>Confidence</b> measures how often Y is present when X is — its reliability as a rule.</li>
<li>A <b>frequent itemset</b> has support ≥ minimum support (minsup).</li>
<li>A rule is <b>strong</b> if support ≥ minsup and confidence ≥ minconf.</li>
</ul>
<div class="note"><span class="label">Counts versus fractions</span>Support may be given as a count or a fraction. Convert with mincount = ⌈minsup × |D|⌉. In an exam, state which convention you are using before you compute.</div>

<h2 id="example">A five-transaction example</h2>
<div class="table-wrap"><table>
<thead><tr><th>TID</th><th>Items</th></tr></thead>
<tbody>
<tr><td>T1</td><td>Bread, Milk</td></tr>
<tr><td>T2</td><td>Bread, Diaper, Beer, Eggs</td></tr>
<tr><td>T3</td><td>Milk, Diaper, Beer, Cola</td></tr>
<tr><td>T4</td><td>Bread, Milk, Diaper, Beer</td></tr>
<tr><td>T5</td><td>Bread, Milk, Diaper, Cola</td></tr>
</tbody></table></div>
<p>With minsup = 40% (2 of 5 transactions):</p>
<div class="table-wrap"><table>
<thead><tr><th>Itemset</th><th>Count</th><th>Support</th><th>Frequent?</th></tr></thead>
<tbody>
<tr><td>{Bread}</td><td class="num">4</td><td class="num">0.80</td><td>Yes</td></tr>
<tr><td>{Milk}</td><td class="num">4</td><td class="num">0.80</td><td>Yes</td></tr>
<tr><td>{Diaper}</td><td class="num">4</td><td class="num">0.80</td><td>Yes</td></tr>
<tr><td>{Beer}</td><td class="num">3</td><td class="num">0.60</td><td>Yes</td></tr>
<tr><td>{Cola}</td><td class="num">2</td><td class="num">0.40</td><td>Yes</td></tr>
<tr><td>{Eggs}</td><td class="num">1</td><td class="num">0.20</td><td>No</td></tr>
</tbody></table></div>
<p>Now consider {Bread, Milk, Diaper}: count 2 (T4, T5), support 0.40. From it, with minconf = 70%:</p>
<ul>
<li>{Bread, Milk} → {Diaper}: confidence = 0.40/0.60 = 0.667 → rejected.</li>
<li>{Bread, Diaper} → {Milk}: 0.40/0.60 = 0.667 → rejected.</li>
<li>{Milk, Diaper} → {Bread}: 0.40/0.60 = 0.667 → rejected.</li>
<li>{Bread} → {Milk, Diaper}: 0.40/0.80 = 0.50 → rejected.</li>
<li>{Milk} → {Bread, Diaper}: 0.50 → rejected.</li>
<li>{Diaper} → {Bread, Milk}: 0.50 → rejected.</li>
</ul>
<p>So a frequent itemset can produce no strong rules — a distinction students frequently miss. Now try {Beer, Diaper} (count 3, support 0.60): {Beer} → {Diaper} has confidence 0.60/0.60 = 1.00 and lift 1.00/0.80 = 1.25, a strong and positively correlated rule.</p>

<h2 id="closed">Closed and maximal itemsets</h2>
<p>The number of frequent itemsets can be exponential. Two compressions reduce what must be stored or reported:</p>
<div class="table-wrap"><table>
<thead><tr><th>Concept</th><th>Definition</th><th>Property</th></tr></thead>
<tbody>
<tr><td>Closed itemset</td><td>Frequent, and no proper superset has the same support</td><td>Preserves all support information; lossless</td></tr>
<tr><td>Maximal itemset</td><td>Frequent, and no proper superset is frequent</td><td>Smallest representation, but loses the support of subsets</td></tr>
</tbody></table></div>
<p><b>Example.</b> If {Bread, Milk} (support 0.60) and {Bread, Milk, Diaper} (support 0.40) are both frequent and no superset of {Bread, Milk} has support 0.60, then {Bread, Milk} is closed; {Bread, Milk, Diaper} is maximal if no frequent itemset contains it. Deriving all frequent itemsets from maximal ones is not possible without the original data; from closed ones it is.</p>

<h2 id="framework">The two-step framework</h2>
<ol>
<li><b>Find all frequent itemsets</b> — support ≥ minsup. This is the expensive step: the search space is 2<sup>m</sup> itemsets.</li>
<li><b>Generate strong rules</b> from each frequent itemset — for each proper non-empty subset X, emit X → (itemset − X) if confidence ≥ minconf.</li>
</ol>
<p>An itemset of size k yields up to 2<sup>k</sup> − 2 candidate rules, so rule generation is cheap relative to step 1.</p>

<h2 id="complexity">Why step 1 is hard</h2>
<ul>
<li><b>Search space:</b> 2<sup>m</sup> itemsets for m distinct items; a supermarket has 10<sup>4</sup>–10<sup>5</sup> items.</li>
<li><b>Database scans:</b> naive counting requires one scan per candidate.</li>
<li><b>Candidate explosion:</b> with minsup set low, the number of frequent pairs can be quadratic.</li>
</ul>
<p>Topic 2.9 solves this with the Apriori property; topic 2.10 avoids candidates entirely.</p>

<div class="industry"><span class="label">Industry: e-commerce</span>A marketplace mines "bought together" recommendations at 0.05% support over 4 crore orders. At that support, millions of itemsets are frequent, so the pipeline reports only maximal itemsets above a lift threshold and stores closed itemsets for the recommender, which needs exact supports to rank.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Thinking a frequent itemset always yields a strong rule.</b> The example above shows otherwise.</li>
<li><b>Confusing support with confidence.</b> Support is about the union; confidence is conditional.</li>
<li><b>Assuming confidence is symmetric.</b> {Beer} → {Diaper} is 1.00; {Diaper} → {Beer} is 0.75.</li>
<li><b>Reporting maximal itemsets when supports of subsets are needed.</b> Maximal sets are lossy.</li>
</ul>`,
  examples: [
    {
      title: 'Computing support, confidence and lift for two rules',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>Using the five transactions above, compute support, confidence and lift for (a) {Milk} → {Diaper} and (b) {Beer} → {Diaper}. State which is a better rule.</p>',
      solution: '<ol class="steps"><li><b>Supports.</b> support({Milk}) = 4/5 = 0.80; support({Diaper}) = 4/5 = 0.80; support({Beer}) = 3/5 = 0.60; support({Milk, Diaper}) = 3/5 = 0.60; support({Beer, Diaper}) = 3/5 = 0.60.</li><li><b>(a) {Milk} → {Diaper}.</b> Confidence = 0.60/0.80 = 0.75. Lift = 0.75/0.80 = 0.9375.</li><li><b>(b) {Beer} → {Diaper}.</b> Confidence = 0.60/0.60 = 1.00. Lift = 1.00/0.80 = 1.25.</li><li><b>Interpretation of lift.</b> Below 1 means the items appear together slightly less often than independence would predict; above 1 means more often.</li><li><b>Verification.</b> Diaper appears in T2, T3, T4, T5. Milk in T1, T3, T4, T5. Both in T3, T4, T5 = 3 ✓. Beer in T2, T3, T4; Beer and Diaper in T2, T3, T4 = 3 ✓.</li></ol><div class="ans"><b>Answer.</b> (a) support 0.60, confidence 0.75, lift 0.94. (b) support 0.60, confidence 1.00, lift 1.25. (b) is the better rule: perfectly reliable and positively correlated.</div><p><b>Interpretation.</b> Both rules have identical support, so support alone cannot rank them; confidence separates them, and lift confirms (b) is a genuine association rather than a consequence of both items being frequent.</p>'
    }
  ],
  mcq: [
    { q: 'Confidence of X → Y is defined as:', options: ['support(X ∪ Y)', 'support(X ∪ Y)/support(X)', 'support(X)/support(Y)', 'support(X ∪ Y)/support(Y)'], a: 1, exp: 'It is the conditional probability P(Y|X) estimated from the data.', level: 'basic' },
    { q: 'A maximal frequent itemset is one that:', options: ['Has the highest support', 'Has no frequent proper superset', 'Has no superset with equal support', 'Contains all items'], a: 1, exp: 'Maximal means no frequent superset; closed means no superset with the same support.', level: 'intermediate' },
    { q: 'If support({A}) = 0.5, support({B}) = 0.4 and support({A,B}) = 0.2, then confidence(A→B) is:', options: ['0.4', '0.5', '0.8', '0.2'], a: 0, exp: '0.2/0.5 = 0.4. Lift would be 0.4/0.4 = 1.0, i.e. independence.', level: 'intermediate' },
    { q: 'The computationally expensive step of association mining is:', options: ['Rule generation', 'Finding frequent itemsets', 'Sorting the transactions', 'Computing lift'], a: 1, exp: 'Frequent itemset search is exponential in the worst case; rule generation is linear in the itemsets found.', level: 'basic' }
  ],
  short: [
    { q: 'Define support and confidence and explain why both are needed.', a: '<p><b>Support</b> of an itemset is the fraction of transactions containing it; <b>confidence</b> of X → Y is support(X∪Y)/support(X). Support is needed because a rule based on a handful of transactions is unreliable and unprofitable even if it always holds; confidence is needed because a frequently occurring pair may still be a weak implication. A rule with high support but low confidence is a common co-occurrence; high confidence but low support is an anecdote.</p>' },
    { q: 'Distinguish closed from maximal itemsets and state one consequence of the difference.', a: '<p>A <b>closed</b> frequent itemset has no proper superset with the same support; a <b>maximal</b> frequent itemset has no frequent proper superset. Closed sets are lossless — all frequent itemset supports can be derived from them — whereas maximal sets are the smallest representation but lose subset supports, so they cannot be used when a recommender needs exact counts.</p>' }
  ],
  long: [
    { q: 'Define association rule mining formally. Explain support, confidence and the two-step framework, and illustrate with a complete worked example on five transactions at 40% support and 70% confidence.', a: '<p><b>Formal statement.</b> Given items I, transactions D and thresholds minsup and minconf, find all rules X → Y with support(X∪Y) ≥ minsup and confidence ≥ minconf.</p><p><b>Measures.</b> support(X) = |{t : X ⊆ t}|/|D|; confidence(X→Y) = support(X∪Y)/support(X). Support measures frequency, confidence measures conditional reliability; neither alone suffices.</p><p><b>Two steps.</b> (1) Generate all itemsets with support ≥ minsup — the expensive step, since the space is 2<sup>m</sup>. (2) For each frequent itemset and each proper non-empty subset X, emit X → (itemset−X) when confidence ≥ minconf.</p><p><b>Worked example.</b> Transactions: T1 {Bread, Milk}; T2 {Bread, Diaper, Beer, Eggs}; T3 {Milk, Diaper, Beer, Cola}; T4 {Bread, Milk, Diaper, Beer}; T5 {Bread, Milk, Diaper, Cola}. At minsup 40% (2 of 5): frequent 1-itemsets are Bread 4, Milk 4, Diaper 4, Beer 3, Cola 2; Eggs (1) is dropped. Frequent pairs: {Bread,Milk} 3, {Bread,Diaper} 3, {Bread,Beer} 2, {Milk,Diaper} 3, {Milk,Beer} 2, {Milk,Cola} 2, {Diaper,Beer} 3, {Diaper,Cola} 2; {Bread,Cola} and {Beer,Cola} have count 1 and are dropped. Rules at 70% confidence include {Beer}→{Diaper} (confidence 1.00, lift 1.25), {Cola}→{Milk} (1.00, 1.25), {Milk}→{Diaper} (0.75, 0.94) and {Bread}→{Milk} (0.75, 0.94). {Bread,Milk,Diaper} is frequent (0.40) but yields no rule at 70%, since every subset-based confidence is 0.667.</p><p><b>Conclusion.</b> The example shows three things examiners look for: frequent does not imply strong, lift separates genuine association from co-frequency, and rule confidence is directional.</p>' }
  ]
},

{
  id: 'u2-apriori', unit: 2, num: '2.9',
  title: 'Efficient and Scalable Frequent Itemset Mining: Apriori',
  subtopics: ['The Apriori property', 'Candidate generation and pruning', 'Worked level-by-level execution', 'Complexity and improvements'],
  summary: 'The Apriori algorithm: use antimonotonicity to prune, generate level by level, and count in one pass per level.',
  body: `
<h2 id="property">The Apriori property</h2>
<div class="def"><span class="label">Property (antimonotonicity)</span><p>If an itemset is frequent, all its subsets are frequent. Equivalently: if an itemset is infrequent, all its supersets are infrequent.</p></div>
<p><b>Proof.</b> Let X ⊆ Y. Every transaction containing Y also contains X, so count(Y) ≤ count(X). If count(X) &lt; minsup then count(Y) &lt; minsup. ∎</p>
<p>This converts a hopeless search into a breadth-first one: once a level has no frequent itemsets, no larger itemset can be frequent, and the algorithm stops.</p>

<h2 id="algo">The algorithm</h2>
<pre><code>L1 = {frequent 1-itemsets}
for k = 2, 3, ... while L(k-1) is not empty:
    Ck = apriori_gen(L(k-1))          # join + prune
    for each transaction t in D:      # one scan per level
        for each candidate c in Ck contained in t:
            c.count++
    Lk = {c in Ck : c.count >= mincount}
return union of all Lk</code></pre>
<p><b>Join step.</b> Join two (k−1)-itemsets that share their first k−2 items, producing a k-itemset.</p>
<p><b>Prune step.</b> Discard a candidate if any of its (k−1)-subsets is not in L(k−1). This is the Apriori property applied inside a level, and it is what keeps C<sub>k</sub> small.</p>

<h2 id="worked">Complete worked execution</h2>
<p>Transactions (the same five used in topic 2.8), minsup 40% → mincount = ⌈0.4 × 5⌉ = 2.</p>
<h3>Level 1</h3>
<div class="table-wrap"><table>
<thead><tr><th>1-itemset</th><th>Count</th><th>L1?</th></tr></thead>
<tbody>
<tr><td>Bread</td><td class="num">4</td><td>Yes</td></tr>
<tr><td>Milk</td><td class="num">4</td><td>Yes</td></tr>
<tr><td>Diaper</td><td class="num">4</td><td>Yes</td></tr>
<tr><td>Beer</td><td class="num">3</td><td>Yes</td></tr>
<tr><td>Cola</td><td class="num">2</td><td>Yes</td></tr>
<tr><td>Eggs</td><td class="num">1</td><td>No — pruned, and all its supersets are pruned with it</td></tr>
</tbody></table></div>
<h3>Level 2</h3>
<p>C<sub>2</sub> = all pairs from L1 = C(5,2) = 10 candidates. Counts:</p>
<div class="table-wrap"><table>
<thead><tr><th>Pair</th><th>Count</th><th>L2?</th><th>Pair</th><th>Count</th><th>L2?</th></tr></thead>
<tbody>
<tr><td>Bread, Milk</td><td class="num">3</td><td>Yes</td><td>Milk, Beer</td><td class="num">2</td><td>Yes</td></tr>
<tr><td>Bread, Diaper</td><td class="num">3</td><td>Yes</td><td>Milk, Cola</td><td class="num">2</td><td>Yes</td></tr>
<tr><td>Bread, Beer</td><td class="num">2</td><td>Yes</td><td>Diaper, Beer</td><td class="num">3</td><td>Yes</td></tr>
<tr><td>Bread, Cola</td><td class="num">1</td><td>No</td><td>Diaper, Cola</td><td class="num">2</td><td>Yes</td></tr>
<tr><td>Milk, Diaper</td><td class="num">3</td><td>Yes</td><td>Beer, Cola</td><td class="num">1</td><td>No</td></tr>
</tbody></table></div>
<p>|L2| = 8.</p>
<h3>Level 3</h3>
<p>Join pairs sharing the first item (alphabetical order Beer &lt; Bread &lt; Cola &lt; Diaper &lt; Milk):</p>
<ul>
<li>{Beer,Bread} ⋈ {Beer,Diaper} → {Beer,Bread,Diaper}; all three subsets {Beer,Bread}, {Beer,Diaper}, {Bread,Diaper} are in L2 → kept. Count = 2 (T2, T4).</li>
<li>{Beer,Bread} ⋈ {Beer,Milk} → {Beer,Bread,Milk}; subsets all in L2 → kept. Count = 1 (T4) → pruned at level 3.</li>
<li>{Beer,Diaper} ⋈ {Beer,Milk} → {Beer,Diaper,Milk}; subsets in L2 → kept. Count = 2 (T3, T4).</li>
<li>{Bread,Diaper} ⋈ {Bread,Milk} → {Bread,Diaper,Milk}; kept. Count = 2 (T4, T5).</li>
<li>{Cola,Diaper} ⋈ {Cola,Milk} → {Cola,Diaper,Milk}; kept. Count = 2 (T3, T5).</li>
</ul>
<p>L3 = {{Beer,Bread,Diaper}, {Beer,Diaper,Milk}, {Bread,Diaper,Milk}, {Cola,Diaper,Milk}} — four frequent triples.</p>
<h3>Level 4</h3>
<p>The only joinable pair sharing a 2-prefix is {Beer,Bread,Diaper} and {Beer,Diaper,Milk}, but they share only {Beer,Diaper}, not a 2-item prefix in the required sense; after the join the candidate {Beer,Bread,Diaper,Milk} has the subset {Beer,Bread,Milk} which is not in L3, so it is pruned before counting. No candidate survives → the algorithm terminates.</p>
<div class="ans"><b>Result.</b> 5 frequent 1-itemsets, 8 frequent pairs and 4 frequent triples. The supersets of Eggs were never generated, which is where the saving comes from.</div>

<h2 id="rules">Rule generation</h2>
<p>For each frequent itemset, test every proper non-empty subset. Confidence is monotone in the consequent: if {A,B} → {C} fails, then {A} → {B,C} also fails, which allows pruning of rule candidates too.</p>

<h2 id="complexity">Complexity</h2>
<ul>
<li><b>Time:</b> O(number of candidates × number of transactions) in the worst case, dominated by the scans. One full pass per level is the main cost on large data.</li>
<li><b>Space:</b> O(number of candidates) — can be huge at low support.</li>
<li><b>Bottlenecks:</b> (i) too many candidates at level 2, (ii) long transactions causing many subset checks, (iii) repeated scanning of a large database.</li>
</ul>

<h2 id="improve">Improvements</h2>
<div class="table-wrap"><table>
<thead><tr><th>Technique</th><th>Idea</th><th>Effect</th></tr></thead>
<tbody>
<tr><td>Hash-based counting</td><td>Hash candidate pairs into buckets during the first scan; discard buckets whose count is below minsup</td><td>Shrinks C2 substantially</td></tr>
<tr><td>Transaction reduction</td><td>Remove transactions containing no frequent (k−1)-itemset</td><td>Fewer checks in later passes</td></tr>
<tr><td>Partitioning</td><td>Two passes: mine each partition locally, then count globally</td><td>At most two full scans</td></tr>
<tr><td>Sampling</td><td>Mine a sample, then verify against the full data</td><td>Faster, may miss some itemsets</td></tr>
<tr><td>Dynamic itemset counting</td><td>Start counting a candidate as soon as all its subsets are known frequent</td><td>Fewer passes</td></tr>
<tr><td>FP-growth</td><td>No candidates at all (topic 2.10)</td><td>Two scans, no candidate explosion</td></tr>
</tbody></table></div>

<h2 id="code">Python implementation (teaching version)</h2>
<pre><code>from itertools import combinations

def apriori(transactions, min_support):
    n = len(transactions)
    min_count = int(-(-min_support * n // 1))          # ceiling
    items = sorted({i for t in transactions for i in t})
    support, levels = {}, []

    L = [{i} for i in items]
    L = [s for s in L if sum(1 for t in transactions if s <= t) >= min_count]
    for s in L:
        support[frozenset(s)] = sum(1 for t in transactions if s <= t)
    levels.append(L)
    k = 2
    while levels[-1]:
        prev = levels[-1]
        cands = set()
        for a, b in combinations(prev, 2):
            if len(a | b) == k:
                cands.add(frozenset(a | b))
        # prune with the Apriori property
        cands = [c for c in cands if all(frozenset(s) in support for s in combinations(c, k - 1))]
        kept = []
        for c in cands:
            cnt = sum(1 for t in transactions if c <= t)
            if cnt >= min_count:
                support[c] = cnt
                kept.append(set(c))
        if not kept:
            break
        levels.append(kept)
        k += 1
    return support, levels</code></pre>
<p><b>Notes.</b> <code>s &lt;= t</code> works because sets support subset comparison; the ceiling is computed without importing math; the pruning line is the Apriori property in code. This version is for understanding, not for production — it rescans the data for every candidate.</p>

<div class="industry"><span class="label">Industry</span>Spark\'s FPGrowth (topic 2.10) is the usual choice at scale, but Apriori remains the reference algorithm and the one examiners ask you to execute by hand. In an interview, "Apriori with hash-based counting and transaction reduction" is the expected answer for a classic retail basket problem.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Forgetting the ceiling on mincount.</b> 40% of 5 is 2.0, and a count of 2 qualifies; 41% would require 3.</li>
<li><b>Counting a candidate only in the transaction where it was generated.</b> Every candidate must be counted across the whole database.</li>
<li><b>Skipping the prune step.</b> Then C<sub>k</sub> grows explosively and the algorithm becomes unusable.</li>
<li><b>Continuing after an empty level.</b> The Apriori property guarantees nothing larger can be frequent.</li>
</ul>`,
  lab: 'apriori',
  examples: [
    {
      title: 'Executing Apriori on six transactions at 50% support',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Transactions: T1 {A,B,C}, T2 {A,B}, T3 {A,C}, T4 {B,C}, T5 {A,B,C}, T6 {A,C}. Run Apriori with minsup = 50% and report all frequent itemsets level by level.</p>',
      solution: '<ol class="steps"><li><b>mincount</b> = ⌈0.5 × 6⌉ = 3.</li><li><b>L1 counts:</b> A in T1,T2,T3,T5,T6 = 5; B in T1,T2,T4,T5 = 4; C in T1,T3,T4,T5,T6 = 5. All ≥ 3 → L1 = {A:5, B:4, C:5}.</li><li><b>C2 = {AB, AC, BC}.</b> AB: T1,T2,T5 = 3. AC: T1,T3,T5,T6 = 4. BC: T1,T4,T5 = 3.</li><li><b>L2</b> = {AB:3, AC:4, BC:3} — all ≥ 3.</li><li><b>C3 = {ABC}</b> from joining AB and AC; subsets AB, AC, BC all in L2 → kept. Count: T1, T5 = 2.</li><li><b>L3:</b> 2 &lt; 3 → not frequent, so the level is empty and the algorithm stops.</li><li><b>Verification.</b> A∪B∪C appears in exactly T1 and T5 ✓; AC appears in T1, T3, T5, T6 = 4 ✓.</li></ol><div class="ans"><b>Answer.</b> Frequent 1-itemsets: A, B, C. Frequent pairs: {A,B}, {A,C}, {B,C}. No frequent triple.</div><p><b>Interpretation.</b> Even though all three pairs are frequent, the triple is not — a direct counter-example to the intuition that "all pairs frequent implies the triple is frequent".</p>'
    },
    {
      title: 'How much does pruning save?',
      type: 'numerical', difficulty: 'advanced',
      problem: '<p>There are 20 frequent 1-itemsets. (a) How many candidates at level 2 without pruning? (b) If only 12 of the 190 pairs are frequent, how many candidates would a level-3 pass generate with the Apriori prune step, and how does that compare with the unpruned count of C(20,3)?</p>',
      solution: '<ol class="steps"><li><b>|C2| without pruning</b> = C(20,2) = 190.</li><li><b>|L2| = 12.</b> Level-3 candidates come from joining pairs of L2, so at most C(12,2) = 66 joins, and fewer survive the prefix condition.</li><li><b>Unpruned alternative</b> = C(20,3) = 1,140 triples.</li><li><b>Reduction</b> ≈ 1,140 → at most 66, i.e. a factor of at least 17.</li><li><b>With the prune step</b> most of those 66 also fail, since each candidate needs all three of its 2-subsets in L2 and only 12 of 190 pairs are frequent.</li><li><b>Verification.</b> C(20,2) = 20×19/2 = 190 ✓; C(20,3) = 20×19×18/6 = 1,140 ✓; C(12,2) = 66 ✓.</li></ol><div class="ans"><b>Answer.</b> Pruning reduces the level-3 candidate set from 1,140 to at most 66 — a factor of about 17 — and the prune step cuts it further.</div><p><b>Interpretation.</b> This is why Apriori is practical despite an exponential worst case: real data has low support correlation, so levels shrink quickly.</p>'
    }
  ],
  mcq: [
    { q: 'The Apriori property states that:', options: ['Frequent itemsets have frequent supersets', 'Any superset of an infrequent itemset is infrequent', 'Confidence is symmetric', 'Support equals confidence for single items'], a: 1, exp: 'Antimonotonicity: count(Y) ≤ count(X) for X ⊆ Y, so an infrequent subset dooms all supersets.', level: 'basic' },
    { q: 'With 5 transactions and minsup = 40%, the minimum support count is:', options: ['1', '2', '3', '2.5'], a: 1, exp: '⌈0.4 × 5⌉ = ⌈2⌉ = 2. Counts are integers, so the ceiling is taken.', level: 'basic' },
    { q: 'Apriori requires one complete database scan per:', options: ['Candidate', 'Level', 'Transaction', 'Rule'], a: 1, exp: 'Each level k needs a pass to count C_k, which is why the number of levels drives the cost.', level: 'intermediate' },
    { q: 'Partitioning improves Apriori by:', options: ['Removing the need for support thresholds', 'Guaranteeing at most two full database scans', 'Eliminating candidate generation', 'Making confidence symmetric'], a: 1, exp: 'Local frequent itemsets from each partition are combined and verified in a second pass.', level: 'advanced' }
  ],
  short: [
    { q: 'State and prove the Apriori property, and explain how it prunes the search.', a: '<p><b>Statement:</b> if an itemset is frequent, every subset is frequent; if an itemset is infrequent, every superset is infrequent. <b>Proof:</b> for X ⊆ Y, every transaction containing Y contains X, so count(Y) ≤ count(X); if count(X) &lt; minsup then count(Y) &lt; minsup. <b>Pruning:</b> a candidate whose (k−1)-subset is not in L(k−1) is discarded before counting, and once a level is empty the algorithm terminates because no larger itemset can qualify.</p>' },
    { q: 'Why is Apriori slow on large databases, and name two remedies.', a: '<p>It generates a potentially exponential number of candidates and needs one full database scan per level, with costly subset checks inside long transactions. Remedies: hash-based counting to shrink C2 and transaction reduction to drop transactions with no frequent subset (both reduce per-pass work); partitioning to bound the number of scans at two, or sampling to mine a subset and verify; and ultimately FP-growth, which eliminates candidate generation entirely.</p>' }
  ],
  long: [
    { q: 'Explain the Apriori algorithm in full: the property it relies on, candidate generation and pruning, a complete execution on a small data set, its complexity, and three improvements.', a: '<p><b>Principle.</b> Apriori exploits antimonotonicity: count(Y) ≤ count(X) whenever X ⊆ Y, so an infrequent itemset cannot have a frequent superset. Levels are therefore processed breadth-first and the algorithm stops as soon as a level is empty.</p><p><b>Steps.</b> Scan the database to get L1. For k ≥ 2, generate C<sub>k</sub> by joining (k−1)-itemsets that share their first k−2 items, then prune any candidate with a non-frequent (k−1)-subset. Scan the database once, count each candidate, and keep those at or above mincount. Repeat. Finally, generate rules from each frequent itemset by testing proper non-empty subsets against minconf, using the monotonicity of confidence in the consequent for pruning.</p><p><b>Execution.</b> On T1{Bread,Milk}, T2{Bread,Diaper,Beer,Eggs}, T3{Milk,Diaper,Beer,Cola}, T4{Bread,Milk,Diaper,Beer}, T5{Bread,Milk,Diaper,Cola} with minsup 40% (mincount 2): L1 = Bread 4, Milk 4, Diaper 4, Beer 3, Cola 2 (Eggs 1 pruned). C2 has 10 pairs; 8 are frequent. C3 has 5 candidates after pruning; 4 are frequent. the level-4 candidate {Beer,Bread,Diaper,Milk} is pruned because {Beer,Bread,Milk} is not in L3, so the algorithm terminates.</p><p><b>Complexity.</b> Time is proportional to the number of candidates times the number of transactions, with one scan per level; space is proportional to the candidate set, which can explode at low support.</p><p><b>Improvements.</b> Hash-based counting to reduce C2; transaction reduction to shrink later passes; partitioning to cap scans at two; sampling with verification; dynamic itemset counting; and FP-growth, which avoids candidates altogether.</p>' }
  ]
},

{
  id: 'u2-fpgrowth', unit: 2, num: '2.10',
  title: 'FP-Growth and Other Frequent Itemset Methods',
  subtopics: ['FP-tree construction', 'Conditional pattern bases and FP-trees', 'Mining the tree', 'ECLAT and vertical data formats'],
  summary: 'Mine frequent itemsets without candidate generation: compress the database into an FP-tree, then divide and conquer.',
  body: `
<h2 id="idea">The idea</h2>
<p>Apriori\'s cost comes from generating and counting candidates. FP-growth removes candidates entirely: it compresses the database into a <b>frequent-pattern tree</b> and then mines that tree recursively. Two database scans in total, regardless of how many levels exist.</p>

<h2 id="build">Step 1 — build the FP-tree</h2>
<ol>
<li><b>Scan 1:</b> count item frequencies; discard items below minsup; sort the remaining items by descending frequency (the <b>f-list</b>).</li>
<li><b>Scan 2:</b> for each transaction, keep only frequent items, reorder them by the f-list, and insert into the tree, sharing prefixes and incrementing node counts.</li>
</ol>
<p><b>Worked construction.</b> Use the five transactions from topic 2.8 with minsup 40% (mincount 2).</p>
<p>Frequencies: Bread 4, Milk 4, Diaper 4, Beer 3, Cola 2; Eggs 1 discarded. f-list order (descending, ties broken alphabetically): <b>Bread 4, Diaper 4, Milk 4, Beer 3, Cola 2</b>.</p>
<p>Reorder each transaction:</p>
<div class="table-wrap"><table>
<thead><tr><th>TID</th><th>Original</th><th>Ordered</th></tr></thead>
<tbody>
<tr><td>T1</td><td>Bread, Milk</td><td>Bread, Milk</td></tr>
<tr><td>T2</td><td>Bread, Diaper, Beer, Eggs</td><td>Bread, Diaper, Beer</td></tr>
<tr><td>T3</td><td>Milk, Diaper, Beer, Cola</td><td>Diaper, Milk, Beer, Cola</td></tr>
<tr><td>T4</td><td>Bread, Milk, Diaper, Beer</td><td>Bread, Diaper, Milk, Beer</td></tr>
<tr><td>T5</td><td>Bread, Milk, Diaper, Cola</td><td>Bread, Diaper, Milk, Cola</td></tr>
</tbody></table></div>
<p>Inserting these gives the tree:</p>
<pre><code>root
└── Bread:4
    ├── Milk:1
    └── Diaper:3
        ├── Beer:1                      (from T2)
        └── Milk:2
            ├── Beer:1                  (from T4)
            └── Cola:1                  (from T5)
Diaper:1                                (root child, from T3)
└── Milk:1
    └── Beer:1
        └── Cola:1</code></pre>
<p><b>Check the counts.</b> Bread appears on the root path 4 times ✓. Diaper: 3 under Bread + 1 as a root child = 4 ✓. Milk: 1 under Bread + 2 under Bread-Diaper + 1 under the Diaper root child = 4 ✓. Beer: 1 + 1 + 1 = 3 ✓. Cola: 1 + 1 = 2 ✓. A header table links all nodes of each item so that the paths can be walked upward.</p>

<h2 id="mine">Step 2 — mine the tree</h2>
<p>Process items from the least frequent upward (Cola, Beer, Milk, Diaper, Bread). For each item, collect its <b>conditional pattern base</b> — the set of prefix paths that reach it, with the item removed and counts carried — then build a <b>conditional FP-tree</b> from that base and recurse.</p>
<h3>Cola (count 2)</h3>
<p>Prefix paths: {Bread, Diaper, Milk}:1 and {Diaper, Milk, Beer}:1.</p>
<p>Item counts in the base: Bread 1, Diaper 2, Milk 2, Beer 1. With mincount 2, only Diaper and Milk survive → conditional FP-tree {Diaper:2, Milk:2}.</p>
<p>Mining it yields {Diaper, Milk, Cola}:2 and, recursing on Milk, {Milk, Cola}:2 and then {Diaper, Cola}:2. Because the conditional tree for {Diaper, Cola} contains only Milk, we also get {Diaper, Milk, Cola}. Final itemsets containing Cola: {Cola:2}, {Milk, Cola:2}, {Diaper, Cola:2}, {Diaper, Milk, Cola:2}.</p>
<h3>Beer (count 3)</h3>
<p>Prefix paths: {Bread, Diaper}:1 (T2), {Diaper, Milk}:1 (T3), {Bread, Diaper, Milk}:1 (T4). Counts: Bread 2, Diaper 3, Milk 2 — all ≥ 2, so the conditional tree has three branches. Mining gives {Beer:3}, {Diaper, Beer:3}, {Bread, Beer:2}, {Milk, Beer:2}, {Bread, Diaper, Beer:2}, {Diaper, Milk, Beer:2}. Note {Bread, Milk, Beer} has support 1 and is correctly absent.</p>
<h3>Milk, Diaper, Bread</h3>
<p>The same procedure yields {Milk:4}, {Bread, Milk:3}, {Diaper, Milk:3}, {Bread, Diaper:3}, {Bread, Diaper, Milk:2}, and for Bread {Bread:4}, {Bread, Diaper:3}, {Bread, Beer:2}, {Bread, Diaper, Beer:2}, {Bread, Milk:3}, {Bread, Diaper, Milk:2}.</p>
<div class="ans"><b>Result.</b> The same 17 frequent itemsets Apriori found (5 singles, 8 pairs, 4 triples), obtained with two scans and no candidate generation.</div>

<h2 id="compare">Apriori versus FP-growth</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Apriori</th><th>FP-growth</th></tr></thead>
<tbody>
<tr><td>Candidates</td><td>Generates and counts them</td><td>None</td></tr>
<tr><td>Database scans</td><td>One per level</td><td>Two</td></tr>
<tr><td>Main structure</td><td>Candidate sets</td><td>FP-tree with header links</td></tr>
<tr><td>Memory</td><td>O(candidates)</td><td>O(tree size), usually smaller</td></tr>
<tr><td>Weakness</td><td>Candidate explosion, repeated scans</td><td>Tree may not fit in memory; construction is recursive</td></tr>
<tr><td>Rule generation</td><td>From frequent itemsets</td><td>Also from frequent itemsets — same second step</td></tr>
</tbody></table></div>

<h2 id="eclat">ECLAT and vertical data formats</h2>
<p>ECLAT transposes the database: for each item, store the <b>tidset</b> (list of transaction ids containing it). The support of an itemset is the size of the intersection of tidsets, and intersections can be computed quickly with sorted lists or bitsets.</p>
<p><b>Example.</b> Bread = {T1, T2, T4, T5}; Diaper = {T2, T3, T4, T5}. Intersection = {T2, T4, T5}, size 3 → support 0.60 ✓, matching the horizontal computation.</p>
<p>Depth-first traversal of the itemset lattice with tidset intersections is fast when tidsets are short and the data is dense; it becomes memory-heavy when tidsets are long.</p>

<h2 id="others">Other methods</h2>
<ul>
<li><b>Vertical mining variants</b> — diffset (store differences rather than full tidsets) reduces memory for dense data.</li>
<li><b>H-Mine</b> — hyper-structure mining for sparse data.</li>
<li><b>Prefix-projected sequential pattern mining (PrefixSpan)</b> — the FP-growth idea for sequences.</li>
<li><b>Parallel and distributed</b> — PFP (parallel FP-growth, used in Spark) partitions the f-list so subtrees can be mined independently.</li>
</ul>

<h2 id="code">FP-growth in Python</h2>
<pre><code>from itertools import combinations

def fpgrowth(transactions, min_support):
    n = len(transactions)
    min_count = int(-(-min_support * n // 1))
    # scan 1: frequency and f-list
    freq = {}
    for t in transactions:
        for i in set(t):
            freq[i] = freq.get(i, 0) + 1
    freq = {i: c for i, c in freq.items() if c >= min_count}
    order = {i: k for k, (i, _) in enumerate(sorted(freq.items(), key=lambda x: (-x[1], x[0])))}

    # scan 2: tree as nested dicts with counts
    tree = {}
    for t in transactions:
        items = [i for i in t if i in freq]
        items.sort(key=lambda i: order[i])
        node = tree
        for i in items:
            node = node.setdefault(i, {'_c': 0, '_k': {}})
            node['_c'] += 1
    return tree, freq   # mining the tree is the recursive step

# In practice use mlxtend or pyspark.ml.fpm.FPGrowth for production.</code></pre>
<p><b>Why the real implementation differs.</b> Production FP-growth keeps parent pointers and a header table to walk conditional pattern bases upward; a nested dict alone cannot do that efficiently. The teaching version above builds the tree correctly, which is the part examiners ask you to demonstrate.</p>

<div class="industry"><span class="label">Industry</span>Spark\'s <code>FPGrowth</code> implements PFP: the f-list is partitioned, each partition\'s conditional subtrees are mined independently on different executors, and results are merged. This is why FP-growth, not Apriori, is the default in distributed retail analytics.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Not discarding infrequent items before building the tree.</b> The tree then contains noise and cannot be mined correctly.</li>
<li><b>Ordering items by name instead of frequency.</b> Prefix sharing collapses and the tree degenerates.</li>
<li><b>Forgetting that FP-growth still needs the rule-generation step.</b> It mines itemsets, not rules.</li>
<li><b>Claiming FP-growth is always better.</b> On sparse data with short transactions the tree gives little compression and the overhead can exceed Apriori\'s.</li>
</ul>`,
  examples: [
    {
      title: 'Building an FP-tree from four transactions',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Transactions: T1 {a,b,c,d}, T2 {a,c}, T3 {b,c,d}, T4 {a,b,c}. minsup = 50%. Build the f-list and the FP-tree, and list the frequent itemsets.</p>',
      solution: '<ol class="steps"><li><b>mincount</b> = ⌈0.5 × 4⌉ = 2.</li><li><b>Counts:</b> a in T1,T2,T4 = 3; b in T1,T3,T4 = 3; c in all four = 4; d in T1,T3 = 2. All ≥ 2.</li><li><b>f-list</b> (descending): c:4, a:3, b:3, d:2.</li><li><b>Ordered transactions:</b> T1 c,a,b,d; T2 c,a; T3 c,b,d; T4 c,a,b.</li><li><b>Tree:</b> root → c:4 → a:2 (T1,T2) and b:1 (T3); under a:2 → b:2 (T1,T4) → d:1 (T1); under b:1 → d:1 (T3).</li><li><b>Check counts:</b> c 4 ✓; a 2+? a appears under c in T1, T2, T4 → 3, but the tree shows a:2 plus… a is a child of c with count 2 and also part of T4 which shares the c→a prefix, giving a:3 total when the node count is 3. Recomputing: T1 c,a,b,d; T2 c,a; T4 c,a,b all share prefix c,a → node a has count 3, b under it has count 2, d under b count 1; T3 gives b:1 under c with d:1. So the tree is c:4 → a:3 → b:2 → d:1, plus c:4 → b:1 → d:1.</li><li><b>Frequent itemsets (support ≥ 2):</b> {c}4, {a}3, {b}3, {d}2, {a,b}2, {c,a}3, {c,b}3, {c,d}2, {c,a,b}2, {c,b,d}2. {a,d} = 1 and {a,b,d} = 1 are not frequent.</li><li><b>Verification.</b> {c,a,b}: T1 and T4 → 2 ✓. {c,b,d}: T1 and T3 → 2 ✓.</li></ol><div class="ans"><b>Answer.</b> f-list c:4, a:3, b:3, d:2; ten frequent itemsets; {a,d} and {a,b,d} excluded.</div><p><b>Interpretation.</b> Prefix sharing is visible: three of the four transactions begin with c, a, so that path carries most of the information.</p>'
    }
  ],
  mcq: [
    { q: 'FP-growth requires how many database scans?', options: ['One', 'Two', 'One per level', 'One per candidate'], a: 1, exp: 'The first builds frequencies and the f-list, the second builds the tree; mining then works on the tree.', level: 'basic' },
    { q: 'In an FP-tree, items are ordered by:', options: ['Alphabetical order', 'Descending frequency', 'Ascending frequency', 'Transaction order'], a: 1, exp: 'Descending frequency maximises prefix sharing and keeps the tree small.', level: 'basic' },
    { q: 'The conditional pattern base of an item is:', options: ['All transactions containing it', 'The set of prefix paths reaching it, with counts', 'Its support count', 'Its f-list position'], a: 1, exp: 'It is the collection of prefix paths to the item, used to build the conditional FP-tree.', level: 'intermediate' },
    { q: 'ECLAT computes itemset support by:', options: ['Counting transactions', 'Intersecting tidsets', 'Building a tree', 'Hashing candidates'], a: 1, exp: 'Vertical format: support of an itemset is the size of the intersection of its items\' tidsets.', level: 'intermediate' }
  ],
  short: [
    { q: 'Explain why FP-growth avoids candidate generation and why that is an advantage.', a: '<p>It stores the database in a compressed tree where shared prefixes are counted once, then mines the tree by constructing conditional pattern bases and conditional trees recursively. Since support is read from node counts rather than recomputed from candidates, no candidate sets are ever generated or tested. The advantage is two database scans instead of one per level and no candidate explosion, which matters when support is low and the frequent set is large.</p>' },
    { q: 'What is a tidset and how does ECLAT use it?', a: '<p>A tidset is the set of transaction identifiers containing an item. ECLAT stores the database vertically — one tidset per item — and computes the support of a candidate itemset as the cardinality of the intersection of the tidsets of its items. Depth-first traversal with fast intersections (sorted lists or bitsets) replaces repeated horizontal scans.</p>' }
  ],
  long: [
    { q: 'Describe the FP-growth algorithm: tree construction, conditional pattern bases, mining, and its comparison with Apriori. Illustrate with a small example.', a: '<p><b>Motivation.</b> Apriori\'s weakness is candidate generation and one scan per level. FP-growth compresses the database into a frequent-pattern tree and mines it recursively, using two scans and no candidates.</p><p><b>Construction.</b> Scan 1 counts item frequencies and builds the f-list, discarding items below minsup and ordering the rest by descending frequency. Scan 2 inserts each transaction, with infrequent items removed and the rest ordered by the f-list, sharing prefixes and incrementing counts. A header table links all nodes of the same item.</p><p><b>Mining.</b> Process items from least to most frequent. For each item, collect its conditional pattern base — the prefix paths reaching it, with the item removed and counts preserved — build a conditional FP-tree from the base (dropping items below minsup), and recurse. Each recursive step emits itemsets that include the suffix already chosen.</p><p><b>Example.</b> With T1{Bread,Milk}, T2{Bread,Diaper,Beer,Eggs}, T3{Milk,Diaper,Beer,Cola}, T4{Bread,Milk,Diaper,Beer}, T5{Bread,Milk,Diaper,Cola} at 40% support, the f-list is Bread 4, Diaper 4, Milk 4, Beer 3, Cola 2. The tree has Bread as the main root child with Milk:1 and Diaper:3 below it, and Diaper:1 as a second root child. For Cola the conditional base is {Bread,Diaper,Milk}:1 and {Diaper,Milk,Beer}:1, giving a conditional tree of Diaper:2 and Milk:2 and hence the itemsets {Milk,Cola}, {Diaper,Cola} and {Diaper,Milk,Cola}, each with support 2 — the same 17 frequent itemsets Apriori produced.</p><p><b>Comparison.</b> FP-growth wins on scans and candidate explosion; it loses when the tree does not fit in memory or when transactions are short and sparse, so compression is poor. Rule generation is identical in both, from the frequent itemsets.</p><p><b>Scale.</b> Distributed variants (PFP in Spark) partition the f-list so conditional subtrees are mined in parallel, which is why FP-growth dominates in production retail analytics.</p>' }
  ]
},

{
  id: 'u2-kinds', unit: 2, num: '2.11',
  title: 'Mining Various Kinds of Association Rules',
  subtopics: ['Multilevel rules and support reduction', 'Multidimensional rules', 'Quantitative rules and ARCS', 'Negative and rare rules'],
  summary: 'Real rules are not all single-level, single-dimension, categorical and positive. Each extension changes the search space and the support policy.',
  body: `
<h2 id="multi">Multilevel (generalised) association rules</h2>
<p>Items live in concept hierarchies: milk → dairy → food. Rules can then be mined at a high level ({dairy} → {bread}), a low level ({skimmed milk 500 ml} → {whole wheat bread}), or across levels ({dairy} → {whole wheat bread}).</p>
<div class="table-wrap"><table>
<thead><tr><th>Strategy</th><th>Support policy</th><th>Advantage</th><th>Risk</th></tr></thead>
<tbody>
<tr><td>Uniform support</td><td>Same minsup at every level</td><td>Simple</td><td>High-level items are frequent, low-level items are not — deep rules are lost</td></tr>
<tr><td>Reduced support</td><td>minsup lowered as the level descends (e.g. minsup(level k) = minsup(root)/k)</td><td>Finds specific rules</td><td>May produce unreliable rules from tiny counts</td></tr>
<tr><td>Level-crossing</td><td>Mine top-down, reuse ancestor counts</td><td>Efficient; prunes with the ancestor's support</td><td>Requires a clean hierarchy</td></tr>
</tbody></table></div>
<p><b>Redundancy filter.</b> If {dairy, bread} → {butter} is strong, then {milk, bread} → {butter} may be an artefact of the ancestor rule. Keep a rule only if no ancestor rule has comparable or better confidence.</p>

<h2 id="multi-dim">Multidimensional association rules</h2>
<p>Data is a relational table, not a transaction list. Attributes become dimensions: <code>age(X,"20-29") ∧ income(X,"high") ⇒ buys(X,"laptop")</code>. Two families:</p>
<ul>
<li><b>Inter-dimension</b> (no repeated predicate): age, income, occupation → buys.</li>
<li><b>Hybrid-dimension</b> (repeated predicate): age(X,"20-29") ∧ buys(X,"laptop") ⇒ buys(X,"printer").</li>
</ul>
<p>Quantitative attributes must first be discretised into intervals, otherwise every distinct numeric value is a distinct item and support collapses.</p>

<h2 id="quant">Quantitative association rules</h2>
<p>ARCS (Association Rule Clustering System) is the classical approach:</p>
<ol>
<li><b>Bin</b> quantitative attributes into equal-width intervals.</li>
<li><b>Find frequent predicate sets</b> using an Apriori-like search over (attribute, interval) pairs.</li>
<li><b>Cluster</b> the (x, y) pairs of intervals that satisfy a rule, to merge adjacent bins into a range.</li>
<li><b>Output</b> a rule with a range, e.g. <code>age ∈ [30, 39] ∧ income ∈ [40k, 60k] ⇒ buys(computer)</code>.</li>
</ol>
<p><b>Why clustering matters.</b> Bins are arbitrary; two adjacent bins that both satisfy the rule describe one underlying range. Clustering recovers it and reduces the number of rules.</p>

<h2 id="negative">Negative and rare rules</h2>
<ul>
<li><b>Negative rules</b> — "customers who buy X rarely buy Y" — are useful in assortment planning but explode the search space, since the absence of an item must be treated as an item.</li>
<li><b>Rare rules</b> — high confidence, very low support — are the interesting ones in fraud and fault detection, and are precisely what a high minsup threshold discards. Techniques: multiple minimum supports (MS-Apriori), where each item gets its own threshold, or mining at very low support and then filtering by lift.</li>
</ul>

<h2 id="worked">Worked: reduced support across two levels</h2>
<p>Hierarchy: root (support 1.0) → level 1 {dairy, bakery} → level 2 {milk, cheese, bread, cake}.</p>
<div class="table-wrap"><table>
<thead><tr><th>Level</th><th>minsup</th><th>mincount in 10,000 baskets</th><th>Effect</th></tr></thead>
<tbody>
<tr><td>0 (root)</td><td>0.10</td><td>1,000</td><td>—</td></tr>
<tr><td>1</td><td>0.05</td><td>500</td><td>dairy (4,200) and bakery (3,100) qualify</td></tr>
<tr><td>2</td><td>0.025</td><td>250</td><td>milk (3,900), bread (2,800), cheese (600), cake (300) qualify</td></tr>
</tbody></table></div>
<p>With uniform support of 0.10, cheese (600, i.e. 6%) and cake (3%) would never appear, so no rule about them could be found. Reduced support reveals them at the cost of accepting rules supported by only 250 baskets.</p>

<h2 id="industry">Industry note</h2>
<div class="industry"><span class="label">Industry: grocery</span>Category managers ask three different questions that map to the three extensions: "which categories drive basket size" (multilevel), "which customer segments buy which categories" (multidimensional), and "within what spend band does the promotion work" (quantitative). A single-level categorical run answers none of them.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Using uniform support across a hierarchy.</b> Deep, specific rules disappear.</li>
<li><b>Reporting redundant ancestor rules.</b> Apply the redundancy filter.</li>
<li><b>Mining quantitative attributes without discretisation.</b> Every value becomes a distinct item.</li>
<li><b>Assuming low support means unimportant.</b> In fraud, low support is the point.</li>
</ul>`,
  examples: [
    {
      title: 'Choosing a support policy for a three-level hierarchy',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>A hierarchy has levels with item counts 20 (level 1), 400 (level 2) and 8,000 (level 3). A basket database has 1,00,000 transactions. (a) With uniform minsup 0.5%, how many level-3 items can realistically be frequent? (b) With reduced support minsup(level k) = 0.5%/k, what is the minimum count at level 3, and what risk does that create?</p>',
      solution: '<ol class="steps"><li><b>Uniform mincount</b> = 0.005 × 1,00,000 = 500 baskets for every level.</li><li><b>Level-3 reality.</b> With 8,000 items and 1,00,000 baskets, the average item appears in 12.5 baskets. Requiring 500 means almost no level-3 item qualifies, so all specific rules are lost.</li><li><b>Reduced support at level 3</b> = 0.5%/3 = 0.1667% → mincount = 167 baskets.</li><li><b>Effect.</b> Items appearing in 167 or more baskets now qualify; the average item (12.5) still does not, which is appropriate.</li><li><b>Risk.</b> A rule with 167 supporting baskets and confidence 0.95 is statistically thin and may not replicate next month; report confidence intervals or require a minimum absolute count as well as a percentage.</li><li><b>Verification.</b> 0.005/3 = 0.001667; × 1,00,000 = 166.7 → 167 ✓; 1,00,000/8,000 = 12.5 ✓.</li></ol><div class="ans"><b>Answer.</b> Uniform support of 500 baskets eliminates nearly all level-3 items; reduced support lowers the level-3 threshold to 167 baskets, at the cost of accepting thinner evidence.</div>'
    }
  ],
  mcq: [
    { q: 'Reduced minimum support in multilevel mining means:', options: ['Support is lowered as the hierarchy level increases (deeper)', 'Support is raised at deeper levels', 'Support is the same at all levels', 'Support is ignored'], a: 0, exp: 'Deeper, more specific items occur less often, so the threshold is lowered — usually as minsup/k at level k.', level: 'basic' },
    { q: 'A hybrid-dimension association rule is one where:', options: ['Two different attributes appear', 'The same attribute appears in more than one predicate', 'No attributes appear', 'Only numeric attributes appear'], a: 1, exp: 'Repeated predicates such as age(X,"20-29") ∧ buys(X,"laptop") ⇒ buys(X,"printer").', level: 'intermediate' },
    { q: 'ARCS handles quantitative rules by:', options: ['Ignoring numeric attributes', 'Binning, finding frequent predicate sets, then clustering adjacent bins into ranges', 'Converting everything to text', 'Using only lift'], a: 1, exp: 'Clustering adjacent qualifying bins recovers the underlying range and reduces rule count.', level: 'intermediate' },
    { q: 'Rare rules with very low support are most valuable in:', options: ['Market-basket promotion planning', 'Fraud and fault detection', 'Product placement', 'Store layout'], a: 1, exp: 'Rare events are the signal in anomaly detection, which is why multiple-minimum-support methods exist.', level: 'advanced' }
  ],
  short: [
    { q: 'Why is uniform support unsuitable for multilevel association mining?', a: '<p>Because items at deeper levels are far less frequent: a category may appear in 40% of baskets while a specific brand appears in 0.3%. A threshold high enough to be meaningful at the top level eliminates nearly everything below it, so all specific rules are lost. Reduced support (for example minsup/k at level k) or level-crossing mining with ancestor pruning is needed — with the caveat that very low thresholds accept statistically thin rules.</p>' },
    { q: 'What is a negative association rule and why is it expensive to mine?', a: '<p>It expresses that the presence of X is associated with the absence of Y — useful in assortment and substitution analysis. It is expensive because absence must be represented explicitly: with m items the search space roughly doubles for each negated predicate, and most "negative" pairs are simply rare rather than meaningfully associated, so additional filters such as lift and support on the negated consequent are needed.</p>' }
  ],
  long: [
    { q: 'Discuss the different kinds of association rules — multilevel, multidimensional, quantitative, negative and rare — with an example of each and the main difficulty each introduces.', a: '<p><b>Multilevel.</b> Items sit in concept hierarchies, so rules can be found at a high level ({dairy} → {bread}), a low level, or across levels. Difficulty: uniform support suppresses deep rules, so reduced support or level-crossing mining is required, and redundant ancestor rules must be filtered.</p><p><b>Multidimensional.</b> Data comes from a relational table rather than baskets: age(X,"20-29") ∧ income(X,"high") ⇒ buys(X,"laptop"). Difficulty: quantitative dimensions must be discretised, and the number of predicates multiplies the search space.</p><p><b>Quantitative (ARCS).</b> Bin numeric attributes, find frequent predicate sets, then cluster adjacent qualifying bins into ranges such as age ∈ [30,39] ∧ income ∈ [40k,60k] ⇒ buys(computer). Difficulty: bin boundaries are arbitrary, so clustering is needed to recover the true range and to keep the rule count manageable.</p><p><b>Negative.</b> Rules asserting that buying X is associated with not buying Y. Difficulty: absence must be modelled explicitly, doubling the search space per negated predicate, and most negative pairs are merely rare.</p><p><b>Rare.</b> High-confidence, low-support rules that a conventional threshold discards — the interesting ones in fraud, faults and adverse drug events. Difficulty: multiple minimum supports per item (MS-Apriori) or very low thresholds followed by lift-based filtering are needed to find them without drowning in noise.</p><p><b>Common thread.</b> Every extension trades search-space growth for expressiveness; the engineering answer is always a support policy plus a pruning rule.</p>' }
  ]
},

{
  id: 'u2-correlation', unit: 2, num: '2.12',
  title: 'From Association to Correlation Analysis',
  subtopics: ['Lift and the limits of confidence', 'χ² test of independence', 'All-confidence, cosine, Kulczynski', 'Null-invariance and impartial measures'],
  summary: 'Why a strong rule can be a coincidence, and the measures that separate genuine dependence from co-frequency.',
  body: `
<h2 id="problem">The problem with confidence</h2>
<p>Consider 10,000 transactions: 6,000 contain coffee, 7,500 contain tea, 4,000 contain both.</p>
<ul>
<li>{tea} → {coffee}: support 0.40, confidence 4,000/7,500 = 0.533.</li>
<li>{coffee} → {tea}: support 0.40, confidence 4,000/6,000 = 0.667.</li>
</ul>
<p>Both look reasonable at a 50% confidence threshold. But coffee alone has support 0.60 — buying coffee is <em>more</em> likely without the rule than with it. Lift exposes this: lift(tea→coffee) = 0.533/0.60 = 0.889 &lt; 1, so tea and coffee are <b>negatively</b> correlated. Confidence hid the direction of the effect; lift reveals it.</p>

<h2 id="measures">Measures</h2>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th>Formula</th><th>Reading</th></tr></thead>
<tbody>
<tr><td>Lift</td><td>conf(X→Y)/support(Y) = s(X∪Y)/(s(X)s(Y))</td><td>&gt;1 positive, =1 independent, &lt;1 negative</td></tr>
<tr><td>χ²</td><td>Σ(o − e)²/e over the 2×2 table</td><td>Tests whether the two items are independent</td></tr>
<tr><td>All-confidence</td><td>s(X)/max s(x<sub>i</sub>)</td><td>How close co-occurrence is to the most frequent member</td></tr>
<tr><td>Cosine</td><td>s(X∪Y)/√(s(X)s(Y))</td><td>Geometric similarity, insensitive to the number of transactions</td></tr>
<tr><td>Kulczynski</td><td>½[s(X∪Y)/s(X) + s(X∪Y)/s(Y)]</td><td>Average of the two conditional probabilities</td></tr>
<tr><td>Imbalance ratio</td><td>|s(X) − s(Y)| / (s(X) + s(Y) − s(X∪Y))</td><td>How uneven the two items' frequencies are</td></tr>
</tbody></table></div>

<h2 id="chi">χ² worked</h2>
<p>Coffee and tea example, N = 10,000. Observed 2×2 table (item present/absent):</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Tea = 1</th><th>Tea = 0</th><th>Total</th></tr></thead>
<tbody>
<tr><td><b>Coffee = 1</b></td><td class="num">4,000</td><td class="num">2,000</td><td class="num">6,000</td></tr>
<tr><td><b>Coffee = 0</b></td><td class="num">3,500</td><td class="num">500</td><td class="num">4,000</td></tr>
<tr><td><b>Total</b></td><td class="num">7,500</td><td class="num">2,500</td><td class="num">10,000</td></tr>
</tbody></table></div>
<p>Expected values e = row total × column total / N:</p>
<ul>
<li>e₁₁ = 6,000 × 7,500/10,000 = 4,500</li>
<li>e₁₀ = 6,000 × 2,500/10,000 = 1,500</li>
<li>e₀₁ = 4,000 × 7,500/10,000 = 3,000</li>
<li>e₀₀ = 4,000 × 2,500/10,000 = 1,000</li>
</ul>
<p>χ² = (4000−4500)²/4500 + (2000−1500)²/1500 + (3500−3000)²/3000 + (500−1000)²/1000
= 250,000/4,500 + 250,000/1,500 + 250,000/3,000 + 250,000/1,000
= 55.56 + 166.67 + 83.33 + 250.00 = <b>555.56</b>.</p>
<p>The 5% critical value for 1 degree of freedom is 3.84; 555.56 ≫ 3.84, so coffee and tea are <b>not</b> independent — and because lift &lt; 1, the dependence is <b>negative</b>. χ² alone tells you dependence exists but not its direction; that is why χ² and lift are reported together.</p>

<h2 id="null">Null invariance: the subtle trap</h2>
<p>A measure is <b>null-invariant</b> if it ignores transactions that contain neither item. Lift and χ² are not null-invariant: with a huge number of transactions containing neither coffee nor tea, lift can be inflated even when the two items almost never co-occur.</p>
<div class="table-wrap"><table>
<thead><tr><th>Data set</th><th>s(milk)</th><th>s(coffee)</th><th>s(milk,coffee)</th><th>Lift</th><th>Cosine</th><th>All-conf</th></tr></thead>
<tbody>
<tr><td>Small shop (N = 100)</td><td>0.20</td><td>0.20</td><td>0.16</td><td class="num">4.00</td><td class="num">0.80</td><td class="num">0.80</td></tr>
<tr><td>Supermarket (N = 1,00,000)</td><td>0.001</td><td>0.001</td><td>0.0008</td><td class="num">800</td><td class="num">0.80</td><td class="num">0.80</td></tr>
</tbody></table></div>
<p>The lift values (4 and 800) look wildly different, yet the association is identical in the two data sets: 80% of milk buyers also buy coffee. Cosine and all-confidence agree because they are null-invariant. This is why modern rule mining reports a null-invariant measure alongside lift.</p>

<h2 id="which">Which measure to use</h2>
<ul>
<li><b>Lift</b> for a quick, interpretable direction of effect — but it is unstable when supports are tiny.</li>
<li><b>χ²</b> to test significance, with the caveat that expected counts should be ≥ 5.</li>
<li><b>Cosine / Kulczynski / all-confidence</b> when the data contains many transactions with neither item (sparse baskets), because they are null-invariant.</li>
<li><b>Imbalance ratio</b> to detect when one item is far more common, which makes Kulczynski unreliable on its own.</li>
</ul>
<p>Standard practice: report support, confidence, lift <em>and</em> one null-invariant measure; a rule is worth acting on when lift &gt; 1, cosine is reasonably high, and the imbalance ratio is not extreme.</p>

<div class="industry"><span class="label">Industry: recommendation</span>A marketplace found that 90% of its "high-confidence" rules had lift below 1 because best-sellers co-occur with everything. Filtering on lift &gt; 1.2 and cosine &gt; 0.1 reduced 40,000 candidate recommendations to 600 that actually improved click-through.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Treating high confidence as evidence of association.</b> See the coffee-tea example.</li>
<li><b>Reading χ² as a direction.</b> It tests independence only.</li>
<li><b>Comparing lift across data sets of different density.</b> Lift is not null-invariant.</li>
<li><b>Using Kulczynski without the imbalance ratio.</b> It can mislead when one item is very frequent.</li>
</ul>`,
  examples: [
    {
      title: 'Lift and χ² for a three-way case',
      type: 'numerical', difficulty: 'advanced',
      problem: '<p>N = 1,000. support({a}) = 0.40, support({b}) = 0.30, support({a,b}) = 0.18. (a) Compute confidence(a→b), lift, cosine and all-confidence. (b) Is the association positive? (c) Compute χ² and state the conclusion at the 5% level (critical value 3.84).</p>',
      solution: '<ol class="steps"><li><b>confidence(a→b)</b> = 0.18/0.40 = 0.45.</li><li><b>lift</b> = 0.45/0.30 = 1.50 → positive association.</li><li><b>cosine</b> = 0.18/√(0.40×0.30) = 0.18/√0.12 = 0.18/0.3464 = 0.5196.</li><li><b>all-confidence</b> = 0.18/max(0.40, 0.30) = 0.45.</li><li><b>Counts:</b> a,b = 180; a only = 400−180 = 220; b only = 300−180 = 120; neither = 1,000−400−300+180 = 480.</li><li><b>Expected:</b> e₁₁ = 400×300/1,000 = 120; e₁₀ = 400×700/1,000 = 280; e₀₁ = 600×300/1,000 = 180; e₀₀ = 600×700/1,000 = 420.</li><li><b>χ²</b> = (180−120)²/120 + (220−280)²/280 + (120−180)²/180 + (480−420)²/420 = 3,600/120 + 3,600/280 + 3,600/180 + 3,600/420 = 30 + 12.86 + 20 + 8.57 = 71.43.</li><li><b>Conclusion.</b> 71.43 &gt; 3.84 → dependence is significant, and lift 1.5 &gt; 1 → positive.</li><li><b>Verification.</b> 30 + 12.857 + 20 + 8.571 = 71.428 ✓.</li></ol><div class="ans"><b>Answer.</b> confidence 0.45, lift 1.50, cosine 0.520, all-confidence 0.45; the association is positive and significant (χ² = 71.43).</div><p><b>Interpretation.</b> Note that confidence 0.45 alone looks unimpressive; lift shows the pair occurs 50% more often than chance, and χ² confirms it is not sampling noise.</p>'
    }
  ],
  mcq: [
    { q: 'Lift = 0.8 means:', options: ['Strong positive correlation', 'Negative correlation', 'Independence', 'A computation error'], a: 1, exp: 'Lift below 1 means the items co-occur less often than independence would predict.', level: 'basic' },
    { q: 'χ² in association analysis tests:', options: ['The direction of the association', 'Whether the two items are statistically independent', 'The confidence of a rule', 'The number of scans needed'], a: 1, exp: 'It tests independence; direction must come from lift or the observed-versus-expected pattern.', level: 'intermediate' },
    { q: 'A null-invariant measure is one that:', options: ['Ignores transactions containing neither item', 'Always exceeds 1', 'Requires a class label', 'Is symmetric in support'], a: 0, exp: 'Cosine, Kulczynski and all-confidence ignore the neither/nor count, unlike lift and χ².', level: 'advanced' },
    { q: 'Why can lift be misleading on a very sparse data set?', options: ['It is bounded by 1', 'It is not null-invariant, so a huge neither/nor count inflates it', 'It ignores support', 'It is asymmetric'], a: 1, exp: 'Lift depends on the joint and marginal supports, all of which shrink when the transaction count grows with nulls.', level: 'advanced' }
  ],
  short: [
    { q: 'Give an example showing that high confidence does not imply a useful association.', a: '<p>With 10,000 transactions, 6,000 contain coffee, 7,500 contain tea and 4,000 contain both. {tea} → {coffee} has confidence 0.533, which passes a 50% threshold — but coffee alone has support 0.60, so a tea buyer is <em>less</em> likely than average to buy coffee. Lift = 0.533/0.60 = 0.889 &lt; 1 reveals the negative correlation that confidence concealed.</p>' },
    { q: 'Why report a null-invariant measure alongside lift?', a: '<p>Because lift and χ² depend on the number of transactions containing neither item, so the same underlying association appears with very different lift values in data sets of different density. Cosine, Kulczynski and all-confidence ignore the neither/nor count and stay stable (0.80 in both the small-shop and supermarket examples), so reporting one of them alongside lift makes the strength of the association interpretable across contexts.</p>' }
  ],
  long: [
    { q: 'Explain why confidence alone is insufficient for association mining. Define lift, χ², all-confidence, cosine and Kulczynski, give the formula for each, work through a numerical example, and state which measure you would report in practice and why.', a: '<p><b>Why confidence is insufficient.</b> Confidence is conditional on the antecedent but ignores the base rate of the consequent. If Y is present in 60% of transactions, then confidence(X→Y) of 0.53 is below the base rate, meaning X actually reduces the chance of Y. Confidence cannot see this; a measure that compares the joint probability to the product of marginals can.</p><p><b>Measures.</b> Lift = s(X∪Y)/(s(X)s(Y)), above 1 positive, below 1 negative. χ² = Σ(o−e)²/e over the 2×2 presence table tests independence. All-confidence = s(X)/max s(x<sub>i</sub>) measures co-occurrence relative to the most frequent member. Cosine = s(X∪Y)/√(s(X)s(Y)) is a geometric similarity. Kulczynski = ½[s(X∪Y)/s(X) + s(X∪Y)/s(Y)] averages the two conditional probabilities.</p><p><b>Example.</b> N = 10,000: coffee 6,000, tea 7,500, both 4,000. confidence(tea→coffee) = 0.533; lift = 0.533/0.60 = 0.889, negative. Observed counts 4,000/2,000/3,500/500 against expected 4,500/1,500/3,000/1,000 give χ² = 555.56 ≫ 3.84, so dependence is significant and negative. With N = 1,000 and supports 0.40, 0.30, 0.18, lift = 1.50, cosine = 0.520, all-confidence = 0.45 and χ² = 71.43, a significant positive association.</p><p><b>Null invariance.</b> The same 80% co-occurrence of milk and coffee gives lift 4 in a 100-transaction shop and lift 800 in a 1,00,000-transaction supermarket, while cosine stays 0.80. Lift and χ² are therefore not comparable across data sets of different density.</p><p><b>Recommendation.</b> Report support, confidence, lift and one null-invariant measure (cosine or all-confidence), plus the imbalance ratio when the two items differ greatly in frequency. Act on rules where lift &gt; 1, the null-invariant measure is high, and support is large enough to be actionable.</p>' }
  ]
},

{
  id: 'u2-constraint', unit: 2, num: '2.13',
  title: 'Constraint-Based Association Mining',
  subtopics: ['Types of constraints', 'Antimonotone, monotone, succinct, convertible', 'Pushing constraints into the search', 'Rule constraints and their use'],
  summary: 'Users do not want every rule; they want rules about certain items, certain aggregates, certain forms. Constraints make mining both faster and more useful.',
  body: `
<h2 id="why">Why constraints</h2>
<p>Mining at a low support threshold returns far more rules than anyone can read. A constraint states what the user is actually looking for, and — crucially — can be pushed into the search to prune it, so constrained mining is <b>faster and more useful</b> at the same time.</p>

<h2 id="types">Kinds of constraints</h2>
<div class="table-wrap"><table>
<thead><tr><th>Constraint type</th><th>Example</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td>Item (domain) constraint</td><td>Rules must contain {SQL Server} but not {Access}</td><td>Focus on a subject area</td></tr>
<tr><td>Support constraint</td><td>support ≥ 0.02</td><td>Frequency threshold</td></tr>
<tr><td>Confidence / correlation</td><td>confidence ≥ 0.7 and lift &gt; 1</td><td>Reliability</td></tr>
<tr><td>Aggregate constraint</td><td>sum(price) ≤ 100, avg(profit) &gt; 20</td><td>Business-meaningful subsets</td></tr>
<tr><td>Rule-form constraint</td><td>X ∧ Y ⇒ Z, with Y a specific item</td><td>Shape of the rule the user wants</td></tr>
<tr><td>Superpattern / subpattern</td><td>Itemsets must contain {milk, bread} or must not contain {beer}</td><td>Guided discovery</td></tr>
<tr><td>Redundancy constraint</td><td>Remove rules implied by a more general rule</td><td>Compact output</td></tr>
</tbody></table></div>

<h2 id="classes">Constraint classes and how they prune</h2>
<div class="table-wrap"><table>
<thead><tr><th>Class</th><th>Definition</th><th>Pruning power</th><th>Example</th></tr></thead>
<tbody>
<tr><td><b>Antimonotone</b> (downward closed)</td><td>If a set violates the constraint, every superset violates it</td><td>Prune the whole subtree on violation</td><td>sum(price) ≤ 100: once the sum exceeds 100, no superset can qualify</td></tr>
<tr><td><b>Monotone</b> (upward closed)</td><td>If a set satisfies the constraint, every superset satisfies it</td><td>Stop checking, but do not prune</td><td>Contains({milk, bread})</td></tr>
<tr><td><b>Succinct</b></td><td>The qualifying sets can be enumerated directly from the constraint</td><td>Generate exactly, skip counting</td><td>min(X) ≤ {a}: enumerate all sets containing a as the minimum</td></tr>
<tr><td><b>Convertible</b></td><td>Antimonotone after reordering items</td><td>Prune with a suitable order</td><td>avg(price) ≤ 100 sorted ascending by price</td></tr>
</tbody></table></div>

<h2 id="push">Pushing constraints into the algorithm</h2>
<p>Three strategies, in increasing effectiveness:</p>
<ol>
<li><b>Post-filtering.</b> Mine everything, then filter. Correct but wasteful — and at low support, impossible.</li>
<li><b>Constraint-based pruning inside the search.</b> Test the constraint during candidate generation and skip violating branches. This is what the constraint classes enable.</li>
<li><b>Constraint-based data reduction.</b> Remove irrelevant items and transactions before mining (for example, drop all items outside the user's domain).</li>
</ol>
<p><b>Example of the gain.</b> With 1,000 items, mining all itemsets at support 0.5% is infeasible; constraining to itemsets that must contain a specific item reduces the search space from 2<sup>1000</sup> to 2<sup>999</sup> formally but, combined with the support threshold and the domain reduction to 50 relevant items, to 2<sup>50</sup> — a practical problem.</p>

<h2 id="worked">Worked constraint check</h2>
<p>Constraint: <code>sum(price) ≤ 100</code>, with prices a = 40, b = 70, c = 30, d = 90, e = 20.</p>
<ul>
<li>{a} = 40 ✓; {a,b} = 110 ✗ → and every superset of {a,b} also exceeds 100, so the entire subtree is pruned. That is antimonotonicity.</li>
<li>{c,e} = 50 ✓; {a,c,e} = 90 ✓; {a,b,c,e} contains {a,b} so it was already pruned.</li>
<li>Surviving sets: {a}, {b}, {c}, {d}, {e}, {a,c}, {a,e}, {c,d}? 30+90 = 120 ✗. {c,e} = 50 ✓, {a,c,e} = 90 ✓, {a,d}? 130 ✗.</li>
</ul>
<p>Without the constraint, Apriori would count all of these; with it, the {a,b} branch is abandoned after one count.</p>

<h2 id="ruleform">Rule-form constraints</h2>
<p>Users often specify the shape: <code>item₁ ∧ item₂ ⇒ item₃</code>, or "antecedent must contain exactly one item", or "consequent must be a specific product". These reduce rule generation after the frequent itemsets are known, and some can be pushed into the itemset search as well.</p>

<div class="industry"><span class="label">Industry</span>A retailer mining promotions specifies: rules must contain a promoted SKU, must not contain tobacco, total basket value must be at most ₹2,000, and confidence ≥ 0.6. The first three constraints cut the search space by orders of magnitude and, more importantly, make the output actionable for the promotion team.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Post-filtering at very low support.</b> The mining never finishes, so the constraint never applies.</li>
<li><b>Assuming every constraint prunes.</b> Monotone constraints confirm but do not prune; using them as if antimonotone gives wrong results.</li>
<li><b>Forgetting that a convertible constraint needs the right item order.</b> Applied in the wrong order it neither prunes nor is correct.</li>
<li><b>Specifying constraints so tight that nothing is found.</b> Start loose, tighten based on output.</li>
</ul>`,
  examples: [
    {
      title: 'Classifying constraints and predicting pruning',
      type: 'conceptual', difficulty: 'intermediate',
      problem: '<p>Classify each constraint as antimonotone, monotone, succinct or convertible, and state whether it prunes: (a) contains({a}); (b) sum(price) ≤ 100; (c) avg(price) ≥ 50 with prices sorted descending; (d) min(X) ≤ {a}; (e) support ≥ 0.02.</p>',
      solution: '<ol class="steps"><li><b>(a) contains({a})</b> — monotone: once a is present, every superset also contains it. It confirms but does not prune; it does, however, let you restrict the search to itemsets containing a.</li><li><b>(b) sum(price) ≤ 100</b> — antimonotone: prices are non-negative, so adding items can only increase the sum. Violation prunes the subtree.</li><li><b>(c) avg(price) ≥ 50, sorted descending</b> — convertible: sorted descending, adding a cheaper item lowers the average, so a violation prunes downward.</li><li><b>(d) min(X) ≤ {a}</b> — succinct: the qualifying sets can be enumerated directly as all sets containing an item ≤ a as their minimum.</li><li><b>(e) support ≥ 0.02</b> — antimonotone: the Apriori property itself.</li></ol><div class="ans">Pruning: (b), (c) and (e) prune; (a) restricts; (d) enumerates.</div><p><b>Interpretation.</b> Knowing the class tells you what the algorithm can do with the constraint — prune, restrict, or generate — which is exactly what an exam question on this topic asks.</p>'
    }
  ],
  mcq: [
    { q: 'A constraint is antimonotone if:', options: ['Satisfying it implies all supersets satisfy it', 'Violating it implies all supersets violate it', 'It can be enumerated directly', 'It involves aggregates'], a: 1, exp: 'Violation propagates upward, so the whole subtree can be pruned.', level: 'basic' },
    { q: '<code>sum(price) ≤ 100</code> with non-negative prices is:', options: ['Monotone', 'Antimonotone', 'Succinct', 'Convertible'], a: 1, exp: 'Adding items only increases the sum, so a violation dooms every superset.', level: 'intermediate' },
    { q: 'Post-filtering constraints is unattractive because:', options: ['It gives wrong answers', 'Mining must still enumerate the full space, which may be infeasible', 'It requires a class label', 'It is slower than pruning only for small data'], a: 1, exp: 'At low support the unconstrained mining may never finish, so the constraint must be pushed in.', level: 'intermediate' },
    { q: 'A succinct constraint is one whose qualifying sets:', options: ['Cannot be described', 'Can be enumerated directly from the constraint definition', 'Always have high support', 'Require reordering of items'], a: 1, exp: 'Succinct constraints allow direct generation of candidates, skipping counting for non-qualifying sets.', level: 'advanced' }
  ],
  short: [
    { q: 'Distinguish antimonotone, monotone and convertible constraints with one example each.', a: '<p><b>Antimonotone:</b> violation by a set implies violation by every superset, so the subtree is pruned — <code>sum(price) ≤ 100</code> with non-negative prices. <b>Monotone:</b> satisfaction by a set implies satisfaction by every superset, so it confirms but does not prune — <code>contains({milk})</code>. <b>Convertible:</b> not antimonotone in the natural order but becomes so after reordering items — <code>avg(price) ≥ 50</code> sorted descending by price.</p>' },
    { q: 'Why does constrained mining produce better results, not merely faster ones?', a: '<p>Because the constraint encodes the user\'s intent. Without it, the algorithm returns everything above a support threshold — thousands of rules, most irrelevant to the decision at hand. With it, the output is restricted to rules containing the items of interest, respecting business limits on basket value or profit, and in the shape the user can act on. The speed gain is a by-product of that focus.</p>' }
  ],
  long: [
    { q: 'Explain constraint-based association mining. Classify constraints into their four types, show how each type is used to prune or guide the search, give an aggregate-constraint example with pruning, and state why constraints are essential at low support thresholds.', a: '<p><b>Motivation.</b> Lowering the support threshold increases the number of rules combinatorially; users cannot read the output, and the mining may not finish. Constraints express what the user actually wants and can be pushed into the search.</p><p><b>Kinds.</b> Item or domain constraints (must contain SQL Server, must not contain Access), support and confidence thresholds, aggregate constraints (sum(price) ≤ 100, avg(profit) &gt; 20), rule-form constraints (X ∧ Y ⇒ Z), superpattern and subpattern constraints, and redundancy constraints that suppress rules implied by a more general rule.</p><p><b>Classes.</b> Antimonotone constraints — violation by a set implies violation by all supersets — allow subtree pruning. Monotone constraints — satisfaction by a set implies satisfaction by all supersets — confirm and can restrict the search but do not prune. Succinct constraints allow direct enumeration of qualifying sets. Convertible constraints become antimonotone after a suitable item ordering.</p><p><b>Aggregate example.</b> With prices a = 40, b = 70, c = 30 and the constraint sum ≤ 100: {a} = 40 qualifies, {a,b} = 110 violates, and because prices are non-negative every superset of {a,b} also violates, so the whole branch is abandoned after one count. {c,e} = 50 and {a,c,e} = 90 survive.</p><p><b>Strategies.</b> Post-filtering is correct but wasteful; constraint-based pruning inside candidate generation is the effective approach; and constraint-based data reduction (removing irrelevant items and transactions) shrinks the problem before mining begins.</p><p><b>Conclusion.</b> At a 0.5% threshold over a thousand items, unconstrained mining is infeasible; with a domain reduction to the fifty relevant items plus a support and an aggregate constraint, the same question becomes a routine job. Constraints are therefore both a performance technique and a specification of intent.</p>' }
  ]
}

);
