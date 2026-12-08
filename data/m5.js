/* Module 5 — Mining Complex Data Types */
window.DWDM.topics = window.DWDM.topics || [];
window.DWDM.topics.push(

{
  id: 'u5-complex', unit: 5, num: '5.1',
  title: 'Multidimensional Analysis and Descriptive Mining of Complex Data Objects',
  subtopics: ['What makes data complex', 'Complex object cubes and aggregation', 'Attribute-oriented induction', 'Descriptive mining of complex objects'],
  summary: 'When an object is itself a structured thing — a customer with a transaction history, a patient with a sequence of admissions — the unit of analysis changes.',
  body: `
<h2 id="complex">What "complex data" means</h2>
<p>Classical mining assumes a flat table: one row per object, one column per attribute, all scalar. Complex data breaks one or more of those assumptions.</p>
<div class="table-wrap"><table>
<thead><tr><th>Complexity</th><th>Example</th><th>Why flat mining fails</th></tr></thead>
<tbody>
<tr><td>Structured / nested attributes</td><td>A customer with an address object and a list of accounts</td><td>A scalar column cannot hold a set</td></tr>
<tr><td>Collection-valued</td><td>A patient's sequence of admissions</td><td>One row per patient loses the sequence</td></tr>
<tr><td>Semi-structured</td><td>XML, JSON, web pages</td><td>No fixed schema to model</td></tr>
<tr><td>Multimedia</td><td>Images, audio, video</td><td>No natural numeric attribute vector</td></tr>
<tr><td>Spatial and temporal</td><td>GPS traces, satellite images</td><td>Locality and time order carry meaning</td></tr>
<tr><td>Text and web</td><td>Documents, hyperlinks</td><td>Unstructured and high-dimensional</td></tr>
</tbody></table></div>
<p>Two responses are possible: <b>reduce</b> the complex object to a flat record (aggregate the sequence into counts), or <b>extend</b> the mining to the structure itself (mine sequences, graphs, images). This unit covers both, topic by topic.</p>

<h2 id="objectcube">Complex object cubes</h2>
<p>A data cube over flat data indexes measures by dimensions. A <b>complex object cube</b> indexes complex objects by the dimensions of the objects they contain. Example: a customer object contains a set of transactions; the cube lets you aggregate over the customers' transactions while keeping the customer as the unit.</p>
<p>Key operations:</p>
<ul>
<li><b>Aggregation of complex objects</b> — merge two objects of the same type into one, combining their collections. Two customer objects from different source systems merge into one with the union of their transactions.</li>
<li><b>Generalisation</b> — raise attribute values to a concept hierarchy (street → city → state), as in attribute-oriented induction.</li>
<li><b>Collection generalisation</b> — summarise a set: a customer's 400 transactions become "frequent small purchases in the grocery category".</li>
</ul>

<h2 id="aoi">Attribute-oriented induction (AOI)</h2>
<p>The classical descriptive-mining technique: generalise the data by climbing concept hierarchies, then present the generalised relation as a characteristic rule.</p>
<ol>
<li>Collect the task-relevant data.</li>
<li>Generalise attribute by attribute, replacing values with their higher-level concepts, until the generalised table has an acceptable size (a threshold on distinct rows).</li>
<li>Remove or merge attributes that add no discrimination.</li>
<li>Present the result as a table, a rule, or a cross-tab, optionally annotated with counts.</li>
</ol>
<p><b>Worked example.</b> Target class: customers who churned. Initial rows:</p>
<div class="table-wrap"><table>
<thead><tr><th>Customer</th><th>City</th><th>Age</th><th>Income band</th><th>Churn</th></tr></thead>
<tbody>
<tr><td>C1</td><td>Pune</td><td>24</td><td>medium</td><td>yes</td></tr>
<tr><td>C2</td><td>Mumbai</td><td>31</td><td>high</td><td>yes</td></tr>
<tr><td>C3</td><td>Pune</td><td>45</td><td>low</td><td>yes</td></tr>
<tr><td>C4</td><td>Nashik</td><td>52</td><td>medium</td><td>yes</td></tr>
</tbody></table></div>
<p><b>Step 1 — generalise city to state:</b> all four become Maharashtra → the attribute is removed as non-discriminating (only one value remains).</p>
<p><b>Step 2 — generalise age to bands:</b> 24 → youth, 31 → middle-aged, 45 → middle-aged, 52 → senior.</p>
<p><b>Step 3 — generalise income to {low, high}:</b> medium → high, high → high, low → low, medium → high.</p>
<p>Generalised relation: (youth, high), (middle-aged, high), (middle-aged, low), (senior, high) — four distinct rows out of four, so no further generalisation is needed at this threshold.</p>
<div class="ans"><b>Characteristic rule.</b> "Churners are typically high-income, and spread across youth, middle-aged and senior age bands; the city dimension carries no discriminating information in this sample."</div>
<p><b>Verification.</b> The rule describes all four records exactly, so it is a complete characterisation of this tiny target class. On real data the count per generalised row and a coverage percentage are reported alongside.</p>

<h2 id="descriptive">Descriptive mining of complex objects</h2>
<p>Two tasks:</p>
<ul>
<li><b>Characterisation</b> — summarise a target class: "describe churners". Uses AOI, or a decision-tree-derived summary.</li>
<li><b>Discrimination</b> — contrast a target class with a comparison class: "how do churners differ from loyal customers?" Uses a class-comparison measure such as the t-test or χ² on generalised attributes.</li>
</ul>
<p>For collection-valued attributes the summary is over the collection: the <b>mean</b>, <b>trend</b> (rising, falling, stable), <b>frequency</b>, or a <b>sequence pattern</b> (rising sales followed by a drop). A customer described as "spending rising for 6 months then flat" is a generalisation of a collection, not of a scalar.</p>

<h2 id="industry">Industry note</h2>
<div class="industry"><span class="label">Industry: banking</span>Wealth-management segmentation describes each customer as an object with a portfolio of products, a transaction sequence and a service history. A flat table would reduce this to averages and lose the behaviour that distinguishes a "consolidator" (bringing assets in) from a "drifter" (moving assets out) — the distinction the relationship manager actually acts on.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Flattening a sequence into a sum.</b> Order and trend are information; a sum destroys them.</li>
<li><b>Generalising until everything is one row.</b> Over-generalisation produces a rule that says nothing.</li>
<li><b>Forgetting the count.</b> A characteristic rule must be quantified — "4 of 4" or "62% of churners".</li>
<li><b>Assuming AOI discovers causality.</b> It describes, it does not explain.</li>
</ul>`,
  examples: [
    {
      title: 'Attribute-oriented induction on a comparison of two classes',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Target class (defaulters): (Delhi, 28, salary), (Delhi, 34, business), (Mumbai, 41, salary). Comparison class (non-defaulters): (Mumbai, 22, salary), (Mumbai, 29, salary), (Chennai, 47, business). Generalise city to region (Delhi → North, Mumbai and Pune → West, Chennai → South) and age to bands (≤30 → young, 31–45 → mid, &gt;45 → senior). Produce the generalised relation and state the discriminating attributes.</p>',
      solution: '<ol class="steps"><li><b>Defaulters generalised:</b> (North, young, salary), (North, mid, business), (West, mid, salary).</li><li><b>Non-defaulters generalised:</b> (West, young, salary), (West, young, salary) — duplicate, so counted twice — and (South, senior, business).</li><li><b>Distinct rows after generalisation:</b> 3 + 2 = 5 rows, which is fewer than the 6 original records, so the generalisation is compressing the data.</li><li><b>Discrimination.</b> Region: defaulters are North and West, non-defaulters West and South — overlapping, so weak. Occupation: defaulters are 2 salary and 1 business; non-defaulters 2 salary and 1 business — no discrimination. Age: defaulters young and mid; non-defaulters young and senior — partial.</li><li><b>Conclusion:</b> with three records per class no attribute discriminates reliably. Reporting that honestly is the correct answer, not inventing a pattern.</li><li><b>Verification.</b> Count of defaulters = 3 ✓; non-defaulters = 3 ✓; distinct generalised rows = 5 &lt; 6 ✓.</li></ol><div class="ans"><b>Answer.</b> Five generalised rows; no attribute discriminates at this sample size, so the honest conclusion is that the data are too few for a discrimination rule.</div><p><b>Interpretation.</b> Attribute-oriented induction is descriptive; a small sample produces a weak description, and the correct response is to report the weakness rather than to generalise further until a pattern appears.</p>'
    }
  ],
  mcq: [
    { q: 'Attribute-oriented induction generalises data by:', options: ['Removing outliers', 'Climbing concept hierarchies attribute by attribute', 'Applying k-means', 'Sampling'], a: 1, exp: 'Values are replaced by higher-level concepts until the table is compact enough.', level: 'basic' },
    { q: 'A complex object cube differs from an ordinary data cube because it:', options: ['Has no dimensions', 'Indexes complex objects and supports aggregation of their collections', 'Uses only numeric measures', 'Cannot be queried with SQL'], a: 1, exp: 'It aggregates over structured objects rather than scalar cells.', level: 'intermediate' },
    { q: 'Discrimination differs from characterisation because it:', options: ['Summarises one class', 'Contrasts a target class with a comparison class', 'Uses no concept hierarchy', 'Requires no data'], a: 1, exp: 'Discrimination compares classes; characterisation describes one.', level: 'basic' },
    { q: 'Flattening a transaction sequence into a total loses:', options: ['The count', 'The order and trend of the sequence', 'The customer identifier', 'Nothing important'], a: 1, exp: 'Sequence and trend are attributes of the collection that a sum destroys.', level: 'intermediate' }
  ],
  short: [
    { q: 'Define complex data and give three examples with the difficulty each poses.', a: '<p>Complex data violates the flat-table assumption of scalar attributes. (1) <b>Structured or nested objects</b> — a customer with an address object and a list of accounts — cannot be held in a scalar column. (2) <b>Collection-valued attributes</b> — a patient\'s sequence of admissions — lose their order if flattened to one row per patient. (3) <b>Multimedia</b> — images and audio — have no natural numeric attribute vector, so features must be extracted before any distance is meaningful. Spatial, temporal, text and web data add locality, order and high dimensionality.</p>' },
    { q: 'Describe attribute-oriented induction in four steps.', a: '<p>(1) Collect the task-relevant data for the target class. (2) Generalise attribute by attribute, replacing values with higher-level concepts from the hierarchy, until the number of distinct generalised rows falls below a threshold. (3) Remove attributes that have become single-valued or otherwise non-discriminating. (4) Present the result as a generalised relation, a characteristic rule or a cross-tabulation, annotated with counts and coverage.</p>' }
  ],
  long: [
    { q: 'Explain multidimensional analysis and descriptive mining of complex data objects. Cover what makes data complex, complex object cubes and aggregation, attribute-oriented induction with a worked example, and the distinction between characterisation and discrimination.', a: '<p><b>Complexity.</b> Data is complex when it violates the flat-table assumption: nested or structured attributes, collection-valued attributes, semi-structured formats, multimedia, spatial and temporal locality, and unstructured text. Either the object is reduced to a flat record or the mining is extended to the structure.</p><p><b>Complex object cubes.</b> A cube over complex objects indexes them by the dimensions of the objects they contain, and supports aggregation of complex objects (merging two customer objects and unioning their transactions), generalisation of attributes, and generalisation of collections (summarising 400 transactions as "frequent small grocery purchases").</p><p><b>Attribute-oriented induction.</b> Collect the target data, generalise each attribute up its concept hierarchy until the relation is compact, drop non-discriminating attributes, and present a characteristic rule with counts. Worked: four churners with city Pune, Mumbai, Pune, Nashik all generalise to Maharashtra and the city attribute disappears; ages 24, 31, 45, 52 generalise to youth, middle-aged, middle-aged, senior; income bands generalise to high, high, low, high — giving four distinct rows and the rule "churners are typically high-income across all age bands, with city carrying no information".</p><p><b>Characterisation and discrimination.</b> Characterisation summarises a target class; discrimination contrasts it with a comparison class using a statistical measure on generalised attributes. With only three records per class, no attribute may discriminate — and saying so is the correct result.</p><p><b>Collections.</b> For sequence-valued attributes the summary is a trend, a frequency or a sequence pattern, not a sum, because order carries the information.</p>' }
  ]
},

{
  id: 'u5-spatial', unit: 5, num: '5.2',
  title: 'Spatial Data Mining',
  subtopics: ['Spatial data and spatial warehouses', 'Spatial clustering, classification and association', 'Spatial OLAP and materialisation', 'Applications'],
  summary: 'When location matters: patterns defined by neighbourhood, not by attribute similarity alone.',
  body: `
<h2 id="what">Spatial data</h2>
<p>Spatial data describes objects with position and extent: points (a shop), lines (a road), polygons (a district), and rasters (a satellite image). Three properties distinguish it from ordinary data:</p>
<ul>
<li><b>Locality</b> — nearby objects interact; distance and adjacency are meaningful.</li>
<li><b>Rich structure</b> — objects have shape, orientation and topology (inside, touches, overlaps).</li>
<li><b>Multiple representations</b> — the same data at different scales and projections.</li>
</ul>

<h2 id="tasks">Spatial mining tasks</h2>
<div class="table-wrap"><table>
<thead><tr><th>Task</th><th>Question</th><th>Technique</th></tr></thead>
<tbody>
<tr><td>Spatial characterisation</td><td>What distinguishes districts with high crop yield?</td><td>Generalisation with spatial hierarchies (district → state)</td></tr>
<tr><td>Spatial clustering</td><td>Where are the hot spots?</td><td>DBSCAN, CLARANS, density-based methods on coordinates</td></tr>
<tr><td>Spatial classification</td><td>Predict land use from neighbouring features</td><td>Decision trees with spatial predicates (distance to road, neighbouring land use)</td></tr>
<tr><td>Spatial association rules</td><td>Which features co-locate?</td><td>Rules over spatial predicates: <code>is_a(X, house) ∧ close_to(X, highway) ⇒ close_to(X, gas_station)</code></td></tr>
<tr><td>Spatial trend detection</td><td>Is a phenomenon increasing toward the coast?</td><td>Regression with spatial coordinates, spatial autocorrelation statistics</td></tr>
<tr><td>Shape and outline detection</td><td>What is the boundary of a market area?</td><td>Clustering plus polygon construction</td></tr>
</tbody></table></div>

<h2 id="saw">Spatial data warehouses and SOLAP</h2>
<p>A spatial warehouse adds geometry to dimensions and facts: <code>dim_store</code> carries a point, <code>dim_region</code> a polygon, and a fact may carry a raster. <b>Spatial OLAP</b> (SOLAP) extends roll-up and drill-down with spatial operations: aggregating points into districts, drilling from a region to its postcodes, and selecting a window on a map as a slice.</p>
<p><b>Materialisation problem.</b> Pre-computing spatial aggregates is expensive because the number of spatial partitions is large and irregular: a region has thousands of possible sub-polygons. Practical approaches materialise only the levels used in reporting (postcode → district → state) and compute finer geometry on demand.</p>

<h2 id="predicates">Spatial predicates that make rules meaningful</h2>
<ul>
<li><b>Distance</b> — within d kilometres of a feature.</li>
<li><b>Topology</b> — inside, intersects, touches, contains.</li>
<li><b>Direction</b> — north of, adjacent to.</li>
<li><b>Neighbourhood aggregation</b> — the average income of the surrounding 2 km.</li>
</ul>
<p>A rule that uses none of these is not a spatial rule; it is an ordinary rule about a table that happens to have coordinates. That is the single most common error in student answers on this topic.</p>

<h2 id="worked">Worked: a spatial association rule</h2>
<p>Data: 200 retail locations with attributes (type, distance to nearest highway, distance to nearest competitor, population within 2 km) and a class (profitable / not).</p>
<p>After discretising distances (near &lt; 1 km, mid 1–5 km, far &gt; 5 km) and population (low, medium, high):</p>
<div class="ans"><b>Rule.</b> <code>is_a(X, convenience_store) ∧ close_to(X, highway, near) ∧ population_within(X, 2 km, high) ⇒ profitable(X)</code> with support 0.18 (36 of 200 locations) and confidence 0.83 (30 of 36).</div>
<p><b>Interpretation.</b> The rule is spatial because two of its three conditions are spatial predicates. Its lift against the base rate of profitability (say 0.55) is 0.83/0.55 = 1.51, so co-location genuinely raises the probability. A non-spatial rule such as <code>type = convenience ⇒ profitable</code> would miss the mechanism entirely.</p>

<h2 id="issues">Issues specific to spatial mining</h2>
<ul>
<li><b>Spatial autocorrelation</b> — nearby values are correlated, which violates the independence assumption of most statistical tests and inflates apparent significance.</li>
<li><b>Modifiable areal unit problem</b> — results change with the aggregation boundary chosen; districts are arbitrary.</li>
<li><b>Scale and projection</b> — distance computations differ by projection; comparing across scales is hazardous.</li>
<li><b>Computation</b> — spatial joins and neighbourhood queries are expensive; spatial indexes (R-trees) and precomputed neighbourhoods are essential.</li>
</ul>

<div class="industry"><span class="label">Industry: insurance</span>A motor insurer prices risk by geography. Spatial clustering finds claim hot spots that no administrative boundary captures, and a spatial regression quantifies the effect of distance to a highway junction — producing rating factors that are both statistically defensible and auditable to a regulator.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Mining coordinates as if they were two ordinary numeric attributes.</b> Locality and topology are then lost.</li>
<li><b>Ignoring spatial autocorrelation when testing significance.</b> P-values become meaningless.</li>
<li><b>Assuming administrative boundaries are meaningful.</b> They are usually arbitrary relative to the phenomenon.</li>
<li><b>Pre-computing every spatial aggregation.</b> The combinatorics are prohibitive.</li>
</ul>`,
  examples: [
    {
      title: 'Turning a flat question into a spatial one',
      type: 'conceptual', difficulty: 'intermediate',
      problem: '<p>A retailer has store coordinates and sales. Reformulate "which stores sell most" as three spatial mining questions and name the technique for each.</p>',
      solution: '<ol class="steps"><li><b>Where are the high-sales clusters?</b> Spatial clustering of stores by location weighted by sales — density-based clustering on coordinates, or a scan statistic for hot spots. Answers "which trade areas are strong".</li><li><b>Does proximity to a competitor or a highway predict sales?</b> Spatial classification with predicates (distance to nearest competitor, distance to highway junction, population within 2 km) as features. Answers "why are these stores strong".</li><li><b>Which feature combinations co-locate with high sales?</b> Spatial association rules over discretised distance predicates, e.g. <code>near_highway ∧ high_population ⇒ high_sales</code>. Answers "what to look for in the next site".</li><li><b>Why these are not flat questions.</b> Each requires neighbourhood computation (distance, adjacency, local aggregation) that a non-spatial query cannot express.</li></ol><p><b>Interpretation.</b> The same data supports all three; the spatial predicates are what make the questions spatial.</p>'
    }
  ],
  mcq: [
    { q: 'A rule is a spatial association rule only if it:', options: ['Mentions a coordinate column', 'Uses spatial predicates such as distance, topology or direction', 'Has more than two conditions', 'Uses a decision tree'], a: 1, exp: 'Coordinates alone do not make a rule spatial; the predicates must express spatial relationships.', level: 'basic' },
    { q: 'Spatial autocorrelation means:', options: ['Nearby objects tend to have similar values', 'Coordinates are normally distributed', 'Spatial data cannot be clustered', 'Distances are always Euclidean'], a: 0, exp: 'It violates independence assumptions and inflates apparent significance in tests.', level: 'intermediate' },
    { q: 'The modifiable areal unit problem refers to:', options: ['Changes in results when aggregation boundaries change', 'Errors in GPS measurement', 'The cost of spatial joins', 'Projection distortion only'], a: 0, exp: 'Districts are arbitrary, so patterns depend on the chosen units.', level: 'intermediate' },
    { q: 'SOLAP extends OLAP by:', options: ['Removing dimensions', 'Adding spatial operations such as map-window slicing and geometric roll-up', 'Using only rasters', 'Requiring no pre-aggregation'], a: 1, exp: 'Spatial OLAP adds geometry to dimensions and spatial navigation to the cube.', level: 'intermediate' }
  ],
  short: [
    { q: 'State four issues specific to spatial data mining.', a: '<p>(1) <b>Spatial autocorrelation</b> — nearby values are correlated, breaking independence assumptions and inflating significance. (2) <b>Modifiable areal unit problem</b> — results depend on the arbitrary aggregation boundaries chosen. (3) <b>Scale and projection</b> — distances and shapes differ by projection, complicating comparisons. (4) <b>Computational cost</b> — spatial joins and neighbourhood queries are expensive, requiring spatial indexes and precomputed neighbourhoods.</p>' },
    { q: 'Give three spatial predicates and an example rule using one.', a: '<p>Predicates: <b>distance</b> (within d km), <b>topology</b> (inside, intersects, touches), <b>direction</b> (north of, adjacent to), plus neighbourhood aggregation (average income within 2 km). Example: <code>is_a(X, house) ∧ close_to(X, highway, near) ⇒ close_to(X, gas_station, near)</code> — properties near a highway tend to be near a fuel station, a rule expressed entirely in spatial terms.</p>' }
  ],
  long: [
    { q: 'Discuss spatial data mining: the nature of spatial data, the main mining tasks with techniques, spatial warehouses and SOLAP, spatial predicates, and the issues that make spatial mining different.', a: '<p><b>Nature.</b> Spatial data has position and extent — points, lines, polygons and rasters — and three distinguishing properties: locality (nearby objects interact), rich structure (shape, orientation, topology) and multiple representations at different scales and projections.</p><p><b>Tasks.</b> Characterisation of spatial classes; clustering to find hot spots (DBSCAN and variants on coordinates); classification with spatial predicates as features; association rules over spatial predicates; trend detection by regression on coordinates and by autocorrelation statistics; and shape or boundary detection.</p><p><b>Warehouses and SOLAP.</b> A spatial warehouse stores geometry in dimensions and facts, and spatial OLAP adds geometric roll-up (points to districts), spatial drill-down and map-window slicing. Materialisation is limited in practice because the number of possible spatial partitions is enormous, so only reporting levels are precomputed.</p><p><b>Predicates.</b> Distance, topology, direction and neighbourhood aggregation. A rule without such predicates is an ordinary rule about a table that happens to contain coordinates.</p><p><b>Example.</b> <code>is_a(X, convenience_store) ∧ close_to(X, highway, near) ∧ population_within(X, 2 km, high) ⇒ profitable(X)</code> with support 0.18 and confidence 0.83, lift 1.51 against a 0.55 base rate.</p><p><b>Issues.</b> Spatial autocorrelation invalidates independence assumptions; the modifiable areal unit problem makes results boundary-dependent; projection and scale affect distances; and computation requires spatial indexes. These are why spatial mining needs its own methods rather than a coordinate column in a decision tree.</p>' }
  ]
},

{
  id: 'u5-multimedia', unit: 5, num: '5.3',
  title: 'Multimedia Data Mining',
  subtopics: ['Feature extraction from images, audio and video', 'Similarity search and multidimensional indexing', 'Classification and clustering of multimedia', 'Multimedia databases and applications'],
  summary: 'Images and audio have no columns. Extract features, define similarity in feature space, then mine with ordinary or specialised methods.',
  body: `
<h2 id="problem">The problem</h2>
<p>A photograph has no attribute vector. To mine it you must first <b>extract features</b> — numbers that capture content — and define what "similar" means in that feature space. Everything else is ordinary classification, clustering or association, applied to those features.</p>

<h2 id="features">Feature extraction</h2>
<div class="table-wrap"><table>
<thead><tr><th>Media</th><th>Features</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td>Image — colour</td><td>Colour histogram, dominant colours, moments (mean, variance, skew per channel)</td><td>Retrieval by colour similarity</td></tr>
<tr><td>Image — texture</td><td>Gabor filters, grey-level co-occurrence matrix, wavelet coefficients</td><td>Material and surface classification</td></tr>
<tr><td>Image — shape</td><td>Contour descriptors, Fourier descriptors, moment invariants</td><td>Object recognition, logo matching</td></tr>
<tr><td>Image — local</td><td>SIFT/SURF keypoints, ORB, deep CNN embeddings</td><td>Matching, retrieval, detection</td></tr>
<tr><td>Audio</td><td>MFCC, spectral centroid, pitch, energy, tempo</td><td>Speech and music classification</td></tr>
<tr><td>Video</td><td>Frame-level features plus motion vectors, shot boundaries, keyframes</td><td>Scene detection, action recognition</td></tr>
<tr><td>Text in media</td><td>OCR output, captions, tags</td><td>Multimodal retrieval</td></tr>
</tbody></table></div>
<p><b>Modern practice</b> replaces hand-crafted features with embeddings from a pre-trained convolutional network: a 2,048-dimensional vector per image, and then cosine distance. This is feature extraction by another route, not a different problem.</p>

<h2 id="similarity">Similarity and indexing</h2>
<p>With features extracted, similarity is a distance in feature space — Euclidean for normalised vectors, cosine for embeddings, Earth mover's distance for histograms, dynamic time warping for audio sequences.</p>
<p>The hard part is <b>search</b>: a million images means a million distance computations per query. Solutions:</p>
<ul>
<li><b>Multidimensional indexing</b> — R-trees, k-d trees, vantage-point trees; effective in low dimensions, poor beyond about 10–20.</li>
<li><b>Dimensionality reduction</b> — PCA or random projection before indexing.</li>
<li><b>Approximate nearest neighbour</b> — locality-sensitive hashing, product quantisation, HNSW graphs. This is the standard modern answer: accept a small loss of recall for orders-of-magnitude speed.</li>
</ul>

<h2 id="tasks">Mining tasks on multimedia</h2>
<ul>
<li><b>Classification</b> — label an image (indoor/outdoor, defect/no defect) or a track (genre, speaker). Features in, decision tree or CNN out.</li>
<li><b>Clustering</b> — group a photo library by visual similarity; group music by acoustic profile.</li>
<li><b>Association</b> — which visual elements co-occur in advertisements; which audio segments precede a chorus.</li>
<li><b>Retrieval</b> — content-based image retrieval: query by example image, return the nearest in feature space.</li>
<li><b>Summarisation</b> — keyframe extraction from video; automatic highlight detection.</li>
<li><b>Anomaly detection</b> — a manufacturing defect that looks unlike any known good part.</li>
</ul>

<h2 id="worked">Worked: colour-histogram similarity</h2>
<p>Two images reduced to a 3-bin greyscale histogram, normalised to sum to 1:</p>
<div class="table-wrap"><table>
<thead><tr><th>Image</th><th class="num">Dark</th><th class="num">Mid</th><th class="num">Bright</th></tr></thead>
<tbody>
<tr><td>A</td><td class="num">0.6</td><td class="num">0.3</td><td class="num">0.1</td></tr>
<tr><td>B</td><td class="num">0.5</td><td class="num">0.4</td><td class="num">0.1</td></tr>
<tr><td>C</td><td class="num">0.1</td><td class="num">0.2</td><td class="num">0.7</td></tr>
</tbody></table></div>
<p>Euclidean distances: A–B = √(0.01 + 0.01 + 0) = √0.02 = 0.141; A–C = √(0.25 + 0.01 + 0.36) = √0.62 = 0.787.</p>
<p>Histogram intersection (Σ min): A∩B = 0.5 + 0.3 + 0.1 = 0.9; A∩C = 0.1 + 0.2 + 0.1 = 0.4.</p>
<div class="ans"><b>Result.</b> Both measures agree that A is much more similar to B than to C — the expected behaviour of two consistent similarity measures.</div>
<p><b>Verification.</b> 0.141² = 0.02 ✓; 0.787² = 0.62 ✓; histogram intersection of identical images would be 1.0.</p>
<p><b>Limitation.</b> A colour histogram ignores spatial arrangement: a red square on white and a white square on red can have identical histograms. That is why shape and local features are used alongside colour.</p>

<h2 id="issues">Issues</h2>
<ul>
<li><b>Semantic gap</b> — low-level features do not correspond to what a human means by "similar". Two images with similar histograms may be semantically unrelated.</li>
<li><b>Curse of dimensionality</b> — feature vectors are long; indexing degrades, so approximate search is used.</li>
<li><b>Storage and bandwidth</b> — media files are large; feature extraction is compute-heavy.</li>
<li><b>Annotation cost</b> — supervised tasks need labelled media, which is expensive; hence transfer learning from pre-trained models.</li>
<li><b>Evaluation</b> — precision@k and mean average precision replace accuracy for retrieval tasks.</li>
</ul>

<div class="industry"><span class="label">Industry: manufacturing</span>Visual defect inspection uses a CNN embedding of each part image, with anomaly detection on the distance from the distribution of known-good parts. No defect examples are needed — the model learns what normal looks like, which is the only practical approach when defects are rare and varied.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Comparing raw pixels.</b> A one-pixel shift changes every value; features exist to remove that fragility.</li>
<li><b>Assuming colour histograms capture content.</b> They ignore spatial arrangement entirely.</li>
<li><b>Using exact nearest-neighbour search on millions of vectors.</b> Use approximate indexes.</li>
<li><b>Reporting accuracy for retrieval.</b> Use precision@k, recall@k or mean average precision.</li>
</ul>`,
  examples: [
    {
      title: 'Choosing features for three multimedia tasks',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>Recommend features and a mining method for: (a) finding duplicate product photos in a catalogue; (b) detecting manufacturing surface defects; (c) classifying music into genres.</p>',
      solution: '<ol class="steps"><li><b>(a) Duplicate photos → local keypoint descriptors (SIFT/ORB) with geometric verification, or a CNN embedding plus approximate nearest neighbour.</b> Local descriptors survive cropping and re-scaling, which global colour histograms do not. Method: similarity search with a distance threshold.</li><li><b>(b) Surface defects → texture features (Gabor, co-occurrence matrix, wavelet) or CNN embeddings, with anomaly detection on the distance from known-good parts.</b> Defects are rare and varied, so one-class anomaly detection is more practical than supervised classification.</li><li><b>(c) Music genres → MFCCs, spectral centroid, tempo and rhythm features, aggregated over time (mean and variance), then a classifier such as random forest or a recurrent network on the sequence.</b></li><li><b>Common thread.</b> In each case the feature choice encodes what "similar" means for the task; the classifier is the easy part.</li></ol><p><b>Interpretation.</b> A student answer that names only the algorithm and not the feature representation has not answered a multimedia question.</p>'
    }
  ],
  mcq: [
    { q: 'The semantic gap in multimedia mining refers to:', options: ['The difference between low-level features and human meaning', 'The time to extract features', 'The storage size of media', 'The difference between two histograms'], a: 0, exp: 'Similar features do not guarantee similar meaning to a user.', level: 'basic' },
    { q: 'A colour histogram cannot distinguish two images that differ in:', options: ['Overall brightness', 'Spatial arrangement of colours', 'Dominant hue', 'Number of pixels'], a: 1, exp: 'Histograms discard position entirely.', level: 'basic' },
    { q: 'Approximate nearest-neighbour search is used because:', options: ['Exact search is inaccurate', 'Exact search is too slow on millions of high-dimensional vectors', 'Features are categorical', 'It improves accuracy'], a: 1, exp: 'LSH, product quantisation and HNSW trade a little recall for large speed gains.', level: 'intermediate' },
    { q: 'For a retrieval task, the appropriate metric is:', options: ['Accuracy', 'Precision@k or mean average precision', 'R²', 'Silhouette'], a: 1, exp: 'Retrieval is evaluated by the relevance of the top-k results.', level: 'intermediate' }
  ],
  short: [
    { q: 'List the feature families used for images and one use of each.', a: '<p><b>Colour</b> — histogram and moments for retrieval by overall appearance. <b>Texture</b> — Gabor filters, grey-level co-occurrence matrices, wavelets for material and surface classification. <b>Shape</b> — contour and Fourier descriptors, moment invariants for object and logo matching. <b>Local keypoints</b> — SIFT, SURF, ORB for matching under cropping and scaling. <b>Learned embeddings</b> — CNN features for general retrieval and classification, now the default.</p>' },
    { q: 'What is the semantic gap and how is it mitigated in practice?', a: '<p>The semantic gap is the mismatch between low-level features (colour, texture, spectral coefficients) and the high-level concepts a user means by "similar" or "relevant". It is mitigated by learning features from labelled data — deep embeddings trained on semantic tasks — by combining several feature families, by using relevance feedback from users, and by adding textual metadata (tags, captions) so that search can use semantics directly.</p>' }
  ],
  long: [
    { q: 'Explain multimedia data mining: the need for feature extraction, the features used for image, audio and video data, similarity search and indexing, the main mining tasks, and the issues that make the domain difficult.', a: '<p><b>Need.</b> Multimedia objects have no natural attribute vector, so content must be converted to numeric features before any mining technique applies.</p><p><b>Features.</b> For images: colour histograms and moments, texture descriptors (Gabor, co-occurrence, wavelet), shape descriptors (contour, Fourier, moments), local keypoints (SIFT, ORB) and CNN embeddings. For audio: MFCCs, spectral centroid, pitch, energy, tempo. For video: frame features plus motion, shot boundaries and keyframes. Text in media via OCR or captions.</p><p><b>Similarity and indexing.</b> Distance in feature space — Euclidean, cosine, histogram intersection, dynamic time warping. Exact search over millions of vectors is infeasible, so multidimensional indexes work only in low dimensions and approximate nearest neighbour (LSH, product quantisation, HNSW) is standard.</p><p><b>Tasks.</b> Classification, clustering, association, content-based retrieval, summarisation and anomaly detection. Worked colour-histogram example: images A (0.6, 0.3, 0.1) and B (0.5, 0.4, 0.1) are at Euclidean distance 0.141 while A and C (0.1, 0.2, 0.7) are at 0.787; histogram intersection gives 0.9 and 0.4 respectively, agreeing on the ranking.</p><p><b>Issues.</b> The semantic gap; the curse of dimensionality in feature space; storage and compute cost; the expense of labelling media, mitigated by transfer learning; and evaluation by precision@k or mean average precision rather than accuracy.</p>' }
  ]
},

{
  id: 'u5-text', unit: 5, num: '5.4',
  title: 'Text Mining',
  subtopics: ['From documents to vectors', 'TF-IDF with a worked calculation', 'Classification, clustering and topic models', 'Information extraction and sentiment'],
  summary: 'Unstructured text becomes mineable through a pipeline: tokenise, clean, weight, vectorise — then classify, cluster or extract.',
  body: `
<h2 id="pipeline">The pipeline</h2>
<figure>
<svg viewBox="0 0 820 120" role="img" aria-label="Text mining pipeline from raw documents through tokenisation, stop-word removal, stemming, weighting and modelling">
<defs><marker id="a8" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#8794b8"/></marker></defs>
<g font-size="10" text-anchor="middle" fill="#1b2540">
<rect x="4" y="34" width="112" height="52" rx="8" fill="#eef2f9" stroke="#cfd7e8"/><text x="60" y="56" font-weight="600">Documents</text><text x="60" y="72" fill="#5b6785">raw text</text>
<rect x="128" y="34" width="112" height="52" rx="8" fill="#fff" stroke="#c7d0e3"/><text x="184" y="56" font-weight="600">Tokenise</text><text x="184" y="72" fill="#5b6785">words, n-grams</text>
<rect x="252" y="34" width="112" height="52" rx="8" fill="#fff" stroke="#c7d0e3"/><text x="308" y="56" font-weight="600">Clean</text><text x="308" y="72" fill="#5b6785">stop words, case</text>
<rect x="376" y="34" width="112" height="52" rx="8" fill="#fff" stroke="#c7d0e3"/><text x="432" y="56" font-weight="600">Stem / lemma</text><text x="432" y="72" fill="#5b6785">running → run</text>
<rect x="500" y="34" width="112" height="52" rx="8" fill="#f2fbf9" stroke="#0d8b7d"/><text x="556" y="56" font-weight="600">Weight</text><text x="556" y="72" fill="#0a6d61">TF-IDF</text>
<rect x="624" y="34" width="112" height="52" rx="8" fill="#fff" stroke="#3f4fd8"/><text x="680" y="56" font-weight="600">Model</text><text x="680" y="72" fill="#3f4fd8">classify, cluster</text>
<rect x="748" y="34" width="68" height="52" rx="8" fill="#f4f6ff" stroke="#3f4fd8"/><text x="782" y="56" font-weight="600">Output</text><text x="782" y="72" fill="#3f4fd8">insight</text>
</g>
<line x1="116" y1="60" x2="126" y2="60" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a8)"/>
<line x1="240" y1="60" x2="250" y2="60" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a8)"/>
<line x1="364" y1="60" x2="374" y2="60" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a8)"/>
<line x1="488" y1="60" x2="498" y2="60" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a8)"/>
<line x1="612" y1="60" x2="622" y2="60" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a8)"/>
<line x1="736" y1="60" x2="746" y2="60" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a8)"/>
</svg>
<figcaption>Figure 5.1 — Text mining is a feature-engineering pipeline before it is a mining problem.</figcaption>
</figure>
<ul>
<li><b>Tokenisation</b> — split into words or n-grams; handles punctuation, numbers and multi-word terms.</li>
<li><b>Normalisation</b> — lower-case, remove stop words (<i>the, of, is</i>), remove rare and very frequent terms, correct spelling.</li>
<li><b>Stemming / lemmatisation</b> — reduce inflections: <i>running, ran</i> → <i>run</i>. Porter and Snowball stemmers are standard; lemmatisation uses a dictionary and part-of-speech context.</li>
<li><b>Weighting</b> — TF-IDF, or binary presence, or a learned embedding.</li>
<li><b>Vectorisation</b> — a document-term matrix with one column per term, or a dense embedding.</li>
</ul>

<h2 id="tfidf">TF-IDF, worked</h2>
<div class="formula"><span class="fx">w(t, d) = tf(t, d) × log(N / df(t))</span></div>
<p>tf is the count of term t in document d; df is the number of documents containing t; N is the number of documents. The log factor down-weights terms that appear everywhere.</p>
<p><b>Worked.</b> Corpus of N = 1,000 documents. In document d, the term "warranty" appears 3 times, and appears in 50 documents overall. Using natural logarithms:</p>
<ol class="steps">
<li>tf = 3.</li>
<li>idf = ln(1000/50) = ln(20) = 2.9957.</li>
<li>w = 3 × 2.9957 = <b>8.99</b>.</li>
<li>Compare "the": tf = 40, df = 1,000 → idf = ln(1) = 0 → w = 0. A term in every document carries no discriminating information.</li>
<li>Compare "induction": tf = 1, df = 5 → idf = ln(200) = 5.298 → w = 5.30, higher than "warranty" despite a lower raw count, because it is rarer.</li>
</ol>
<div class="ans"><b>Result.</b> "induction" (5.30) outweighs "warranty" (8.99 per occurrence but with three occurrences — total 8.99) only in per-occurrence terms; the point is that the IDF factor can promote a single rare term above a frequent common one.</div>
<p><b>Note.</b> The base of the logarithm does not change the ranking within a corpus, only the scale; state which base you used. Some implementations use 1 + log(N/df) to avoid zero weights.</p>

<h2 id="tasks">Mining tasks on text</h2>
<div class="table-wrap"><table>
<thead><tr><th>Task</th><th>Method</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Classification</td><td>Naive Bayes, linear SVM, logistic regression on TF-IDF</td><td>Spam detection, ticket routing</td></tr>
<tr><td>Clustering</td><td>k-means with cosine distance, hierarchical</td><td>Grouping support tickets</td></tr>
<tr><td>Topic modelling</td><td>LDA, NMF</td><td>Discovering themes in 50,000 reviews</td></tr>
<tr><td>Sentiment</td><td>Lexicon-based, or a supervised classifier</td><td>Product review polarity</td></tr>
<tr><td>Information extraction</td><td>NER, relation extraction, rule-based patterns</td><td>Pulling dates and amounts from contracts</td></tr>
<tr><td>Association</td><td>Frequent itemsets over terms</td><td>Terms that co-occur in complaints</td></tr>
<tr><td>Summarisation</td><td>Extractive ranking by TF-IDF or embeddings; abstractive with sequence models</td><td>Executive summary of reports</td></tr>
</tbody></table></div>
<p><b>Latent Dirichlet Allocation (LDA)</b> models each document as a mixture of topics and each topic as a distribution over terms. The output is a topic-term matrix and a document-topic matrix — interpretable as "topic 1 is about delivery, topic 2 about refunds". The number of topics must be chosen, and the topics are not guaranteed to match human categories.</p>

<h2 id="issues">Issues</h2>
<ul>
<li><b>High dimensionality and sparsity</b> — a 50,000-term vocabulary gives 50,000 columns, almost all zero.</li>
<li><b>Synonymy and polysemy</b> — "car" and "automobile" are the same concept; "bank" is two concepts. Stemming helps with the first, embeddings with both.</li>
<li><b>Negation</b> — "not good" contains "good"; bag-of-words models miss this, which is why n-grams or context-aware models are used.</li>
<li><b>Domain vocabulary</b> — stop-word lists and stemmers tuned for news may fail on clinical or legal text.</li>
<li><b>Evaluation</b> — F1 on the target class is standard for classification; topic models are evaluated by perplexity or human judgement.</li>
</ul>

<div class="industry"><span class="label">Industry: e-commerce</span>Review mining combines sentiment classification with aspect extraction: "battery life is great but delivery was slow" yields a positive battery aspect and a negative delivery aspect. Aspect-level output is actionable in a way that a single star rating is not, and it is what operations teams actually use.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Using raw term counts instead of TF-IDF.</b> Long documents dominate every distance.</li>
<li><b>Not normalising the vectors.</b> Cosine distance requires unit-length or it becomes length-sensitive.</li>
<li><b>Ignoring negation.</b> Bag-of-words sentiment misreads "not good" as positive.</li>
<li><b>Assuming LDA topics are the business categories.</b> They are statistical co-occurrence clusters.</li>
</ul>`,
  examples: [
    {
      title: 'TF-IDF and cosine similarity between two documents',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Corpus of N = 100 documents. Vocabulary of three terms with document frequencies: A = 10, B = 50, C = 100. Document 1 has counts A = 2, B = 0, C = 5; document 2 has A = 0, B = 3, C = 5. Compute TF-IDF weights (natural log) and the cosine similarity.</p>',
      solution: '<ol class="steps"><li><b>IDF values.</b> A: ln(100/10) = ln10 = 2.3026. B: ln(100/50) = ln2 = 0.6931. C: ln(100/100) = 0.</li><li><b>Document 1 weights.</b> A = 2 × 2.3026 = 4.605; B = 0; C = 5 × 0 = 0. Vector (4.605, 0, 0).</li><li><b>Document 2 weights.</b> A = 0; B = 3 × 0.6931 = 2.079; C = 0. Vector (0, 2.079, 0).</li><li><b>Dot product</b> = 4.605×0 + 0×2.079 + 0×0 = 0.</li><li><b>Cosine</b> = 0/(4.605 × 2.079) = 0 — the documents share no weighted terms.</li><li><b>Interpretation.</b> Term C has zero weight in both documents, so the five shared occurrences of C contribute nothing: a term in every document cannot discriminate. This is the whole point of IDF.</li><li><b>Verification.</b> ln10 = 2.30259 ✓; ln2 = 0.69315 ✓; ln1 = 0 ✓.</li></ol><div class="ans"><b>Answer.</b> Vectors (4.605, 0, 0) and (0, 2.079, 0); cosine similarity 0.</div><p><b>Interpretation.</b> Without IDF, the shared C terms would make the documents look similar. TF-IDF correctly reports that they share nothing informative.</p>'
    }
  ],
  mcq: [
    { q: 'IDF gives a term that appears in every document a weight of:', options: ['1', '0', 'Infinity', 'The document frequency'], a: 1, exp: 'log(N/N) = 0, because such a term cannot discriminate between documents.', level: 'basic' },
    { q: 'Stemming reduces "running", "ran" and "runs" to a common form in order to:', options: ['Reduce vocabulary size and merge inflections', 'Remove stop words', 'Increase document length', 'Compute IDF'], a: 0, exp: 'It collapses inflected forms so they count as the same term.', level: 'basic' },
    { q: 'A bag-of-words model fails on "not good" because it:', options: ['Ignores word order and negation', 'Uses TF-IDF', 'Requires stemming', 'Cannot handle short text'], a: 0, exp: 'Order and negation are lost; n-grams or context models are needed.', level: 'intermediate' },
    { q: 'LDA produces:', options: ['A single topic per document', 'A mixture of topics per document and a distribution over terms per topic', 'A decision tree over terms', 'A similarity matrix only'], a: 1, exp: 'LDA is a generative mixture model; documents are mixtures of topics.', level: 'intermediate' }
  ],
  short: [
    { q: 'Give the TF-IDF formula and explain the role of each factor.', a: '<p>w(t,d) = tf(t,d) × log(N/df(t)). The term frequency tf rewards a term that occurs often in this document; the inverse document frequency log(N/df) penalises a term that occurs in many documents, because such a term cannot distinguish this document from others. A term in every document gets weight zero; a rare term occurring a few times gets a high weight. The logarithm base changes only the scale, not the ranking.</p>' },
    { q: 'Why is cosine similarity preferred to Euclidean distance for text vectors?', a: '<p>Because document vectors differ mainly in length: a long document repeats its terms more often, so its Euclidean distance from a short document on the same topic is large even though the content is similar. Cosine measures the angle between vectors and is therefore insensitive to magnitude; after normalising, two documents about the same topic point in the same direction and score near 1 regardless of length.</p>' }
  ],
  long: [
    { q: 'Explain text mining: the preprocessing pipeline, TF-IDF with a worked calculation, the main mining tasks including classification, clustering and topic modelling, and the difficulties specific to text.', a: '<p><b>Pipeline.</b> Tokenise into words or n-grams; normalise case and remove stop words, rare and ubiquitous terms; stem or lemmatise; weight with TF-IDF or embeddings; build a document-term matrix; then apply a mining algorithm.</p><p><b>TF-IDF.</b> w = tf × log(N/df). Worked: with N = 1,000, a term with tf = 3 and df = 50 has w = 3 × ln20 = 8.99; a term appearing in every document has idf 0 and weight 0; a single occurrence of a term in 5 documents has w = ln200 = 5.30, showing that rarity can outweigh frequency.</p><p><b>Tasks.</b> Classification with naive Bayes, linear SVM or logistic regression; clustering with k-means and cosine distance; topic modelling with LDA, which represents documents as mixtures of topics and topics as distributions over terms; sentiment analysis by lexicon or supervised model; information extraction with named-entity recognition and relation extraction; association over terms; and summarisation, extractive or abstractive.</p><p><b>Difficulties.</b> Very high dimensionality and sparsity; synonymy and polysemy, partly addressed by stemming and embeddings; negation and word order, which bag-of-words models ignore; domain-specific vocabulary; and evaluation, where classification uses F1 and topic models use perplexity or human judgement.</p>' }
  ]
},

{
  id: 'u5-web', unit: 5, num: '5.5',
  title: 'Mining the World Wide Web',
  subtopics: ['Web content, structure and usage mining', 'PageRank and HITS', 'Web usage mining and recommender input', 'Challenges of web data'],
  summary: 'The web is content, a graph and a log. Each supports a different kind of mining, and each has its own traps.',
  body: `
<h2 id="three">Three kinds of web mining</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Data</th><th>Tasks</th><th>Example</th></tr></thead>
<tbody>
<tr><td><b>Content mining</b></td><td>Page text, HTML, images, metadata</td><td>Classification, clustering, extraction, opinion mining</td><td>Classifying product pages by category</td></tr>
<tr><td><b>Structure mining</b></td><td>Hyperlinks, site graph, social graph</td><td>Ranking, community detection, spam detection</td><td>PageRank, finding topical communities</td></tr>
<tr><td><b>Usage mining</b></td><td>Server logs, clickstreams, queries</td><td>Session analysis, path analysis, recommender input</td><td>Improving site navigation</td></tr>
</tbody></table></div>
<p>Content mining reuses the text-mining pipeline from topic 5.4; the additional problem is HTML markup, boilerplate and navigation clutter that must be stripped before the content is usable.</p>

<h2 id="structure">Link analysis</h2>
<h3>PageRank</h3>
<p>Treats the web as a graph and interprets a link as a vote. A page's importance is the probability that a random surfer is on it:</p>
<div class="formula"><span class="fx">PR(p) = (1 − d)/N + d · Σ_{q → p} PR(q)/L(q)</span></div>
<p>d is the damping factor (usually 0.85), L(q) is the out-degree of q, and N is the number of pages. The (1−d)/N term is the teleport: the surfer jumps to a random page with probability 0.15, which also prevents rank from being trapped in cycles.</p>
<p><b>Worked, two iterations.</b> Three pages: A links to B and C; B links to C; C links to A. N = 3, d = 0.85, initial PR = 1/3 each.</p>
<div class="table-wrap"><table>
<thead><tr><th>Page</th><th class="num">Start</th><th class="num">After iter 1</th><th class="num">After iter 2</th></tr></thead>
<tbody>
<tr><td>A</td><td class="num">0.3333</td><td class="num">0.3333</td><td class="num">0.4538</td></tr>
<tr><td>B</td><td class="num">0.3333</td><td class="num">0.1917</td><td class="num">0.1917</td></tr>
<tr><td>C</td><td class="num">0.3333</td><td class="num">0.4750</td><td class="num">0.3546</td></tr>
</tbody></table></div>
<p><b>Iteration 1.</b> PR(A) = 0.05 + 0.85×(PR(C)/1) = 0.05 + 0.85×0.3333 = 0.3333. PR(B) = 0.05 + 0.85×(PR(A)/2) = 0.05 + 0.1417 = 0.1917. PR(C) = 0.05 + 0.85×(PR(A)/2 + PR(B)/1) = 0.05 + 0.85×(0.1667 + 0.3333) = 0.4750.</p>
<p><b>Check the sum.</b> 0.3333 + 0.1917 + 0.4750 = 1.0000 ✓ — rank is conserved, which is the diagnostic that the implementation is right.</p>
<p><b>Iteration 2.</b> PR(A) = 0.05 + 0.85×0.4750 = 0.4538; PR(B) = 0.05 + 0.85×0.1667 = 0.1917; PR(C) = 0.05 + 0.85×(0.1667 + 0.1917) = 0.3546. Sum = 1.0001 (rounding) ✓.</p>
<div class="ans"><b>Result.</b> Continuing converges with C highest: pages that receive links from pages with many links are favoured less than pages receiving a single link from an important page — the "vote by an important page counts more" principle.</div>

<h3>HITS</h3>
<p>Distinguishes <b>hubs</b> (pages that link to good authorities) from <b>authorities</b> (pages linked to by good hubs), and updates each from the other:</p>
<div class="formula"><span class="fx">auth(p) = Σ_{q → p} hub(q)&nbsp;&nbsp;·&nbsp;&nbsp; hub(p) = Σ_{p → r} auth(r)</span></div>
<p>HITS is query-dependent (run on a small subgraph around the search results) whereas PageRank is query-independent (computed once for the whole graph).</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>PageRank</th><th>HITS</th></tr></thead>
<tbody>
<tr><td>Scope</td><td>Whole graph, query-independent</td><td>Query-specific subgraph</td></tr>
<tr><td>Output</td><td>One score per page</td><td>Two scores: hub and authority</td></tr>
<tr><td>Computation</td><td>Power iteration on the whole matrix</td><td>Iteration on a small subgraph per query</td></tr>
<tr><td>Weakness</td><td>Favours old, heavily linked pages; topic drift</td><td>Expensive per query; unstable on small graphs</td></tr>
</tbody></table></div>

<h2 id="usage">Web usage mining</h2>
<ol>
<li><b>Preprocessing</b> — clean the log (remove robots and error requests), identify users (cookies or IP plus agent), reconstruct sessions by timeout, and map URLs to content categories.</li>
<li><b>Pattern discovery</b> — frequent paths, association rules between pages, clustering of users or pages, sequential patterns.</li>
<li><b>Analysis</b> — interpret in business terms: where users abandon, which navigation paths lead to conversion.</li>
</ol>
<p><b>Session reconstruction is the hard part.</b> A shared IP behind a corporate proxy conflates many users; a single user on two devices splits into two. Every downstream conclusion depends on this step, and it is rarely reported honestly.</p>

<h2 id="challenges">Challenges specific to web data</h2>
<ul>
<li><b>Scale</b> — billions of pages; sampling and distributed computation are mandatory.</li>
<li><b>Heterogeneity and noise</b> — no schema, malformed HTML, duplicated content, link farms.</li>
<li><b>Dynamic content</b> — pages change and disappear; a crawl is a snapshot.</li>
<li><b>Link spam</b> — artificially inflated link structure designed to game ranking; detection uses graph statistics.</li>
<li><b>Privacy</b> — clickstreams and queries are personal data; aggregation and consent are legal requirements in many jurisdictions.</li>
<li><b>Evaluation</b> — no ground truth for "best page"; relevance judgements or click-through are used instead.</li>
</ul>

<div class="industry"><span class="label">Industry: e-commerce</span>Usage mining identifies the abandonment step in checkout; structure mining finds that the help pages that convert best are those linked from the cart; content mining classifies the resulting support tickets. The three kinds of web mining answer three different questions about the same site.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Treating PageRank as relevance.</b> It measures link-based importance, not whether a page answers a query.</li>
<li><b>Ignoring link spam.</b> Unfiltered link graphs reward manipulation.</li>
<li><b>Assuming an IP address is a user.</b> Proxies and shared devices break the assumption.</li>
<li><b>Mining usage logs without privacy controls.</b></li>
</ul>`,
  examples: [
    {
      title: 'One PageRank iteration on a four-page graph',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Pages: A links to B; B links to A and C; C links to A; D links to C. N = 4, d = 0.85, initial PR = 0.25 each. Compute one iteration and verify that rank is conserved.</p>',
      solution: '<ol class="steps"><li><b>Out-degrees.</b> A = 1, B = 2, C = 1, D = 1.</li><li><b>Teleport term</b> = (1−0.85)/4 = 0.0375.</li><li><b>PR(A)</b> = 0.0375 + 0.85×(PR(B)/2 + PR(C)/1) = 0.0375 + 0.85×(0.125 + 0.25) = 0.0375 + 0.31875 = 0.35625.</li><li><b>PR(B)</b> = 0.0375 + 0.85×(PR(A)/1) = 0.0375 + 0.2125 = 0.25000.</li><li><b>PR(C)</b> = 0.0375 + 0.85×(PR(B)/2 + PR(D)/1) = 0.0375 + 0.85×(0.125 + 0.25) = 0.35625.</li><li><b>PR(D)</b> = 0.0375 + 0 (no in-links) = 0.0375.</li><li><b>Sum</b> = 0.35625 + 0.25 + 0.35625 + 0.0375 = 1.0000 — rank is conserved, because every page has at least one out-link, so no rank is lost to a dangling node.</li></ol><div class="ans"><b>Answer.</b> One iteration gives (0.3563, 0.2500, 0.3563, 0.0375), summing to 1.0000.</div><p><b>Interpretation.</b> A and C tie because each receives one link from B (worth 0.10625) plus one link from a page with a single out-link (worth 0.2125). D receives nothing, so it keeps only the teleport term. If a page had no out-link at all, its rank would leak and the sum would fall below 1 — the dangling-node problem that a correct implementation must handle by redistributing that rank uniformly.</p>'
    }
  ],
  mcq: [
    { q: 'PageRank measures:', options: ['Query relevance', 'Link-based importance in the graph', 'Page load speed', 'Text similarity'], a: 1, exp: 'It is a query-independent measure of importance derived from the link structure.', level: 'basic' },
    { q: 'The damping factor d in PageRank represents:', options: ['The probability of following a link rather than jumping to a random page', 'The number of pages', 'The out-degree', 'The convergence threshold'], a: 0, exp: 'd = 0.85 means the surfer follows links 85% of the time and teleports 15% of the time.', level: 'basic' },
    { q: 'HITS differs from PageRank because it:', options: ['Produces hub and authority scores on a query-specific subgraph', 'Uses no link information', 'Is query-independent', 'Requires no iteration'], a: 0, exp: 'HITS is query-dependent and yields two scores per page.', level: 'intermediate' },
    { q: 'The hardest step in web usage mining is usually:', options: ['Clustering', 'Session reconstruction and user identification', 'Computing PageRank', 'Text classification'], a: 1, exp: 'Proxies and multiple devices make user and session identification error-prone.', level: 'intermediate' }
  ],
  short: [
    { q: 'Distinguish web content, structure and usage mining with one task each.', a: '<p><b>Content mining</b> analyses the material on pages — text, images, markup — for classification, clustering or extraction, for example classifying product pages into categories. <b>Structure mining</b> analyses the hyperlink graph for ranking or community detection, for example computing PageRank. <b>Usage mining</b> analyses logs and clickstreams to reconstruct sessions and find navigation patterns, for example identifying the page where users abandon checkout.</p>' },
    { q: 'Write the PageRank formula and explain the teleport term.', a: '<p>PR(p) = (1−d)/N + d·Σ<sub>q→p</sub>PR(q)/L(q), where d is the damping factor (0.85), L(q) the out-degree of q, and N the number of pages. The term (1−d)/N is the teleport probability: with probability 0.15 the random surfer jumps to a uniformly random page instead of following a link. It guarantees that rank cannot be trapped in cycles or dead ends, and it makes the iteration converge to a unique stationary distribution.</p>' }
  ],
  long: [
    { q: 'Explain web mining: its three categories, link analysis with the PageRank algorithm and a worked iteration, web usage mining and its preprocessing, and the challenges of web data.', a: '<p><b>Categories.</b> Content mining applies text and media mining to page material; structure mining analyses the hyperlink graph; usage mining analyses logs and clickstreams. Each answers a different question about the same site.</p><p><b>PageRank.</b> PR(p) = (1−d)/N + d·Σ<sub>q→p</sub>PR(q)/L(q), with d = 0.85. It is the stationary probability of a random surfer who follows links with probability d and teleports with probability 1−d. Worked: for a three-page graph A→{B,C}, B→C, C→A with initial 1/3 each, one iteration gives (0.3333, 0.1917, 0.4750) and two iterations give (0.4538, 0.1917, 0.3546), with the sum conserved at 1 — the check that validates an implementation. Dangling pages leak rank and must be handled explicitly.</p><p><b>HITS.</b> A query-dependent alternative producing hub and authority scores that reinforce each other on a small subgraph around the search results.</p><p><b>Usage mining.</b> Preprocess the log to remove robots and errors, identify users, reconstruct sessions by timeout and map URLs to content categories; then discover frequent paths, association rules and user or page clusters; then interpret in business terms. Session reconstruction is the step on which every conclusion depends, and it is the least reliable.</p><p><b>Challenges.</b> Scale, heterogeneity and noise, dynamic content, link spam, privacy and the absence of ground truth for relevance — which is why evaluation uses relevance judgements, click-through or downstream business metrics rather than accuracy.</p>' }
  ]
}

);
