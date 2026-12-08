/* Module 4 — Cluster Analysis */
window.DWDM.topics = window.DWDM.topics || [];
window.DWDM.topics.push(

{
  id: 'u4-data-types', unit: 4, num: '4.1',
  title: 'Types of Data in Cluster Analysis and Proximity Measures',
  subtopics: ['Interval-scaled, binary, nominal, ordinal, mixed data', 'Distance and similarity measures', 'Scaling before clustering'],
  summary: 'Every clustering method needs a number that says how close two objects are. That number depends on the data type, and the choice changes the clusters.',
  body: `
<h2 id="def">Clustering</h2>
<div class="def"><span class="label">Definition</span><p>Clustering partitions a set of unlabelled objects into groups such that objects within a group are more similar to each other than to objects in other groups. It is unsupervised: there is no correct answer to compare against, only internal criteria and domain judgement.</p></div>

<h2 id="types">Data types you must handle</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Example</th><th>Natural measure</th></tr></thead>
<tbody>
<tr><td>Interval-scaled (continuous)</td><td>age, income, temperature</td><td>Euclidean, Manhattan, Minkowski, correlation</td></tr>
<tr><td>Binary (symmetric / asymmetric)</td><td>owns_car (yes/no), presence of a word</td><td>Simple matching or Jaccard</td></tr>
<tr><td>Nominal (categorical)</td><td>colour, city, blood group</td><td>Mismatch count, or one-hot + distance</td></tr>
<tr><td>Ordinal</td><td>rating: poor/fair/good/excellent</td><td>Rank then scale to [0,1]</td></tr>
<tr><td>Ratio-scaled</td><td>growth rates, counts</td><td>Log transform then interval measures</td></tr>
<tr><td>Mixed</td><td>a customer record</td><td>Weighted combination of per-type distances</td></tr>
</tbody></table></div>

<h2 id="numeric">Measures for continuous data</h2>
<div class="formula"><span class="label">Minkowski family</span><span class="fx">d(i,j) = ( Σ_f |x_if − x_jf|^p )^(1/p)<br>p = 1 Manhattan · p = 2 Euclidean · p → ∞ Chebyshev (max)</span></div>
<ul>
<li><b>Euclidean</b> — the default; assumes comparable, standardised scales.</li>
<li><b>Manhattan</b> — more robust to outliers, and natural for grid-like data (city travel distance).</li>
<li><b>Cosine</b> — compares direction, ignoring magnitude; standard for text.</li>
<li><b>Correlation (Pearson)</b> — compares shape after removing the mean; used for time-series profiles.</li>
</ul>
<p><b>Worked.</b> a = (1,2), b = (4,6). Manhattan = 3 + 4 = 7; Euclidean = √(9+16) = 5; Chebyshev = max(3,4) = 4; Minkowski p = 3 = (27+64)<sup>1/3</sup> = 91<sup>1/3</sup> = 4.497; cosine = (1×4 + 2×6)/(√5 × √52) = 16/(2.236×7.211) = 16/16.125 = 0.992.</p>

<h2 id="binary">Binary data</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Object j = 1</th><th>Object j = 0</th></tr></thead>
<tbody>
<tr><td><b>Object i = 1</b></td><td>f₁₁</td><td>f₁₀</td></tr>
<tr><td><b>Object i = 0</b></td><td>f₀₁</td><td>f₀₀</td></tr>
</tbody></table></div>
<div class="formula"><span class="fx">Simple matching: d = (f₁₀ + f₀₁)/(f₁₁ + f₁₀ + f₀₁ + f₀₀)<br>
Jaccard: d = (f₁₀ + f₀₁)/(f₁₁ + f₁₀ + f₀₁)</span></div>
<p><b>Symmetric</b> attributes (gender, where both values are equally informative) use simple matching. <b>Asymmetric</b> attributes (presence of a disease, purchase of a product, a word in a document) use Jaccard, because co-absence carries almost no information.</p>
<p><b>Worked.</b> Two market baskets: i has {bread, milk, eggs}, j has {bread, milk, beer}. Universe of 8 items. f₁₁ = 2 (bread, milk), f₁₀ = 1 (eggs), f₀₁ = 1 (beer), f₀₀ = 4. Simple matching = (1+1)/8 = 0.25 → similarity 0.75; Jaccard = 2/(2+1+1) = 0.50 → distance 0.50. Jaccard is the right choice: the four items neither bought say nothing about similarity.</p>

<h2 id="nominal">Nominal and ordinal</h2>
<p><b>Nominal:</b> d(i,j) = (p − m)/p, where p is the number of attributes and m the number of matches. With three attributes colour, city, grade and two matches, d = 1/3.</p>
<p><b>Ordinal:</b> replace value v by its rank r ∈ {1..M}, then map to [0,1] with z = (r − 1)/(M − 1), then use any interval measure. Example: ratings poor, fair, good, excellent → 0, 0.333, 0.667, 1.000.</p>

<h2 id="mixed">Mixed data</h2>
<p>Compute a per-attribute dissimilarity d<sub>ij</sub><sup>(f)</sup> in [0,1] using the rule for that attribute's type, then average over attributes that are present for both objects:</p>
<div class="formula"><span class="fx">d(i,j) = Σ_f δ_ij^(f) d_ij^(f) / Σ_f δ_ij^(f)&nbsp;&nbsp;(δ = 0 if either value is missing)</span></div>
<p>Attributes can be weighted. The formula is the standard one from Han and Kamber and is what an exam answer should reproduce.</p>

<h2 id="scale">Scaling before clustering</h2>
<p>Min-max or z-score each continuous attribute, otherwise the largest-range attribute dominates every distance. Income in rupees and age in years, unscaled, means clustering is clustering on income only.</p>
<div class="warn"><span class="label">A subtlety</span>Standardising is not always right: if attributes have different importance, standardising forces them to contribute equally. The alternative is to scale deliberately and document the weights — a modelling decision, not a preprocessing formality.</div>

<div class="industry"><span class="label">Industry: retail segmentation</span>Recency, frequency and monetary value are on three wildly different scales. RFM clustering standardises all three, then uses k-means; without standardisation the monetary attribute alone determines the segments, and the resulting "customer segments" are simply spend deciles.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Using simple matching on sparse binary data.</b> Co-absence inflates similarity; use Jaccard.</li>
<li><b>Not scaling.</b> The largest-range attribute dominates.</li>
<li><b>Treating ordinal values as numbers.</b> "Good" is not 2 units above "fair" unless the ranks are scaled properly.</li>
<li><b>Using Euclidean distance on text counts.</b> Cosine is the standard for a reason: document length dominates Euclidean.</li>
</ul>`,
  lab: 'similarity',
  examples: [
    {
      title: 'Mixed-type distance for two customer records',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Two customers: A = (age 30, income ₹60,000, city Pune, rating good), B = (age 40, income ₹80,000, city Mumbai, rating excellent). Ranges: age 20–60, income ₹20,000–₹1,20,000. Ratings on a 4-point ordinal scale. Compute the mixed distance with equal weights.</p>',
      solution: '<ol class="steps"><li><b>Age (interval, min-max):</b> |30−40|/(60−20) = 10/40 = 0.250.</li><li><b>Income:</b> |60,000−80,000|/(1,20,000−20,000) = 20,000/1,00,000 = 0.200.</li><li><b>City (nominal):</b> Pune ≠ Mumbai → 1.</li><li><b>Rating (ordinal):</b> good = rank 3, excellent = rank 4 on a 4-point scale → z = (3−1)/3 = 0.667 and (4−1)/3 = 1.000 → |0.667−1.000| = 0.333.</li><li><b>Average:</b> (0.250 + 0.200 + 1 + 0.333)/4 = 1.783/4 = 0.446.</li><li><b>Verification.</b> All four contributions lie in [0,1] ✓, and the nominal mismatch contributes the most (1.0), which is why nominal attributes often need down-weighting in mixed data.</li></ol><div class="ans"><b>Answer.</b> d(A,B) = 0.446.</div><p><b>Interpretation.</b> The result is dominated by the city mismatch. If city is a weak signal for the clustering question, weight it at 0.5 and the distance falls to (0.250+0.200+0.5+0.333)/3.5 = 1.283/3.5 = 0.367.</p>'
    }
  ],
  mcq: [
    { q: 'For sparse binary data such as market baskets, the appropriate measure is:', options: ['Simple matching coefficient', 'Jaccard coefficient', 'Euclidean distance', 'Pearson correlation'], a: 1, exp: 'Co-absence carries little information, so Jaccard excludes f₀₀.', level: 'basic' },
    { q: 'Minkowski distance with p = 1 is:', options: ['Euclidean', 'Manhattan', 'Chebyshev', 'Cosine'], a: 1, exp: 'p = 1 sums absolute differences; p = 2 is Euclidean and p → ∞ is Chebyshev.', level: 'basic' },
    { q: 'Cosine similarity differs from Euclidean distance mainly because it:', options: ['Ignores direction', 'Ignores magnitude', 'Requires discrete data', 'Is always smaller'], a: 1, exp: 'It measures the angle between vectors, so scaling a vector does not change the similarity.', level: 'intermediate' },
    { q: 'In the mixed-data dissimilarity formula, the indicator δ is 0 when:', options: ['Values match', 'Either value is missing', 'Both are numeric', 'The attribute is nominal'], a: 1, exp: 'Missing values are excluded from both numerator and denominator.', level: 'intermediate' }
  ],
  short: [
    { q: 'Give the formulas for the simple matching coefficient and the Jaccard coefficient, and say when each is appropriate.', a: '<p>Simple matching: d = (f₁₀ + f₀₁)/(f₁₁ + f₁₀ + f₀₁ + f₀₀). Jaccard: d = (f₁₀ + f₀₁)/(f₁₁ + f₁₀ + f₀₁). Simple matching suits symmetric attributes where 0 and 1 are equally informative, such as gender. Jaccard suits asymmetric attributes where a co-absence says nothing — market baskets, document terms, presence of a rare disease — because counting the large f₀₀ term would make every pair look similar.</p>' },
    { q: 'Why must continuous attributes be scaled before a distance-based clustering?', a: '<p>Because distance sums contributions across attributes, so an attribute with a larger numeric range dominates. With income in lakhs and age in years, the income term is orders of magnitude larger, and the clustering effectively ignores age. Min-max or z-score scaling puts attributes on a comparable footing — with the caveat that standardising also removes deliberate differences in importance, so the choice should be documented.</p>' }
  ],
  long: [
    { q: 'Discuss the types of data encountered in cluster analysis and the proximity measures used for each. Include formulas, a worked example for two types, and the role of scaling.', a: '<p><b>Data types.</b> Interval-scaled (age, income), binary symmetric and asymmetric, nominal (city, colour), ordinal (ratings), ratio-scaled (counts, growth rates) and mixed records that combine several types.</p><p><b>Interval-scaled.</b> Minkowski distance d = (Σ|x<sub>if</sub>−x<sub>jf</sub>|<sup>p</sup>)<sup>1/p</sup>, with p = 1 Manhattan, p = 2 Euclidean and p → ∞ Chebyshev. Cosine similarity measures direction; Pearson correlation measures shape after removing the mean. Worked: a = (1,2), b = (4,6) gives Manhattan 7, Euclidean 5, Chebyshev 4, cosine 0.992.</p><p><b>Binary.</b> Simple matching (f₁₀+f₀₁)/(f₁₁+f₁₀+f₀₁+f₀₀) for symmetric attributes; Jaccard (f₁₀+f₀₁)/(f₁₁+f₁₀+f₀₁) for asymmetric ones. Worked market baskets: f₁₁ = 2, f₁₀ = 1, f₀₁ = 1, f₀₀ = 4 give simple matching 0.25 and Jaccard 0.50 — the Jaccard value is the honest measure of basket similarity.</p><p><b>Nominal and ordinal.</b> Nominal dissimilarity is (p−m)/p; ordinal values are replaced by scaled ranks (r−1)/(M−1) and then treated as interval data.</p><p><b>Mixed data.</b> Compute per-attribute dissimilarities in [0,1] and take the weighted average over attributes present in both objects, with missing values excluded via the indicator δ.</p><p><b>Scaling.</b> Essential for distance-based methods; min-max or z-score. The choice of measure and scaling is itself a modelling decision that changes the clusters, so it must be documented and validated — for example by checking that the clusters remain stable under a different measure.</p>' }
  ]
},

{
  id: 'u4-methods', unit: 4, num: '4.2',
  title: 'A Categorisation of Major Clustering Methods',
  subtopics: ['Partitioning, hierarchical, density, grid, model-based', 'Requirements of a good clustering algorithm', 'How to choose a family'],
  summary: 'The taxonomy that organises the rest of the unit: five families, what each assumes, and what each is good at.',
  body: `
<h2 id="taxonomy">The five families</h2>
<div class="table-wrap"><table>
<thead><tr><th>Family</th><th>Representative algorithms</th><th>Core idea</th><th>Assumes</th></tr></thead>
<tbody>
<tr><td><b>Partitioning</b></td><td>k-means, k-medoids (PAM), CLARA, CLARANS</td><td>Divide n objects into k clusters, optimising an objective (usually SSE)</td><td>Convex, roughly equal-sized clusters; k known</td></tr>
<tr><td><b>Hierarchical</b></td><td>AGNES, DIANA, BIRCH, CURE, Chameleon</td><td>Build a dendrogram by merging or splitting, then cut it</td><td>No shape assumption, but linkage choice matters</td></tr>
<tr><td><b>Density-based</b></td><td>DBSCAN, OPTICS, DENCLUE</td><td>Grow clusters from regions of high density; label the rest noise</td><td>Clusters are dense regions separated by sparse ones</td></tr>
<tr><td><b>Grid-based</b></td><td>STING, CLIQUE, WaveCluster</td><td>Quantise the space into cells and cluster the cells</td><td>Fast; quality depends on grid resolution</td></tr>
<tr><td><b>Model-based</b></td><td>EM / Gaussian mixtures, SOM, COBWEB</td><td>Fit a statistical or neural model to the data</td><td>Data generated by the assumed model</td></tr>
</tbody></table></div>
<p>Two further axes cut across the families: <b>hard vs fuzzy</b> (does a point belong to exactly one cluster or with a degree of membership?) and <b>complete vs partial</b> (must every point be assigned, or may some be noise?).</p>

<h2 id="requirements">What a good clustering algorithm should do</h2>
<ol>
<li><b>Scalability</b> — work on millions of objects, not thousands.</li>
<li><b>Handle mixed attribute types</b> and arbitrary shapes.</li>
<li><b>Discover clusters of arbitrary shape, size and density.</b></li>
<li><b>Require minimal domain knowledge</b> for input parameters such as k.</li>
<li><b>Be insensitive to input order</b> and robust to noise.</li>
<li><b>Be interpretable and usable</b> — the clusters must mean something to a domain expert.</li>
</ol>
<p>No algorithm satisfies all six; every choice is a trade-off, and stating which requirement you are trading away is what distinguishes a good answer.</p>

<h2 id="choose">How to choose a family</h2>
<div class="table-wrap"><table>
<thead><tr><th>If your data or question is…</th><th>Try</th><th>Because</th></tr></thead>
<tbody>
<tr><td>Large, numeric, roughly spherical</td><td>k-means</td><td>Fast and simple; k can be chosen by elbow or silhouette</td></tr>
<tr><td>Contains outliers you cannot remove</td><td>k-medoids or DBSCAN</td><td>Medoids resist outliers; DBSCAN labels them as noise</td></tr>
<tr><td>Of unknown cluster count and you want a hierarchy</td><td>AGNES / DIANA</td><td>The dendrogram is cut at any level</td></tr>
<tr><td>Arbitrary shapes, e.g. geographic</td><td>DBSCAN / OPTICS</td><td>Density connectivity follows shape</td></tr>
<tr><td>Very high-dimensional and sparse</td><td>Subspace clustering (CLIQUE, PROCLUS)</td><td>Clusters exist in subsets of dimensions</td></tr>
<tr><td>Generated by overlapping distributions</td><td>EM / Gaussian mixture</td><td>Soft assignment with probabilities</td></tr>
<tr><td>With must-link / cannot-link constraints</td><td>Constrained clustering</td><td>Domain knowledge is respected</td></tr>
</tbody></table></div>

<h2 id="eval">Evaluating a clustering</h2>
<p>There are no labels, so evaluation is either internal or external.</p>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Measure</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Internal</td><td>SSE (within-cluster sum of squares)</td><td>Lower is tighter, but always falls as k grows</td></tr>
<tr><td>Internal</td><td>Silhouette s(i) = (b−a)/max(a,b)</td><td>Per-point fit, −1 to 1</td></tr>
<tr><td>Internal</td><td>Davies–Bouldin, Calinski–Harabasz</td><td>Ratio of between- to within-cluster spread</td></tr>
<tr><td>External</td><td>Purity, Rand index, Adjusted Rand Index, NMI</td><td>Agreement with known labels, when available</td></tr>
</tbody></table></div>
<p>The <b>elbow method</b> plots SSE against k and looks for the point where improvement flattens; it is a heuristic, not a test. The silhouette is more informative because it penalises both loose clusters and clusters that are close together.</p>

<div class="industry"><span class="label">Industry: telecom</span>A churn team starts with k-means on usage features because it is fast and the segments must be explainable to marketing. When the segments turn out to contain a long tail of anomalous SIMs, DBSCAN is run alongside to isolate noise, and the two results are combined rather than choosing one.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Assuming k-means will find non-convex clusters.</b> It will not; it cuts them with straight boundaries.</li>
<li><b>Choosing k by SSE alone.</b> SSE always decreases with k.</li>
<li><b>Ignoring noise.</b> Partitioning methods force every outlier into a cluster.</li>
<li><b>Reporting clusters without validating them against domain meaning.</b></li>
</ul>`,
  examples: [
    {
      title: 'Selecting a method family for three problems',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>Recommend a family and an algorithm, with one justification and one limitation, for: (a) 2 crore GPS points to find delivery zones; (b) 500 customers with mixed numeric and categorical attributes, unknown number of segments; (c) 5,000 genes measured across 200 samples where only subsets of genes co-vary.</p>',
      solution: '<ol class="steps"><li><b>(a) GPS points → density-based (DBSCAN or OPTICS).</b> Urban zones are arbitrary shapes with sparse gaps, and noise (GPS errors) must be excluded. Limitation: one global ε struggles when zones have very different densities; use OPTICS or a spatial index plus sampling.</li><li><b>(b) 500 mixed records, unknown k → hierarchical (AGNES with average linkage) on a mixed distance.</b> The dendrogram allows the number of segments to be decided after seeing the structure. Limitation: O(n²) memory and sensitivity to the linkage and distance choices.</li><li><b>(c) Genes × samples → subspace or biclustering (CLIQUE, PROCLUS or a biclustering method).</b> Full-dimensional distance is meaningless with 5,000 attributes; clusters exist in subsets of genes and subsets of samples. Limitation: exponential subspace search and many candidate patterns to filter.</li></ol><p><b>Interpretation.</b> The data type and the shape assumption decide the family; the size decides the specific algorithm.</p>'
    }
  ],
  mcq: [
    { q: 'Which family makes no assumption about cluster shape?', options: ['Partitioning', 'Density-based', 'Grid-based', 'Model-based'], a: 1, exp: 'Density methods follow connected dense regions and can represent arbitrary shapes.', level: 'basic' },
    { q: 'CLARA and CLARANS belong to which family?', options: ['Hierarchical', 'Partitioning', 'Density-based', 'Grid-based'], a: 1, exp: 'They are sampling-based variants of k-medoids, hence partitioning methods.', level: 'intermediate' },
    { q: 'The elbow method is used to:', options: ['Choose the distance measure', 'Choose the number of clusters', 'Detect outliers', 'Scale attributes'], a: 1, exp: 'It looks for the k after which SSE improvement flattens.', level: 'basic' },
    { q: 'A silhouette value near 1 means a point is:', options: ['Badly clustered', 'Well matched to its own cluster and far from others', 'An outlier', 'In a cluster of size 1'], a: 1, exp: 's = (b−a)/max(a,b) approaches 1 when the point is much closer to its own cluster.', level: 'basic' }
  ],
  short: [
    { q: 'Name the five families of clustering methods with one algorithm each.', a: '<p>(1) <b>Partitioning</b> — k-means, k-medoids. (2) <b>Hierarchical</b> — AGNES, DIANA, BIRCH, CURE. (3) <b>Density-based</b> — DBSCAN, OPTICS, DENCLUE. (4) <b>Grid-based</b> — STING, CLIQUE, WaveCluster. (5) <b>Model-based</b> — EM with Gaussian mixtures, SOM, COBWEB. A sixth, often listed separately, is constraint-based clustering, which incorporates must-link and cannot-link requirements.</p>' },
    { q: 'State four requirements of a good clustering algorithm.', a: '<p>(1) <b>Scalability</b> to very large data sets. (2) Ability to <b>handle mixed attribute types</b> and clusters of arbitrary shape, size and density. (3) <b>Minimal input parameters</b> — the algorithm should not require the analyst to know k in advance if that is unknown. (4) <b>Robustness to noise and input order</b>, plus interpretable output. No algorithm satisfies all of them, so the trade-off must be stated.</p>' }
  ],
  long: [
    { q: 'Categorise the major clustering methods, describing the principle, representative algorithms, assumptions and limitations of each family, and explain how you would choose among them and evaluate the result.', a: '<p><b>Partitioning.</b> Divide n objects into k clusters by optimising an objective such as the sum of squared errors — k-means, k-medoids, CLARA, CLARANS. Assumption: convex, roughly equal-sized clusters and a known k. Limitation: local optima, sensitivity to initialisation and outliers, no noise handling.</p><p><b>Hierarchical.</b> Build a dendrogram by agglomerative merging (AGNES) or divisive splitting (DIANA), with BIRCH and CURE scaling it up. Assumption: a meaningful hierarchy exists; the result depends on the linkage. Limitation: O(n²) cost and irreversible merges.</p><p><b>Density-based.</b> Grow clusters from dense regions — DBSCAN, OPTICS, DENCLUE. Assumption: clusters are dense regions separated by sparse ones. Limitation: parameter sensitivity, especially a single global ε.</p><p><b>Grid-based.</b> Quantise space into cells and cluster cells — STING, CLIQUE, WaveCluster. Advantage: fast and independent of the number of objects. Limitation: resolution and boundary effects.</p><p><b>Model-based.</b> Fit a model — EM with Gaussian mixtures, SOM, COBWEB — giving soft assignments and a principled likelihood. Limitation: the model may be wrong, and the number of components must be chosen.</p><p><b>Selection and evaluation.</b> Choose by data type, expected shape, size, noise and whether k is known; then evaluate internally with SSE, silhouette, Davies–Bouldin or Calinski–Harabasz, externally with purity or the Adjusted Rand Index when labels exist, and always against domain interpretability.</p>' }
  ]
},

{
  id: 'u4-partitioning', unit: 4, num: '4.3',
  title: 'Partitioning Methods: k-Means and k-Medoids',
  subtopics: ['k-means algorithm and objective', 'Worked iterations with SSE', 'k-medoids, PAM, CLARA, CLARANS', 'Choosing k and handling weaknesses'],
  summary: 'The workhorse of clustering: alternate assignment and centroid update, and watch the sum of squared errors fall.',
  body: `
<h2 id="kmeans">k-means</h2>
<div class="formula"><span class="label">Objective</span><span class="fx">E = Σ_{i=1..k} Σ_{p ∈ C_i} ‖p − m_i‖²&nbsp;&nbsp;where m_i is the mean of cluster C_i</span></div>
<ol>
<li>Choose k and initial centroids (often k distinct points, or k-means++ selection).</li>
<li><b>Assignment:</b> assign each point to the cluster with the nearest centroid.</li>
<li><b>Update:</b> recompute each centroid as the mean of its members.</li>
<li>Repeat until assignments stop changing or a maximum number of iterations is reached.</li>
</ol>
<p>Each step reduces E, so the algorithm always terminates — but at a <b>local</b> minimum that depends on initialisation. Standard practice: several random restarts, keep the solution with the lowest E, or use k-means++ which spreads the initial centroids.</p>

<h2 id="worked">Worked example: two iterations</h2>
<p>Eight points: A(2,10), B(2,5), C(8,4), D(5,8), E(7,5), F(6,4), G(1,2), H(4,9). k = 3 with initial centroids c1 = (2,10), c2 = (5,8), c3 = (1,2).</p>
<h3>Iteration 1 — assignment</h3>
<div class="table-wrap"><table>
<thead><tr><th>Point</th><th class="num">d² to c1</th><th class="num">d² to c2</th><th class="num">d² to c3</th><th>Assigned</th></tr></thead>
<tbody>
<tr><td>A(2,10)</td><td class="num">0</td><td class="num">13</td><td class="num">65</td><td>c1</td></tr>
<tr><td>B(2,5)</td><td class="num">25</td><td class="num">18</td><td class="num">10</td><td>c3</td></tr>
<tr><td>C(8,4)</td><td class="num">72</td><td class="num">25</td><td class="num">53</td><td>c2</td></tr>
<tr><td>D(5,8)</td><td class="num">13</td><td class="num">0</td><td class="num">52</td><td>c2</td></tr>
<tr><td>E(7,5)</td><td class="num">50</td><td class="num">13</td><td class="num">45</td><td>c2</td></tr>
<tr><td>F(6,4)</td><td class="num">52</td><td class="num">17</td><td class="num">29</td><td>c2</td></tr>
<tr><td>G(1,2)</td><td class="num">65</td><td class="num">52</td><td class="num">0</td><td>c3</td></tr>
<tr><td>H(4,9)</td><td class="num">5</td><td class="num">2</td><td class="num">58</td><td>c2</td></tr>
</tbody></table></div>
<p>Clusters: C1 = {A}, C2 = {C, D, E, F, H}, C3 = {B, G}.</p>
<h3>Update centroids</h3>
<p>m1 = (2,10). m2 = ((8+5+7+6+4)/5, (4+8+5+4+9)/5) = (30/5, 30/5) = (6,6). m3 = ((2+1)/2, (5+2)/2) = (1.5, 3.5).</p>
<p>E after iteration 1 = 0 + (25+0+13+17+2) + (10+0) = 0 + 57 + 10 = <b>67</b>.</p>
<h3>Iteration 2 — reassignment with the new centroids</h3>
<div class="table-wrap"><table>
<thead><tr><th>Point</th><th class="num">d² to (2,10)</th><th class="num">d² to (6,6)</th><th class="num">d² to (1.5,3.5)</th><th>Assigned</th></tr></thead>
<tbody>
<tr><td>A(2,10)</td><td class="num">0</td><td class="num">32</td><td class="num">42.5</td><td>c1</td></tr>
<tr><td>B(2,5)</td><td class="num">25</td><td class="num">17</td><td class="num">2.5</td><td>c3</td></tr>
<tr><td>C(8,4)</td><td class="num">72</td><td class="num">8</td><td class="num">42.5</td><td>c2</td></tr>
<tr><td>D(5,8)</td><td class="num">13</td><td class="num">5</td><td class="num">32.5</td><td>c2</td></tr>
<tr><td>E(7,5)</td><td class="num">50</td><td class="num">2</td><td class="num">32.5</td><td>c2</td></tr>
<tr><td>F(6,4)</td><td class="num">52</td><td class="num">4</td><td class="num">20.5</td><td>c2</td></tr>
<tr><td>G(1,2)</td><td class="num">65</td><td class="num">41</td><td class="num">2.5</td><td>c3</td></tr>
<tr><td>H(4,9)</td><td class="num">5</td><td class="num">13</td><td class="num">36.5</td><td>c1</td></tr>
</tbody></table></div>
<p>Clusters: C1 = {A, H}, C2 = {C, D, E, F}, C3 = {B, G}. H has moved from C2 to C1.</p>
<h3>Update centroids again</h3>
<p>m1 = ((2+4)/2, (10+9)/2) = (3, 9.5). m2 = ((8+5+7+6)/4, (4+8+5+4)/4) = (6.5, 5.25). m3 = (1.5, 3.5).</p>
<p>E after iteration 2 = (0 + 5) + (8 + 5 + 2 + 4) + (2.5 + 2.5) = 5 + 19 + 5 = <b>29</b>.</p>
<div class="ans"><b>Result.</b> SSE fell from 67 to 29 across two iterations. Continuing would converge when no point changes cluster.</div>
<p><b>Verification.</b> Check one distance: H(4,9) to (6,6): (4−6)² + (9−6)² = 4 + 9 = 13 ✓, which is why H moved to c1 where the distance squared is 5.</p>

<h2 id="medoids">k-medoids and PAM</h2>
<p>k-means uses the mean, which outliers can drag arbitrarily. <b>k-medoids</b> represents each cluster by an actual data point, the medoid — the member with the smallest total distance to the others. The objective becomes the sum of absolute deviations:</p>
<div class="formula"><span class="fx">E = Σ_{i=1..k} Σ_{p ∈ C_i} |p − o_i|&nbsp;&nbsp;where o_i is a medoid (an actual object)</span></div>
<p><b>PAM</b> (Partitioning Around Medoids) alternates assignment with a swap search: for each medoid and each non-medoid, evaluate the change in E and accept the best swap. Cost O(k(n−k)²) per iteration, which is expensive for large n.</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>k-means</th><th>k-medoids / PAM</th></tr></thead>
<tbody>
<tr><td>Representative</td><td>Mean (not an actual point)</td><td>Medoid (an actual point)</td></tr>
<tr><td>Objective</td><td>Squared error</td><td>Absolute deviation</td></tr>
<tr><td>Outliers</td><td>Sensitive</td><td>Robust</td></tr>
<tr><td>Attribute types</td><td>Numeric only</td><td>Any type with a distance</td></tr>
<tr><td>Cost</td><td>O(nkd) per iteration</td><td>O(k(n−k)²) per iteration</td></tr>
</tbody></table></div>
<p><b>CLARA</b> applies PAM to several samples and keeps the best result, trading exactness for speed. <b>CLARANS</b> searches a graph of medoid sets with randomised restarts, which usually finds better solutions than CLARA at a controlled cost.</p>

<h2 id="k">Choosing k</h2>
<ul>
<li><b>Elbow:</b> plot SSE against k; choose where the marginal improvement flattens. Subjective, but quick.</li>
<li><b>Silhouette:</b> compute the average silhouette for each k and choose the maximum. More principled, more expensive.</li>
<li><b>Gap statistic:</b> compare the observed SSE with that of a null reference distribution.</li>
<li><b>Domain:</b> the business can act on five segments, not seventeen. This is a legitimate constraint.</li>
</ul>

<h2 id="limits">Weaknesses of k-means</h2>
<ul>
<li>Requires k in advance and assumes spherical, similar-sized clusters.</li>
<li>Sensitive to initialisation (use k-means++ and restarts) and to outliers (use k-medoids).</li>
<li>Only numeric attributes unless a distance is defined; cannot use categorical data natively (use k-prototypes or k-modes).</li>
<li>Every point is assigned; there is no noise concept.</li>
</ul>

<h2 id="code">k-means in Python</h2>
<pre><code>from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score
import numpy as np

X_s = StandardScaler().fit_transform(X)
best = None
for k in range(2, 9):
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(X_s)
    s = silhouette_score(X_s, km.labels_)
    print(k, round(km.inertia_, 2), round(s, 3))
    if best is None or s &gt; best[1]:
        best = (k, s)
print('best k by silhouette:', best)</code></pre>
<p><b>Notes.</b> <code>n_init=10</code> runs ten initialisations and keeps the best inertia; <code>inertia_</code> is the SSE; the silhouette is computed on the scaled data, which is why scaling must happen first. Always report both inertia and silhouette — they often disagree, and that disagreement is informative.</p>

<div class="industry"><span class="label">Industry: banking</span>Transaction-value clustering uses k-medoids, not k-means, because a handful of corporate accounts would pull every centroid toward them. The medoid is an actual transaction profile, which also makes the segment describable to the business — "this is the typical profile of segment 3".</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Reporting only the final SSE.</b> Show the iterations; the examiner wants to see the assignments and centroid updates.</li>
<li><b>Using squared distances for assignment and then reporting E as if it were Euclidean.</b> State the convention.</li>
<li><b>Choosing k because "five segments sound right".</b> Justify with elbow, silhouette or domain actionability.</li>
<li><b>Running k-means once.</b> Always restart or use k-means++.</li>
</ul>`,
  lab: 'kmeans',
  examples: [
    {
      title: 'One k-means iteration on six 1-D points',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>Points: 2, 4, 6, 8, 10, 12. k = 2 with initial centroids m1 = 2, m2 = 4. Perform one iteration and compute E.</p>',
      solution: '<ol class="steps"><li><b>Assign</b> (nearest centroid): 2 → m1 (0 vs 2); 4 → m2 (2 vs 0); 6 → m2 (4 vs 2); 8 → m2 (6 vs 4); 10 → m2 (8 vs 6); 12 → m2 (10 vs 8).</li><li><b>Clusters:</b> C1 = {2}, C2 = {4, 6, 8, 10, 12}.</li><li><b>Update:</b> m1 = 2; m2 = (4+6+8+10+12)/5 = 40/5 = 8.</li><li><b>Reassign:</b> 2 → m1 (0 vs 6); 4 → m1 (2 vs 4); 6 → m1 (4 vs 2)? 6−2 = 4, 8−6 = 2 → m2. 8 → m2 (6 vs 0); 10 → m2; 12 → m2.</li><li><b>Clusters:</b> C1 = {2, 4}, C2 = {6, 8, 10, 12}. Centroids m1 = 3, m2 = 9.</li><li><b>E:</b> C1: (2−3)² + (4−3)² = 2. C2: (6−9)² + (8−9)² + (10−9)² + (12−9)² = 9+1+1+9 = 20. Total = 22.</li><li><b>Verification.</b> Reassign with m1 = 3, m2 = 9: 2 → 1 vs 7 → m1; 4 → 1 vs 5 → m1; 6 → 3 vs 3 → tie (assign either, conventionally the first) — stable enough to converge at this configuration with E = 22.</li></ol><div class="ans"><b>Answer.</b> After one full iteration the clusters are {2,4} and {6,8,10,12} with centroids 3 and 9 and E = 22.</div><p><b>Interpretation.</b> The initialisation (2 and 4, both inside the left cluster) was poor; the algorithm recovered but a different start could converge to a worse local optimum, which is why restarts are standard.</p>'
    }
  ],
  mcq: [
    { q: 'The k-means objective is to minimise:', options: ['The number of clusters', 'The sum of squared distances from points to their cluster centroids', 'The maximum cluster diameter', 'The number of iterations'], a: 1, exp: 'E = ΣΣ‖p − m_i‖²; both steps reduce it, guaranteeing termination.', level: 'basic' },
    { q: 'k-medoids is preferred to k-means when:', options: ['The data is very large', 'Outliers are present or attributes are non-numeric', 'k is unknown', 'Clusters are spherical'], a: 1, exp: 'Medoids are actual points and use absolute deviation, so they resist outliers and work with any distance.', level: 'intermediate' },
    { q: 'CLARA improves on PAM by:', options: ['Using squared error', 'Applying PAM to several samples and keeping the best', 'Removing the need for k', 'Using a grid'], a: 1, exp: 'Sampling makes PAM tractable on large data at some loss of exactness.', level: 'intermediate' },
    { q: 'SSE always decreases as k increases, which is why k must be chosen by:', options: ['Minimising SSE', 'Elbow, silhouette or domain criteria', 'Maximising k', 'Random choice'], a: 1, exp: 'SSE is not comparable across k directly; use a criterion that penalises complexity.', level: 'basic' }
  ],
  short: [
    { q: 'Write the k-means algorithm and its objective function.', a: '<p>Objective: E = Σ<sub>i=1..k</sub> Σ<sub>p∈C_i</sub> ‖p − m_i‖², where m_i is the mean of cluster C_i. Algorithm: (1) choose k and initial centroids; (2) assign each point to the nearest centroid; (3) recompute each centroid as the mean of its members; (4) repeat steps 2–3 until assignments are unchanged. Each iteration reduces E, so the algorithm terminates at a local minimum that depends on initialisation.</p>' },
    { q: 'Why does k-means fail on non-convex clusters?', a: '<p>Because it assigns each point to the nearest centroid and represents a cluster by a single mean, which implicitly partitions the space into convex Voronoi cells separated by straight lines. A crescent or ring-shaped cluster has a mean outside the cluster itself, so the assignment rule cuts it apart. Density-based methods, which follow connected dense regions, handle such shapes.</p>' }
  ],
  long: [
    { q: 'Explain partitioning methods in detail: the k-means algorithm and objective, a worked iteration with SSE, k-medoids and PAM, CLARA and CLARANS, how to choose k, and the strengths and weaknesses of the family.', a: '<p><b>k-means.</b> Minimise E = ΣΣ‖p−m<sub>i</sub>‖² by alternating nearest-centroid assignment and mean recomputation. Both steps are non-increasing in E, so it terminates, but only at a local optimum.</p><p><b>Worked.</b> Eight points with k = 3 and initial centroids (2,10), (5,8), (1,2): iteration 1 assigns A to C1; C, D, E, F, H to C2; B, G to C3, giving centroids (2,10), (6,6), (1.5,3.5) and E = 67. Iteration 2 moves H to C1, giving clusters {A,H}, {C,D,E,F}, {B,G}, centroids (3,9.5), (6.5,5.25), (1.5,3.5) and E = 29.</p><p><b>k-medoids.</b> Represent each cluster by an actual point and minimise ΣΣ|p−o<sub>i</sub>|. PAM alternates assignment with the best swap, at O(k(n−k)²) per iteration; CLARA applies PAM to samples; CLARANS searches medoid sets with randomised restarts. Medoids are robust to outliers and work with arbitrary distance measures, which matters for categorical data.</p><p><b>Choosing k.</b> Elbow on SSE, maximum average silhouette, gap statistic, or a domain-driven limit on the number of actionable segments.</p><p><b>Strengths.</b> Simple, fast, scalable, easy to explain. <b>Weaknesses.</b> k must be known, clusters must be convex and similar in size, results depend on initialisation, outliers distort centroids, no noise handling, numeric attributes only.</p>' }
  ]
},

{
  id: 'u4-hierarchical', unit: 4, num: '4.4',
  title: 'Hierarchical Clustering Methods',
  subtopics: ['AGNES and DIANA', 'Linkage measures and the dendrogram', 'BIRCH, CURE and Chameleon', 'Strengths and costs'],
  summary: 'Build a tree of clusters instead of one partition: merge or split repeatedly, then cut the dendrogram where it makes sense.',
  body: `
<h2 id="idea">Two directions</h2>
<ul>
<li><b>Agglomerative (bottom-up), AGNES:</b> start with each object as its own cluster and repeatedly merge the two closest clusters.</li>
<li><b>Divisive (top-down), DIANA:</b> start with one cluster and repeatedly split the one whose internal dissimilarity is greatest.</li>
</ul>
<p>Either way the output is a <b>dendrogram</b>: a tree whose horizontal axis is the objects and whose vertical axis is the merge (or split) distance. Cutting the tree at a chosen height gives a partition; the height itself indicates how distinct the clusters are.</p>

<h2 id="linkage">Linkage: what "closest" means</h2>
<div class="table-wrap"><table>
<thead><tr><th>Linkage</th><th>Distance between clusters A and B</th><th>Behaviour</th></tr></thead>
<tbody>
<tr><td>Single (MIN)</td><td>min d(a,b) for a ∈ A, b ∈ B</td><td>Handles non-convex shapes but chains through sparse bridges</td></tr>
<tr><td>Complete (MAX)</td><td>max d(a,b)</td><td>Compact clusters; sensitive to outliers</td></tr>
<tr><td>Average (UPGMA)</td><td>mean of all pairwise distances</td><td>Compromise; robust</td></tr>
<tr><td>Centroid (UPGMC)</td><td>distance between centroids</td><td>Can produce inversions in the dendrogram</td></tr>
<tr><td>Ward</td><td>merge that minimises the increase in SSE</td><td>Compact, equal-sized clusters; Euclidean only</td></tr>
</tbody></table></div>

<h2 id="worked">Worked dendrogram (1-D points)</h2>
<p>Points: a = 1, b = 2, c = 5, d = 9, e = 10.</p>
<h3>Single linkage</h3>
<ol>
<li>Closest pair: (a,b) at distance 1 and (d,e) at distance 1. Merge both → {a,b} and {d,e}.</li>
<li>Distances: {a,b}–c = min(4,3) = 3; {d,e}–c = min(4,5) = 4; {a,b}–{d,e} = min(8,9,7,8) = 7.</li>
<li>Merge {a,b} with c at height 3 → {a,b,c}.</li>
<li>{a,b,c}–{d,e} = min(8,9,7,8,4,5) = 4. Merge at height 4.</li>
</ol>
<p>Merge heights: 1, 1, 3, 4.</p>
<h3>Complete linkage</h3>
<ol>
<li>Same first merges at height 1.</li>
<li>{a,b}–c = max(4,3) = 4; {d,e}–c = max(4,5) = 5; {a,b}–{d,e} = max(8,9,7,8) = 9.</li>
<li>Merge {a,b} with c at 4; then {a,b,c}–{d,e} = max(8,9,7,8,4,5) = 9.</li>
</ol>
<p>Merge heights: 1, 1, 4, 9.</p>
<div class="ans"><b>Comparison.</b> Both linkages find the same nesting here, but single linkage joins the two groups at height 4 while complete linkage needs height 9 — complete linkage reports the two groups as more distinct. Cutting either dendrogram at height 2 gives three clusters {a,b}, {c}, {d,e}; at height 5, single linkage gives two clusters and complete linkage still gives three.</div>

<h2 id="scaling">Scaling up: BIRCH, CURE, Chameleon</h2>
<h3>BIRCH</h3>
<p>Summarises data in a <b>CF-tree</b> (cluster feature tree). Each node stores a triple (N, LS, SS) — count, linear sum, squared sum — from which centroids and radii are computable. The tree is built in one pass with a threshold that controls node size; clustering is then applied to the leaf summaries rather than to all points.</p>
<ul>
<li><b>Strength:</b> one pass, O(n) time, handles noise and can be used purely as a data-reduction step before another method.</li>
<li><b>Weakness:</b> assumes clusters are spherical and similar in size (it uses radius-based summaries), and is order-sensitive.</li>
</ul>
<h3>CURE</h3>
<p>Represents each cluster by a fixed number of well-scattered representative points, then shrinks them toward the centroid by a factor α. Two clusters are merged if any pair of representatives is close.</p>
<ul>
<li><b>Strength:</b> handles non-spherical shapes and different sizes, because representatives capture shape and the shrink factor resists chaining.</li>
<li><b>Weakness:</b> more parameters (number of representatives, shrink factor) and sampling introduces sensitivity.</li>
</ul>
<h3>Chameleon</h3>
<p>A two-phase approach: build a sparse graph of k-nearest neighbours, partition it into small sub-clusters, then merge sub-clusters using <b>relative interconnectivity</b> and <b>relative closeness</b> — measures that compare internal density to external density. It can find clusters of varying shape and density, at the cost of parameter sensitivity and complexity.</p>

<div class="table-wrap"><table>
<thead><tr><th>Algorithm</th><th>Complexity</th><th>Shape</th><th>Key idea</th></tr></thead>
<tbody>
<tr><td>AGNES</td><td>O(n²) time, O(n²) memory</td><td>Depends on linkage</td><td>Repeated closest-pair merge</td></tr>
<tr><td>DIANA</td><td>O(n²)</td><td>Depends on split rule</td><td>Repeated split of the least cohesive cluster</td></tr>
<tr><td>BIRCH</td><td>O(n)</td><td>Spherical</td><td>CF-tree summaries, one pass</td></tr>
<tr><td>CURE</td><td>O(n²) with sampling, better with heaps</td><td>Arbitrary</td><td>Scattered representatives, shrunk</td></tr>
<tr><td>Chameleon</td><td>Depends on the graph</td><td>Arbitrary, varying density</td><td>Relative interconnectivity and closeness</td></tr>
</tbody></table></div>

<div class="industry"><span class="label">Industry: bioinformatics</span>Hierarchical clustering of gene-expression profiles is standard because the dendrogram itself is the deliverable: biologists read the branching order as a hypothesis about shared function. Ward linkage on correlation distance is the conventional default, and the tree is cut where the biology, not a statistic, suggests a boundary.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Thinking the algorithm gives "the" clustering.</b> It gives a hierarchy; you choose the cut.</li>
<li><b>Ignoring the linkage choice.</b> Single linkage chains, complete linkage breaks large clusters — the same data gives different answers.</li>
<li><b>Running AGNES on 10 lakh points.</b> O(n²) memory makes it impossible; use BIRCH or sample.</li>
<li><b>Believing BIRCH finds arbitrary shapes.</b> Its summaries are radius-based and therefore spherical.</li>
</ul>`,
  examples: [
    {
      title: 'Single versus complete linkage on five points',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Points in 1-D: 1, 3, 7, 8, 20. Build the merge sequence for (a) single and (b) complete linkage, and state the partition at a cut height of 3.</p>',
      solution: '<ol class="steps"><li><b>Pairwise distances:</b> (1,3) = 2; (3,7) = 4; (7,8) = 1; (8,20) = 12; (1,7) = 6; (1,8) = 7; (1,20) = 19; (3,8) = 5; (3,20) = 17; (7,20) = 13.</li><li><b>Single — step 1:</b> closest pair (7,8) at 1 → {7,8}.</li><li><b>Single — step 2:</b> distances from {7,8}: to 3 = min(4,5) = 4; to 1 = min(6,7) = 6; to 20 = min(13,12) = 12. Closest overall is (1,3) at 2 → {1,3}.</li><li><b>Single — step 3:</b> {1,3}–{7,8} = min(6,7,4,5) = 4; to 20 = min(19,17) = 17. Merge {1,3} with {7,8} at 4.</li><li><b>Single — step 4:</b> merge with 20 at min(19,17,13,12) = 12.</li><li><b>Complete — step 1:</b> (7,8) at 1. <b>Step 2:</b> (1,3) at 2. <b>Step 3:</b> {1,3}–{7,8} = max(6,7,4,5) = 7. <b>Step 4:</b> to 20 = max(19,17,13,12) = 19.</li><li><b>Cut at height 3:</b> single linkage has merged only (1,3) and (7,8), so the partition is {1,3}, {7,8}, {20}. Complete linkage has the same merges below 3, so the same partition.</li></ol><div class="ans"><b>Answer.</b> Single heights: 1, 2, 4, 12. Complete heights: 1, 2, 7, 19. At height 3 both give {1,3}, {7,8}, {20}.</div><p><b>Interpretation.</b> The two linkages agree at low heights and diverge sharply later: complete linkage insists the two dense pairs are far apart (7) while single linkage joins them through the gap (4).</p>'
    }
  ],
  mcq: [
    { q: 'AGNES is a:', options: ['Divisive method', 'Agglomerative method', 'Density-based method', 'Grid-based method'], a: 1, exp: 'It merges from singletons upward; DIANA is the divisive counterpart.', level: 'basic' },
    { q: 'Single linkage tends to:', options: ['Produce compact clusters', 'Chain through sparse bridges between clusters', 'Require k', 'Be O(n)'], a: 1, exp: 'Using the minimum distance lets a single close pair join two otherwise separate groups.', level: 'intermediate' },
    { q: 'BIRCH summarises data using:', options: ['A dendrogram', 'A CF-tree of (N, LS, SS) triples', 'Representative points', 'A grid'], a: 1, exp: 'Cluster features store count, linear sum and squared sum, from which centroids and radii are computed.', level: 'intermediate' },
    { q: 'Ward linkage merges the pair that:', options: ['Has the smallest minimum distance', 'Minimises the increase in within-cluster SSE', 'Has the largest maximum distance', 'Has the closest centroids'], a: 1, exp: 'Ward is variance-based and produces compact, similar-sized clusters.', level: 'intermediate' }
  ],
  short: [
    { q: 'Compare single, complete and average linkage with one advantage and one disadvantage each.', a: '<p><b>Single:</b> minimum inter-cluster distance — handles non-convex shapes, but chains through sparse bridges. <b>Complete:</b> maximum distance — produces compact clusters, but is sensitive to outliers and can split large clusters. <b>Average:</b> mean of all pairwise distances — a robust compromise that is less prone to chaining and less sensitive to single outliers, at the cost of blurring sharp boundaries.</p>' },
    { q: 'Why is hierarchical clustering unsuitable for very large data sets, and what is done about it?', a: '<p>Agglomerative methods need the full O(n²) distance matrix and O(n²) time, which is impossible for millions of objects. Remedies: summarise the data first with BIRCH\'s CF-tree or with micro-clusters and cluster the summaries; sample and cluster the sample, then assign the rest; or use CURE\'s representative-point approach, which allows sampling with a controlled loss of accuracy.</p>' }
  ],
  long: [
    { q: 'Explain hierarchical clustering: agglomerative and divisive approaches, the linkage measures, a worked dendrogram, and the scalable variants BIRCH, CURE and Chameleon, with the strengths and weaknesses of the family.', a: '<p><b>Approaches.</b> AGNES merges the closest pair repeatedly from singleton clusters; DIANA splits the least cohesive cluster repeatedly from one cluster. Both produce a dendrogram, cut at a chosen height to obtain a partition.</p><p><b>Linkage.</b> Single (minimum distance) handles non-convex shapes but chains; complete (maximum) gives compact clusters and is outlier-sensitive; average is a robust compromise; Ward minimises the increase in SSE and yields compact, similar-sized clusters; centroid linkage can produce inversions.</p><p><b>Worked.</b> For points 1, 3, 5, 9, 10 in one dimension, single linkage merges at heights 1, 1, 3, 4 while complete linkage merges at 1, 1, 4, 9 — the same nesting, but complete linkage reports the two groups as far more distinct.</p><p><b>Scalable variants.</b> BIRCH builds a CF-tree of (N, LS, SS) summaries in one pass and clusters the summaries — O(n) but spherical and order-sensitive. CURE represents clusters by scattered representative points shrunk toward the centroid, handling arbitrary shapes and sizes. Chameleon builds a k-nearest-neighbour graph and merges sub-clusters by relative interconnectivity and closeness, handling varying density at the cost of parameters.</p><p><b>Strengths.</b> No need to specify k in advance, a full hierarchy to inspect, and deterministic output for a given linkage. <b>Weaknesses.</b> O(n²) cost, irreversible merges or splits, and high sensitivity to the linkage and distance choices.</p>' }
  ]
},

{
  id: 'u4-density', unit: 4, num: '4.5',
  title: 'Density-Based Methods',
  subtopics: ['DBSCAN: core, border and noise', 'Parameter choice and limitations', 'OPTICS and DENCLUE', 'Why density finds arbitrary shapes'],
  summary: 'Clusters are dense regions separated by sparse ones. Follow density instead of distance to the centroid and arbitrary shapes become findable.',
  body: `
<h2 id="why">Why density</h2>
<p>A partitioning method must decide which cluster an object belongs to, even in a sparse region. A density method asks a different question: is there enough nearby evidence to say this region belongs to a cluster at all? Points in sparse regions become <b>noise</b>, which is often exactly what an analyst wants.</p>

<h2 id="dbscan">DBSCAN</h2>
<div class="def"><span class="label">Definitions (ε, MinPts)</span><p><b>ε-neighbourhood</b> N<sub>ε</sub>(p) = {q : dist(p,q) ≤ ε}. A point is <b>core</b> if |N<sub>ε</sub>(p)| ≥ MinPts (counting itself); <b>border</b> if it is not core but lies in the neighbourhood of a core point; <b>noise</b> otherwise. Two points are <b>density-connected</b> if there is a chain of core points between them. A cluster is a maximal set of density-connected points.</p></div>
<pre><code>for each unvisited point p:
    mark p visited
    N = neighbourhood(p, eps)
    if |N| &lt; MinPts: label p as NOISE          # may later become border
    else:
        start a new cluster C
        expand: for each q in N:
            if q unvisited: mark visited; Nq = neighbourhood(q, eps)
                            if |Nq| &gt;= MinPts: N = N union Nq
            if q not yet in any cluster: add q to C</code></pre>

<h2 id="worked">Worked classification of points</h2>
<p>ε = 1.2, MinPts = 3. Points: P0(1,1), P1(1.4,1.6), P2(1.9,1.2), P3(2.3,2.1), P4(1.1,2.4), P5(2.6,1.5), P6(6,6.2), P7(6.5,7), P8(7.1,6.4), P9(7.6,7.4), P10(6.2,7.6), P11(4.5,1.2), P12(9.2,9.1).</p>
<div class="table-wrap"><table>
<thead><tr><th>Point</th><th class="num">|N<sub>ε</sub>|</th><th>Role</th><th>Cluster</th></tr></thead>
<tbody>
<tr><td>P0 (1,1)</td><td class="num">3</td><td>core (P0, P1, P2)</td><td>C1</td></tr>
<tr><td>P1 (1.4,1.6)</td><td class="num">5</td><td>core</td><td>C1</td></tr>
<tr><td>P2 (1.9,1.2)</td><td class="num">5</td><td>core</td><td>C1</td></tr>
<tr><td>P3 (2.3,2.1)</td><td class="num">4</td><td>core</td><td>C1</td></tr>
<tr><td>P4 (1.1,2.4)</td><td class="num">2</td><td>border</td><td>C1</td></tr>
<tr><td>P5 (2.6,1.5)</td><td class="num">3</td><td>core</td><td>C1</td></tr>
<tr><td>P11 (4.5,1.2)</td><td class="num">1</td><td>noise</td><td>—</td></tr>
<tr><td>P6 (6,6.2)</td><td class="num">3</td><td>core</td><td>C2</td></tr>
<tr><td>P7 (6.5,7)</td><td class="num">5</td><td>core</td><td>C2</td></tr>
<tr><td>P8 (7.1,6.4)</td><td class="num">4</td><td>core</td><td>C2</td></tr>
<tr><td>P9 (7.6,7.4)</td><td class="num">3</td><td>core</td><td>C2</td></tr>
<tr><td>P10 (6.2,7.6)</td><td class="num">2</td><td>border</td><td>C2</td></tr>
<tr><td>P12 (9.2,9.1)</td><td class="num">1</td><td>noise</td><td>—</td></tr>
</tbody></table></div>
<p><b>Result:</b> two clusters of six and five points, and two noise points. The noise points are exactly the two isolated points — which is what a partitioning method could never report, because it must assign them somewhere.</p>
<div class="note"><span class="label">Check one neighbourhood</span>For P0(1,1): distances to P1 = √(0.16+0.36) = 0.721; to P2 = √(0.81+0.04) = 0.922; to P4 = √(0.01+1.96) = 1.404 &gt; 1.2. So N<sub>ε</sub>(P0) = {P0, P1, P2}, size 3 ≥ MinPts → core.</div>

<h2 id="params">Choosing ε and MinPts</h2>
<ul>
<li><b>MinPts:</b> rule of thumb MinPts ≥ d + 1 for d dimensions, often 2·d. Larger MinPts means fewer, denser clusters and more noise.</li>
<li><b>ε:</b> from the <b>k-distance plot</b> — sort each point's distance to its k-th nearest neighbour and look for the knee. The knee value is a sensible ε.</li>
<li><b>Too small ε</b> — everything is noise. <b>Too large ε</b> — all clusters merge into one.</li>
</ul>

<h2 id="limits">Limitations</h2>
<ul>
<li>A single global (ε, MinPts) cannot handle clusters of very different densities.</li>
<li>Results depend on the distance metric and on attribute scaling.</li>
<li>High-dimensional data makes density estimates unreliable (the curse of dimensionality again).</li>
<li>Border-point assignment can be ambiguous when a point lies near two clusters.</li>
</ul>

<h2 id="optics">OPTICS</h2>
<p>Instead of one ε, OPTICS orders the points by density reachability and records two values per point: the <b>core distance</b> (distance to its MinPts-th nearest neighbour) and the <b>reachability distance</b> from the previously processed point. The resulting reachability plot shows valleys for clusters and peaks between them, so a hierarchy of densities can be read off without committing to ε in advance.</p>

<h2 id="denclue">DENCLUE</h2>
<p>Models the data as a sum of influence functions (typically Gaussians) centred on each point. The overall density is the sum; clusters are the local maxima (density attractors), and a point belongs to the cluster of the attractor reached by hill climbing. It handles noise naturally and scales well with a grid-based pre-aggregation, at the cost of choosing the influence bandwidth.</p>

<div class="table-wrap"><table>
<thead><tr><th></th><th>DBSCAN</th><th>OPTICS</th><th>DENCLUE</th></tr></thead>
<tbody>
<tr><td>Parameters</td><td>ε, MinPts</td><td>MinPts (+ optional ε)</td><td>Bandwidth σ, threshold ξ</td></tr>
<tr><td>Output</td><td>Flat clusters + noise</td><td>Ordering + reachability plot</td><td>Density attractors</td></tr>
<tr><td>Varying density</td><td>Poor</td><td>Good</td><td>Good</td></tr>
<tr><td>Noise handling</td><td>Explicit</td><td>Explicit</td><td>Implicit via threshold</td></tr>
</tbody></table></div>

<div class="industry"><span class="label">Industry: geospatial</span>Delivery-zone discovery uses DBSCAN on GPS drop points: dense residential pockets become zones, and motorway GPS noise is labelled as noise rather than being forced into a zone. When zones have very different densities — a dense city and a sparse suburb — OPTICS is preferred so that one ε does not have to serve both.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Forgetting that MinPts includes the point itself.</b> A point with two neighbours has |N<sub>ε</sub>| = 3.</li>
<li><b>Choosing ε by eye without a k-distance plot.</b></li>
<li><b>Reporting noise points as a "third cluster".</b></li>
<li><b>Using DBSCAN on unscaled attributes.</b> Density is meaningless if one attribute dominates the distance.</li>
</ul>`,
  lab: 'dbscan',
  examples: [
    {
      title: 'Deciding roles from neighbourhood counts',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>With ε = 1.0 and MinPts = 3, a set of points has these ε-neighbourhood sizes (including each point itself): P1 5, P2 4, P3 2, P4 1, P5 3, P6 2, P7 4. P3 lies within ε of P1; P6 lies within ε of P5; P4 lies within ε of P3. Classify each point.</p>',
      solution: '<ol class="steps"><li><b>Core points</b> have |N<sub>ε</sub>| ≥ 3: P1 (5), P2 (4), P5 (3), P7 (4).</li><li><b>Border candidates</b> have |N<sub>ε</sub>| &lt; 3 but are within ε of a core point: P3 (2) is within ε of P1 → border. P6 (2) is within ε of P5 → border.</li><li><b>Noise:</b> P4 (1) is within ε of P3, but P3 is not core, so P4 is not within ε of any core point → noise.</li><li><b>Clusters:</b> P1, P2 and P3 form one density-connected cluster; P5, P6 and P7 form another.</li><li><b>Verification.</b> P4 illustrates the subtlety: being near a border point does not make a point a border point. Only proximity to a <em>core</em> point does.</li></ol><div class="ans"><b>Answer.</b> Core: P1, P2, P5, P7. Border: P3, P6. Noise: P4. Two clusters.</div><p><b>Interpretation.</b> This is the exact distinction that separates DBSCAN from a nearest-neighbour heuristic, and it is a common exam trap.</p>'
    }
  ],
  mcq: [
    { q: 'In DBSCAN, a core point is one whose ε-neighbourhood contains:', options: ['At least one other point', 'At least MinPts points including itself', 'Only border points', 'No other points'], a: 1, exp: '|N_ε(p)| ≥ MinPts, with p itself counted.', level: 'basic' },
    { q: 'A border point is:', options: ['In the neighbourhood of a core point but not core itself', 'Any point with few neighbours', 'A point on the convex hull', 'Always noise'], a: 0, exp: 'Border points are density-reachable from a core point but do not themselves meet MinPts.', level: 'basic' },
    { q: 'The main weakness of DBSCAN is:', options: ['It requires k', 'A single global ε struggles with clusters of different densities', 'It cannot handle noise', 'It is O(n³)'], a: 1, exp: 'OPTICS and DENCLUE address this by varying the density threshold.', level: 'intermediate' },
    { q: 'OPTICS is preferred to DBSCAN when:', options: ['The data is 2-D and uniform', 'Cluster densities vary and ε is hard to choose', 'k is known', 'The data is categorical'], a: 1, exp: 'Its reachability plot reveals clusters at multiple density levels without fixing ε.', level: 'intermediate' }
  ],
  short: [
    { q: 'Define core, border and noise points in DBSCAN.', a: '<p>A <b>core</b> point has at least MinPts points (including itself) within radius ε. A <b>border</b> point has fewer than MinPts in its ε-neighbourhood but lies within ε of a core point, so it is density-reachable but not itself a density centre. A <b>noise</b> point is neither core nor within ε of any core point. Clusters are maximal sets of density-connected core and border points.</p>' },
    { q: 'How would you choose ε and MinPts in practice?', a: '<p>Sort each point\'s distance to its k-th nearest neighbour (k set to about 2·d or d+1, where d is the dimensionality), plot the sorted values, and choose ε at the "knee" where the curve rises sharply — that is the density boundary between clusters and noise. Then validate by inspecting the resulting cluster count, noise fraction and stability as ε is varied slightly; a solution that changes drastically for a 10% change in ε is not reliable.</p>' }
  ],
  long: [
    { q: 'Explain density-based clustering: the DBSCAN algorithm and its definitions, a worked classification of points, parameter selection, limitations, and how OPTICS and DENCLUE address them.', a: '<p><b>Principle.</b> Clusters are dense regions separated by sparse regions; sparse points are noise rather than forced members. This allows arbitrary shapes and explicit noise handling.</p><p><b>DBSCAN definitions.</b> N<sub>ε</sub>(p) is the set of points within ε. A point is core if |N<sub>ε</sub>(p)| ≥ MinPts, border if it is within ε of a core point but not core, and noise otherwise. Clusters are maximal density-connected sets.</p><p><b>Algorithm.</b> For each unvisited point, compute its neighbourhood; if it is not core, mark it noise provisionally; otherwise start a cluster and expand by adding the neighbourhoods of every core point reached.</p><p><b>Worked example.</b> With ε = 1.2 and MinPts = 3, points around (1,1) and (6.5,7) each have neighbourhoods of size 3–4 and form two clusters of six and five points, while the isolated points at (4.5,1.2) and (9.2,9.1) have neighbourhood size 1 and are labelled noise. A point near a border point but not near any core point is also noise — the distinction that separates DBSCAN from a nearest-neighbour heuristic.</p><p><b>Parameters.</b> MinPts ≥ d+1 (often 2d); ε from the knee of the k-distance plot; too small gives all noise, too large merges everything.</p><p><b>Limitations.</b> One global density threshold, metric and scaling sensitivity, unreliable in high dimensions, and ambiguous border assignment.</p><p><b>Extensions.</b> OPTICS orders points by density reachability and plots core and reachability distances, revealing clusters at several density levels without fixing ε. DENCLUE models density as a sum of influence functions and finds clusters as density attractors, handling noise through a density threshold.</p>' }
  ]
},

{
  id: 'u4-grid', unit: 4, num: '4.6',
  title: 'Grid-Based Methods',
  subtopics: ['STING and statistical grids', 'CLIQUE and subspace clustering', 'WaveCluster and wavelet grids', 'Strengths and resolution effects'],
  summary: 'Quantise the data space into cells, then cluster the cells. The cost depends on the grid resolution, not on the number of objects.',
  body: `
<h2 id="idea">The idea</h2>
<p>Partition the data space into a finite number of cells — a grid — and treat each cell as a unit. Statistics are computed per cell, and clustering operates on cells rather than points. Because the number of cells depends on the resolution, not on the number of objects, grid methods are fast on very large data.</p>
<div class="note"><span class="label">Trade-off</span>Resolution is the whole design: too coarse and distinct clusters merge; too fine and every point becomes its own cell, which defeats the purpose.</div>

<h2 id="sting">STING</h2>
<p>A statistical information grid with a hierarchical structure: the space is divided into rectangular cells, each cell into four children, down to a chosen level. Each cell stores statistics — count, mean, standard deviation, min, max, distribution type — computed in one pass over the data.</p>
<p><b>Query processing</b> descends the hierarchy, discarding cells whose statistics cannot satisfy the query and refining the rest. <b>Clustering</b> groups cells whose attribute statistics are similar, using a density threshold.</p>
<ul>
<li><b>Strength:</b> O(number of cells) query time, independent of the number of objects; statistics support both clustering and approximate query answering.</li>
<li><b>Weakness:</b> the grid is axis-aligned, so diagonal or curved boundaries are approximated coarsely; the quality depends on the lowest level chosen; and it is sensitive to the distribution type assumed.</li>
</ul>

<h2 id="clique">CLIQUE</h2>
<p>CLIQUE combines grid partitioning with <b>subspace clustering</b>: in high-dimensional data, a cluster may exist in a subset of dimensions and be invisible in the full space. The method:</p>
<ol>
<li>Partition each dimension into ξ equal-width intervals, producing a grid in each subspace.</li>
<li>Identify <b>dense cells</b> — cells whose count exceeds a threshold τ.</li>
<li>Use an Apriori-like level-wise search: a k-dimensional dense cell requires all its (k−1)-dimensional projections to be dense. This is the same antimonotonicity used in association mining, applied to grid cells.</li>
<li>Merge connected dense cells in the same subspace into clusters, then express them as DNF rules describing the region.</li>
</ol>
<p><b>Strength:</b> finds clusters in subspaces automatically and scales linearly in the number of objects; the output is interpretable as a rule such as <code>age ∈ [30,40] AND income ∈ [50k,80k]</code>.</p>
<p><b>Weakness:</b> the number of subspaces is 2<sup>d</sup>, so the search grows exponentially with dimensionality; the grid boundaries cut clusters that straddle them; and the density threshold τ is hard to set.</p>

<h2 id="wave">WaveCluster</h2>
<p>Applies a wavelet transform to the gridded data: each cell holds the count of objects, the transform decomposes the signal at multiple resolutions, and clusters are found as dense regions in the transformed space. Because the transform removes fine detail, noise is suppressed and clusters of arbitrary shape emerge at a suitable scale.</p>
<ul>
<li><b>Strength:</b> multiresolution, noise-robust, finds arbitrary shapes, and handles large data in O(n) plus the grid cost.</li>
<li><b>Weakness:</b> only suited to low-dimensional spatial data (the wavelet transform needs a spatial interpretation), and results depend on the wavelet and scale chosen.</li>
</ul>

<div class="table-wrap"><table>
<thead><tr><th></th><th>STING</th><th>CLIQUE</th><th>WaveCluster</th></tr></thead>
<tbody>
<tr><td>Core idea</td><td>Hierarchical statistical cells</td><td>Dense cells in subspaces</td><td>Wavelet transform of a grid</td></tr>
<tr><td>Handles high dimension</td><td>Poorly</td><td>Yes (subspaces)</td><td>No (spatial, low-d)</td></tr>
<tr><td>Arbitrary shapes</td><td>Coarse approximation</td><td>Yes, within grid resolution</td><td>Yes</td></tr>
<tr><td>Complexity</td><td>O(cells)</td><td>O(n) plus exponential subspace search</td><td>O(n) plus transform cost</td></tr>
<tr><td>Output</td><td>Cell groups + statistics</td><td>DNF rules per subspace</td><td>Dense regions at scales</td></tr>
</tbody></table></div>

<h2 id="worked">Worked: dense-cell search</h2>
<p>Two dimensions, each split into 4 intervals → 16 cells. Counts (τ = 5 dense):</p>
<div class="table-wrap"><table>
<thead><tr><th>Cell</th><th class="num">Count</th><th>Dense?</th></tr></thead>
<tbody>
<tr><td>(x1, y1)</td><td class="num">9</td><td>Yes</td></tr>
<tr><td>(x1, y2)</td><td class="num">6</td><td>Yes</td></tr>
<tr><td>(x2, y1)</td><td class="num">7</td><td>Yes</td></tr>
<tr><td>(x2, y2)</td><td class="num">4</td><td>No</td></tr>
<tr><td>(x3, y3)</td><td class="num">8</td><td>Yes</td></tr>
<tr><td>others</td><td class="num">≤ 3</td><td>No</td></tr>
</tbody></table></div>
<p>Level-1 dense cells: (x1,y1), (x1,y2), (x2,y1), (x3,y3). Level-2 (2-D) candidates are pairs of 1-D dense cells; (x1,y1) and (x2,y1) are adjacent in x with the same y, so they merge into one cluster spanning x1–x2 at y1. (x1,y2) merges with them because it is adjacent to (x1,y1). (x3,y3) is isolated and forms its own cluster.</p>
<div class="ans"><b>Result.</b> One cluster covering cells {(x1,y1), (x2,y1), (x1,y2)} and one single-cell cluster at (x3,y3). The non-dense cell (x2,y2) with count 4 is not part of any cluster, even though it is surrounded by dense cells — a cell-level method does not interpolate.</div>

<div class="industry"><span class="label">Industry: retail site selection</span>Store planners grid a city into 500 m cells, compute population, footfall and competitor density per cell, and cluster dense cells into candidate trade areas. STING-style statistics make it possible to answer "how many cells have population above X and no competitor within 2 km" without touching individual addresses.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Assuming grid methods find exact boundaries.</b> They quantise; boundaries are approximate by construction.</li>
<li><b>Forgetting CLIQUE\'s exponential subspace search.</b> It is linear in objects but exponential in dimensions.</li>
<li><b>Applying WaveCluster to non-spatial data.</b> The wavelet transform assumes spatial locality.</li>
<li><b>Choosing the resolution carelessly.</b> It determines both cost and the clusters found.</li>
</ul>`,
  examples: [
    {
      title: 'Choosing a grid resolution',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>A 2-D data set has 10 lakh points in a 100 × 100 unit square. Compare the number of cells and the average occupancy for grids of 10 × 10, 100 × 100 and 1,000 × 1,000. Which resolution would you choose for density-based clustering with a threshold of 5 points per cell?</p>',
      solution: '<ol class="steps"><li><b>10 × 10:</b> 100 cells, average 10,00,000/100 = 10,000 points per cell. Far too coarse: distinct clusters merge, and almost every cell is dense.</li><li><b>100 × 100:</b> 10,000 cells, average 100 points per cell. Reasonable: a threshold of 5 is well below the average, so density variation is detectable.</li><li><b>1,000 × 1,000:</b> 10,00,000 cells, average 1 point per cell. Almost every cell has 0 or 1 point, so nothing reaches a threshold of 5 — the grid has dissolved the data.</li><li><b>Choice.</b> 100 × 100, with a cell size of 1 × 1 unit, gives a sensible ratio of threshold to occupancy (5 vs 100).</li><li><b>Verification.</b> 10<sup>6</sup>/10<sup>4</sup> = 100 ✓; 10<sup>6</sup>/10<sup>6</sup> = 1 ✓.</li></ol><div class="ans"><b>Answer.</b> A 100 × 100 grid, giving 10,000 cells at 100 points average occupancy, is appropriate for a threshold of 5.</div><p><b>Interpretation.</b> The rule of thumb is to choose the resolution so that the density threshold sits between roughly 1% and 20% of the average cell occupancy; outside that band the method either finds nothing or finds everything.</p>'
    }
  ],
  mcq: [
    { q: 'Grid-based methods are fast on large data because:', options: ['They ignore most points', 'Their cost depends on the number of cells, not the number of objects', 'They use no distance measure', 'They always run in O(1)'], a: 1, exp: 'Statistics are aggregated per cell, so the grid size bounds the work.', level: 'basic' },
    { q: 'CLIQUE uses an Apriori-like search to:', options: ['Find frequent itemsets of transactions', 'Find dense cells in subspaces by level-wise pruning', 'Build a dendrogram', 'Compute wavelets'], a: 1, exp: 'A k-dimensional dense cell requires all its (k−1)-dimensional projections to be dense.', level: 'intermediate' },
    { q: 'WaveCluster is suitable for:', options: ['High-dimensional text data', 'Low-dimensional spatial data', 'Categorical data only', 'Streaming graphs'], a: 1, exp: 'The wavelet transform relies on spatial locality.', level: 'intermediate' },
    { q: 'A grid that is too fine will:', options: ['Merge distinct clusters', 'Leave cells with too few points to meet the density threshold', 'Improve accuracy indefinitely', 'Reduce the number of cells'], a: 1, exp: 'At high resolution the data dissolves into sparse cells and nothing is dense.', level: 'basic' }
  ],
  short: [
    { q: 'Explain how CLIQUE finds clusters in subspaces.', a: '<p>It partitions each dimension into ξ intervals, forming a grid, and calls a cell dense if its count exceeds τ. It then searches level-wise: a k-dimensional cell can only be dense if all its (k−1)-dimensional projections are dense, so the search prunes with the same antimonotonicity as Apriori. Connected dense cells in a subspace are merged into a cluster and described as a DNF rule over intervals, which makes the result interpretable.</p>' },
    { q: 'State two advantages and two limitations of grid-based clustering.', a: '<p><b>Advantages:</b> cost depends on the grid resolution rather than on the number of objects, so the method scales to very large data; and the output is naturally interpretable as cell statistics or interval rules. <b>Limitations:</b> clusters are quantised to cell boundaries, so exact shapes are approximated; and quality is highly sensitive to the chosen resolution, with coarse grids merging clusters and fine grids dissolving them.</p>' }
  ],
  long: [
    { q: 'Describe grid-based clustering methods — STING, CLIQUE and WaveCluster — explaining the principle of each, their complexity, and their strengths and limitations.', a: '<p><b>Principle.</b> Quantise the data space into cells, compute statistics per cell, and cluster cells instead of points. Cost scales with the grid, not with n.</p><p><b>STING.</b> A hierarchical grid of rectangular cells, each storing count, mean, standard deviation, min, max and distribution type, computed in one pass. Queries descend the hierarchy, pruning cells that cannot qualify; clustering groups cells with similar statistics. Complexity is O(cells). Limitation: axis-aligned cells approximate non-rectangular boundaries coarsely.</p><p><b>CLIQUE.</b> Combines a grid with subspace clustering: partition each dimension into ξ intervals, mark cells dense if count &gt; τ, and search subspaces level-wise using the rule that a k-dimensional dense cell requires all (k−1)-projections to be dense. Connected dense cells are merged and expressed as DNF interval rules. Strength: automatic subspace discovery, linear in n. Limitation: the number of subspaces is 2<sup>d</sup>, so the search is exponential in dimensionality.</p><p><b>WaveCluster.</b> Applies a wavelet transform to the gridded counts, giving a multiresolution view in which clusters appear as dense regions at an appropriate scale, with noise suppressed. Strength: arbitrary shapes, noise-robust, O(n). Limitation: requires spatial, low-dimensional data.</p><p><b>Common caution.</b> Resolution determines both cost and the clusters found: too coarse merges clusters, too fine dissolves the data into singleton cells.</p>' }
  ]
},

{
  id: 'u4-model', unit: 4, num: '4.7',
  title: 'Model-Based Clustering Methods',
  subtopics: ['Expectation-maximisation and Gaussian mixtures', 'Self-organising maps', 'COBWEB and conceptual clustering', 'Soft assignment and model selection'],
  summary: 'Assume the data was generated by a model, then fit the model. Clusters become components with probabilities, not regions of space.',
  body: `
<h2 id="idea">The idea</h2>
<p>Instead of defining a cluster geometrically, assume each cluster is a probability distribution and the data is a mixture of them. Fitting the mixture gives, for every point, the probability of belonging to each component — a <b>soft</b> assignment rather than a hard one.</p>

<h2 id="em">EM and Gaussian mixtures</h2>
<p>A Gaussian mixture with k components has parameters π<sub>j</sub> (weights), μ<sub>j</sub> (means) and Σ<sub>j</sub> (covariances). The likelihood of the data is Π<sub>i</sub> Σ<sub>j</sub> π<sub>j</sub> N(x<sub>i</sub> | μ<sub>j</sub>, Σ<sub>j</sub>), which cannot be maximised in closed form because the component labels are unknown. EM alternates:</p>
<div class="formula"><span class="label">E-step and M-step</span><span class="fx">γ_ij = π_j N(x_i | μ_j, Σ_j) / Σ_k π_k N(x_i | μ_k, Σ_k)<br>
M: π_j = (1/n)Σ_i γ_ij&nbsp;·&nbsp; μ_j = Σ_i γ_ij x_i / Σ_i γ_ij&nbsp;·&nbsp; Σ_j = Σ_i γ_ij (x_i−μ_j)(x_i−μ_j)ᵀ / Σ_i γ_ij</span></div>
<p>Each iteration increases the log-likelihood, so EM converges to a local maximum. Initialisation matters: k-means is a common starting point, which is why the two methods are often used together.</p>
<h3>EM versus k-means</h3>
<div class="table-wrap"><table>
<thead><tr><th></th><th>k-means</th><th>EM / Gaussian mixture</th></tr></thead>
<tbody>
<tr><td>Assignment</td><td>Hard</td><td>Soft (probability per component)</td></tr>
<tr><td>Cluster shape</td><td>Spherical, equal size implied</td><td>Elliptical, arbitrary orientation and size</td></tr>
<tr><td>Objective</td><td>Minimise SSE</td><td>Maximise likelihood</td></tr>
<tr><td>Model selection</td><td>Elbow, silhouette</td><td>BIC / AIC, or likelihood with a penalty</td></tr>
<tr><td>Overlap</td><td>Cannot represent</td><td>Naturally represented</td></tr>
</tbody></table></div>
<p><b>Choosing the number of components.</b> Add components until the <b>BIC</b> (Bayesian information criterion) stops improving: BIC = −2 ln L + p ln n, where p is the number of free parameters. BIC penalises complexity more strongly than AIC and is the standard choice for mixtures.</p>
<p><b>Failure mode.</b> A component can collapse onto a single point, driving its variance to zero and the likelihood to infinity. Remedies: a variance floor, regularised covariance, or a minimum cluster size.</p>

<h2 id="som">Self-organising maps</h2>
<p>A Kohonen network: a grid of nodes, each with a weight vector in the data space. For each input, find the best-matching unit (BMU) and move it and its grid neighbours toward the input by a decaying learning rate. Over many iterations the grid unfolds to approximate the data's topology.</p>
<ul>
<li><b>Output:</b> a topology-preserving map — similar inputs land in nearby cells, which is a visual clustering tool.</li>
<li><b>Parameters:</b> grid size, learning rate, neighbourhood radius and their decay schedules.</li>
<li><b>Use:</b> visualisation, dimensionality reduction, and as a preprocessing step before k-means on the codebook vectors.</li>
</ul>

<h2 id="cobweb">COBWEB and conceptual clustering</h2>
<p>COBWEB builds a classification tree incrementally. Each node stores a probabilistic concept: the probability of each attribute value given the node. A new object is incorporated by one of four operations — add a new node, merge two nodes, split a node, or place the object in the best existing node — chosen by maximising <b>category utility</b>:</p>
<div class="formula"><span class="fx">CU = Σ_k P(C_k) [ Σ_i Σ_j P(A_i = v_ij | C_k)² − Σ_i Σ_j P(A_i = v_ij)² ]</span></div>
<p>Category utility rewards concepts that increase the predictability of attribute values, so the resulting clusters are defined by shared attribute values rather than by distance — hence "conceptual" clustering. It handles categorical data natively, which k-means cannot.</p>
<p><b>Limitation:</b> the tree depends on input order, and the four operations make it expensive on large data.</p>

<h2 id="soft">Hard, soft and fuzzy assignment</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Assignment</th><th>Method</th></tr></thead>
<tbody>
<tr><td>Hard</td><td>Exactly one cluster</td><td>k-means, DBSCAN</td></tr>
<tr><td>Soft (probabilistic)</td><td>Probability per cluster, summing to 1</td><td>EM / Gaussian mixture</td></tr>
<tr><td>Fuzzy</td><td>Membership degree per cluster, summing to 1, no probabilistic interpretation</td><td>Fuzzy c-means</td></tr>
</tbody></table></div>

<div class="industry"><span class="label">Industry: genomics</span>Cell populations in flow cytometry are genuinely overlapping, so a Gaussian mixture is used rather than k-means: a cell can be 60% in one population and 40% in another, and the covariance captures the elongated shape of each population. The number of components is chosen by BIC, not by eye.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Assuming the components are the true clusters.</b> They are the best fit of an assumed model; if the model is wrong, so are the clusters.</li>
<li><b>Ignoring singularity.</b> A component can collapse onto one point without regularisation.</li>
<li><b>Comparing mixtures with different k by likelihood alone.</b> More components always fit better; use BIC or AIC.</li>
<li><b>Treating SOM cells as clusters.</b> They are a topological map; clusters require a further step.</li>
</ul>`,
  examples: [
    {
      title: 'One E-step of a two-component 1-D mixture',
      type: 'numerical', difficulty: 'advanced',
      problem: '<p>Two 1-D Gaussian components: π₁ = 0.5, μ₁ = 0, σ₁ = 1; π₂ = 0.5, μ₂ = 4, σ₂ = 1. Compute the responsibilities for the point x = 2.</p>',
      solution: '<ol class="steps"><li><b>Densities.</b> N(2|0,1) = (1/√(2π)) exp(−(2−0)²/2) = 0.3989 × exp(−2) = 0.3989 × 0.1353 = 0.05399.</li><li><b>N(2|4,1)</b> = 0.3989 × exp(−(2−4)²/2) = 0.3989 × exp(−2) = 0.05399.</li><li><b>Weighted.</b> π₁N₁ = 0.5 × 0.05399 = 0.02700; π₂N₂ = 0.5 × 0.05399 = 0.02700.</li><li><b>Responsibilities.</b> γ₁ = 0.02700/(0.02700 + 0.02700) = 0.5; γ₂ = 0.5.</li><li><b>Interpretation.</b> x = 2 is exactly equidistant from both means, so the soft assignment is 50/50 — which k-means could not express, since it would assign the point arbitrarily to one cluster.</li><li><b>Now take x = 3.</b> N(3|0,1) = 0.3989 exp(−4.5) = 0.004432; N(3|4,1) = 0.3989 exp(−0.5) = 0.24197. γ₂ = 0.24197/(0.004432+0.24197) = 0.982 — nearly certain.</li><li><b>Verification.</b> 0.3989 × 0.011109 = 0.004432 ✓; 0.3989 × 0.60653 = 0.24197 ✓.</li></ol><div class="ans"><b>Answer.</b> At x = 2 the responsibilities are (0.5, 0.5); at x = 3 they are (0.018, 0.982).</div><p><b>Interpretation.</b> The responsibilities are the E-step output that the M-step uses to re-estimate weights, means and variances — soft assignment feeding a weighted parameter update.</p>'
    }
  ],
  mcq: [
    { q: 'EM alternates between:', options: ['Assignment and centroid update using squared error', 'Computing responsibilities (E) and re-estimating parameters (M)', 'Merging and splitting clusters', 'Grid refinement and pruning'], a: 1, exp: 'The E-step computes γ, the M-step re-estimates π, μ and Σ to maximise likelihood.', level: 'basic' },
    { q: 'The advantage of a Gaussian mixture over k-means is that it:', options: ['Is faster', 'Represents elliptical clusters of different sizes and soft membership', 'Needs no initialisation', 'Requires no parameters'], a: 1, exp: 'Full covariance matrices and probabilistic assignment capture shape and overlap.', level: 'intermediate' },
    { q: 'The number of mixture components is usually chosen by:', options: ['The elbow of SSE', 'BIC or AIC', 'The silhouette', 'The number of attributes'], a: 1, exp: 'Likelihood-based criteria penalise the extra parameters that more components introduce.', level: 'intermediate' },
    { q: 'COBWEB is suited to categorical data because it:', options: ['Uses Euclidean distance', 'Uses category utility based on attribute-value predictability', 'Builds a dendrogram', 'Uses a grid'], a: 1, exp: 'Conceptual clustering rewards clusters that make attribute values predictable, without needing a distance.', level: 'advanced' }
  ],
  short: [
    { q: 'Write the E-step and M-step of the EM algorithm for a Gaussian mixture.', a: '<p><b>E-step:</b> γ<sub>ij</sub> = π<sub>j</sub>N(x<sub>i</sub>|μ<sub>j</sub>,Σ<sub>j</sub>) / Σ<sub>k</sub>π<sub>k</sub>N(x<sub>i</sub>|μ<sub>k</sub>,Σ<sub>k</sub>) — the probability that point i belongs to component j. <b>M-step:</b> π<sub>j</sub> = (1/n)Σ<sub>i</sub>γ<sub>ij</sub>; μ<sub>j</sub> = Σ<sub>i</sub>γ<sub>ij</sub>x<sub>i</sub>/Σ<sub>i</sub>γ<sub>ij</sub>; Σ<sub>j</sub> = Σ<sub>i</sub>γ<sub>ij</sub>(x<sub>i</sub>−μ<sub>j</sub>)(x<sub>i</sub>−μ<sub>j</sub>)<sup>T</sup>/Σ<sub>i</sub>γ<sub>ij</sub>. Iterate until the log-likelihood change is negligible.</p>' },
    { q: 'What is category utility and why does it suit conceptual clustering?', a: '<p>Category utility is Σ<sub>k</sub>P(C<sub>k</sub>)[Σ<sub>i</sub>Σ<sub>j</sub>P(A<sub>i</sub>=v<sub>ij</sub>|C<sub>k</sub>)² − Σ<sub>i</sub>Σ<sub>j</sub>P(A<sub>i</sub>=v<sub>ij</sub>)²]. It measures how much a partition increases the predictability of attribute values relative to the base rates. Because it works with probabilities of categorical values rather than distances, it can cluster nominal data directly and produces concepts defined by shared attribute values — which is what "conceptual" clustering means.</p>' }
  ],
  long: [
    { q: 'Explain model-based clustering: the EM algorithm for Gaussian mixtures with formulas, a comparison with k-means, the problem of choosing the number of components, and the conceptual alternatives SOM and COBWEB.', a: '<p><b>Principle.</b> Assume the data is a mixture of distributions and fit the mixture; clusters become components, and membership becomes a probability.</p><p><b>EM.</b> The E-step computes responsibilities γ<sub>ij</sub> = π<sub>j</sub>N(x<sub>i</sub>|μ<sub>j</sub>,Σ<sub>j</sub>)/Σ<sub>k</sub>π<sub>k</sub>N(x<sub>i</sub>|μ<sub>k</sub>,Σ<sub>k</sub>); the M-step re-estimates weights, means and covariances from the responsibilities. Each iteration increases the log-likelihood, so it converges to a local maximum; initialisation is often taken from k-means.</p><p><b>Example.</b> With two unit-variance components at means 0 and 4, a point at x = 2 has responsibilities (0.5, 0.5) because it is equidistant, while a point at x = 3 has responsibilities (0.018, 0.982) — a soft assignment k-means cannot represent.</p><p><b>Comparison with k-means.</b> k-means does hard assignment with an implicit spherical, equal-size assumption and minimises SSE; EM does soft assignment with full covariance and maximises likelihood, so it represents elongated and overlapping clusters. k-means is a limiting case of EM with equal spherical covariances.</p><p><b>Choosing k.</b> More components always increase the likelihood, so use BIC or AIC; BIC = −2lnL + p·ln n penalises parameters more heavily. Watch for component collapse, handled by variance floors or regularised covariance.</p><p><b>Alternatives.</b> Self-organising maps give a topology-preserving grid of prototypes useful for visualisation; COBWEB performs conceptual clustering of categorical data by maximising category utility over four incremental operations.</p>' }
  ]
},

{
  id: 'u4-highdim', unit: 4, num: '4.8',
  title: 'Clustering High-Dimensional Data',
  subtopics: ['The curse of dimensionality in clustering', 'Subspace clustering: CLIQUE, PROCLUS', 'Biclustering', 'Dimensionality reduction before clustering'],
  summary: 'With thousands of attributes, clusters live in small subsets of dimensions. Full-space distance is the wrong tool.',
  body: `
<h2 id="problem">The problem</h2>
<p>Text documents have 10,000 terms; gene expression has 20,000 genes; retail baskets have 50,000 SKUs. In such spaces:</p>
<ul>
<li><b>Distances concentrate:</b> nearest and farthest neighbours become comparable, so density and distance lose meaning.</li>
<li><b>Clusters are hidden:</b> a genuine group may differ in 5 of 1,000 dimensions; in the full space that difference is invisible.</li>
<li><b>Irrelevant dimensions add noise</b> to every distance computation.</li>
</ul>
<div class="note"><span class="label">The key insight</span>A cluster in high-dimensional data is usually a cluster in a <b>subspace</b>. Two customers may be alike in spend pattern and frequency but differ in every other attribute; a subspace method finds that, whereas a full-space method does not.</div>

<h2 id="subspace">Subspace clustering</h2>
<h3>CLIQUE</h3>
<p>Grid-based and bottom-up (topic 4.6): dense cells are found in 1-D, then 2-D, and so on, using the rule that a dense k-D cell requires dense (k−1)-D projections. Output: DNF rules describing clusters in specific subspaces.</p>
<h3>PROCLUS</h3>
<p>A top-down approach in three phases:</p>
<ol>
<li><b>Initialisation:</b> choose a sample and greedily select k medoids that are well separated in the full space.</li>
<li><b>Iteration:</b> for each medoid, determine a <b>dimension set</b> — the dimensions in which its cluster is well separated — by comparing the average distance to its own cluster against the average distance to the rest, then reassign points using distance only in that dimension set, and update medoids.</li>
<li><b>Refinement:</b> remove outliers and shrink the dimension sets to the dimensions that actually contribute.</li>
</ol>
<p><b>Output:</b> k clusters, each with a set of dimensions and a representative object. <b>Strength:</b> scales better than CLIQUE because it searches k dimension sets rather than all 2<sup>d</sup> subspaces. <b>Weakness:</b> it assumes clusters are found with the same medoids in the projected space, and the number of clusters k must be given.</p>

<h2 id="bicluster">Biclustering</h2>
<p>Also called co-clustering or two-way clustering: cluster <b>rows and columns simultaneously</b>. In a gene-expression matrix (genes × samples), a bicluster is a subset of genes that behave similarly across a subset of samples — the biologically meaningful object, since a gene may participate in different processes in different conditions.</p>
<div class="table-wrap"><table>
<thead><tr><th>Type of bicluster</th><th>Pattern</th></tr></thead>
<tbody>
<tr><td>Constant values</td><td>Same value across the selected rows and columns</td></tr>
<tr><td>Constant rows</td><td>Each row constant across the selected columns</td></tr>
<tr><td>Constant columns</td><td>Each column constant across the selected rows</td></tr>
<tr><td>Coherent values (additive)</td><td>Rows differ by a constant offset</td></tr>
<tr><td>Coherent evolution (multiplicative)</td><td>Rows are scaled versions of each other</td></tr>
</tbody></table></div>
<p><b>Algorithms:</b> the Cheng–Church δ-bicluster algorithm scores a submatrix by the mean squared residue; SAMBA uses a bipartite graph; spectral biclustering uses singular vectors. The output is a set of overlapping biclusters, which is far richer than a partition — and far harder to validate.</p>

<h2 id="reduce">Dimensionality reduction before clustering</h2>
<p>The pragmatic alternative: reduce dimensions first, then use an ordinary algorithm.</p>
<ul>
<li><b>PCA</b> — project onto the leading components (topic 2.6), then k-means. Fast and simple; components are not interpretable.</li>
<li><b>Attribute selection by variance or mutual information</b> — keep the most informative dimensions, then cluster.</li>
<li><b>Random projection</b> — a Johnson–Lindenstrauss transform that approximately preserves distances with a much lower dimension.</li>
<li><b>Spectral clustering</b> — cluster on the eigenvectors of a similarity graph; effectively finds structure in a low-dimensional embedding and handles non-convex shapes.</li>
</ul>
<p><b>Caution:</b> reduction can destroy exactly the subspace structure you want to find. If a cluster exists in a subspace of 5 dimensions out of 1,000, the leading principal components may be dominated by other variation and the cluster will vanish.</p>

<div class="industry"><span class="label">Industry: e-commerce</span>Product co-purchase data is a 50,000-dimensional sparse matrix. Subspace clustering finds groups of products that co-occur within particular customer segments — "baby products and nappies in the 25–34 urban segment" — which is far more actionable for cross-sell than a single global product cluster.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Running k-means on 1,000 raw dimensions.</b> Distance concentration makes the result meaningless.</li>
<li><b>Assuming a cluster must involve all attributes.</b> In high dimensions it usually does not.</li>
<li><b>Treating biclusters as a partition.</b> They overlap by design.</li>
<li><b>Reducing dimensions without checking that the clusters survived.</b></li>
</ul>`,
  examples: [
    {
      title: 'Why a subspace cluster is invisible in the full space',
      type: 'numerical', difficulty: 'advanced',
      problem: '<p>Four points in 4-D: A(1,1,5,9), B(1.2,0.9,6,8.5), C(9,8,5.1,9.1), D(8.8,8.2,4.9,8.9). (a) Compute the Euclidean distance A–B and A–C. (b) Compute the same distances using only dimensions 3 and 4. (c) What does this show?</p>',
      solution: '<ol class="steps"><li><b>A–B full:</b> (0.2)² + (0.1)² + (1)² + (0.5)² = 0.04 + 0.01 + 1 + 0.25 = 1.30 → 1.140.</li><li><b>A–C full:</b> (8)² + (7)² + (0.1)² + (0.1)² = 64 + 49 + 0.01 + 0.01 = 113.02 → 10.631.</li><li><b>A–B on dims 3,4:</b> (1)² + (0.5)² = 1.25 → 1.118.</li><li><b>A–C on dims 3,4:</b> (0.1)² + (0.1)² = 0.02 → 0.141.</li><li><b>Conclusion.</b> In the full space A is closest to B (1.14 vs 10.63), so A and C are in different clusters. In the subspace {3,4}, A is much closer to C (0.141 vs 1.118) — A and C belong together there.</li><li><b>Verification.</b> 1.140² = 1.30 ✓; 0.141² = 0.02 ✓.</li></ol><div class="ans"><b>Answer.</b> Full space: A clusters with B. Subspace {3,4}: A clusters with C. Both statements are true, in different subspaces.</div><p><b>Interpretation.</b> This is the core motivation for subspace clustering: the full-space answer is not wrong, it is answering a different question. Which is useful depends on the decision the clustering supports.</p>'
    }
  ],
  mcq: [
    { q: 'In high-dimensional spaces, distances concentrate, which means:', options: ['Nearest and farthest neighbours become comparable', 'Clusters become easier to separate', 'Euclidean distance becomes exact', 'k-means converges faster'], a: 0, exp: 'The contrast between nearest and farthest shrinks, so distance-based notions of density break down.', level: 'basic' },
    { q: 'PROCLUS differs from CLIQUE in that it:', options: ['Searches all subspaces exhaustively', 'Searches k dimension sets for k clusters, top-down', 'Requires categorical data', 'Builds a dendrogram'], a: 1, exp: 'PROCLUS assigns a dimension set per medoid rather than enumerating 2^d subspaces.', level: 'intermediate' },
    { q: 'A bicluster is:', options: ['A cluster of rows only', 'A subset of rows and a subset of columns that form a coherent pattern', 'A cluster of columns only', 'A cluster in all dimensions'], a: 1, exp: 'Biclustering finds coherent submatrices and allows overlapping memberships.', level: 'basic' },
    { q: 'Reducing dimensions with PCA before clustering risks:', options: ['Increasing the number of attributes', 'Destroying subspace structure that the clustering was meant to find', 'Making the data categorical', 'Removing all noise'], a: 1, exp: 'Leading components may be dominated by other variation, erasing a small-subspace cluster.', level: 'advanced' }
  ],
  short: [
    { q: 'Why does clustering high-dimensional data need special methods?', a: '<p>Because distances concentrate — nearest and farthest neighbours become comparable — so density and proximity lose meaning, and because genuine clusters usually exist in a small subset of dimensions whose signal is swamped by hundreds of irrelevant attributes. Full-space methods either find nothing or find spurious groups. Subspace and biclustering methods search for coherent structure in subsets of dimensions, which is the appropriate definition of a cluster in such data.</p>' },
    { q: 'What is biclustering and why is it useful in bioinformatics?', a: '<p>Biclustering simultaneously groups rows and columns of a matrix, so each bicluster is a subset of genes and a subset of samples in which the genes behave coherently. It suits gene expression because a gene may participate in different pathways under different conditions, so a single global gene partition hides the biology; overlapping biclusters capture condition-specific co-expression. Algorithms score submatrices by coherence, for example the mean squared residue in the Cheng–Church δ-bicluster method.</p>' }
  ],
  long: [
    { q: 'Discuss clustering of high-dimensional data: the problems posed by dimensionality, subspace clustering (CLIQUE and PROCLUS), biclustering, and dimensionality reduction as an alternative, with their risks.', a: '<p><b>Problems.</b> Distance concentration makes nearest and farthest neighbours comparable, so density-based and centroid-based notions fail; relevant information is spread over a small subset of dimensions; and irrelevant dimensions add noise to every distance computation.</p><p><b>Subspace clustering.</b> CLIQUE partitions each dimension into intervals and searches dense cells level-wise, using the antimonotonicity of dense projections, and outputs DNF rules per subspace. PROCLUS works top-down: it selects k medoids, derives a dimension set per medoid by comparing distances within and outside the cluster in each dimension, reassigns points using only that set, and refines. PROCLUS scales better because it searches k dimension sets rather than 2<sup>d</sup> subspaces, but requires k and assumes the medoids remain valid in projection.</p><p><b>Biclustering.</b> Rows and columns are clustered together, producing coherent submatrices that may overlap. Types include constant, constant-row, constant-column, additive-coherent and multiplicative-coherent biclusters, scored for example by mean squared residue. It is the natural formulation for gene expression, where a gene can belong to several condition-specific modules.</p><p><b>Reduction alternative.</b> PCA, attribute selection, random projection or spectral embedding reduce dimensionality so that ordinary algorithms can be applied. The risk is that reduction removes exactly the subspace structure of interest, so the clusters found must be validated against the structure found by a subspace method.</p><p><b>Illustration.</b> Four points where A is nearest to B in four dimensions but nearest to C in dimensions 3 and 4 show that "which cluster does A belong to" has no dimension-free answer — the subspace must be part of the question.</p>' }
  ]
},

{
  id: 'u4-constraint', unit: 4, num: '4.9',
  title: 'Constraint-Based Cluster Analysis',
  subtopics: ['Must-link and cannot-link constraints', 'Constrained k-means and COP-k-means', 'Clustering with obstacle and density constraints', 'Semi-supervised clustering'],
  summary: 'Domain knowledge expressed as constraints: these two must be together, those two must not, and clusters must not cross a river.',
  body: `
<h2 id="why">Why constraints</h2>
<p>Unsupervised clustering ignores what the domain already knows: two records are the same household; a delivery zone cannot cross a river; a customer must not be in two segments. Constraints inject that knowledge, improving both accuracy and usability.</p>

<h2 id="types">Types of constraint</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Meaning</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Must-link</td><td>Two objects must be in the same cluster</td><td>Two accounts of the same household</td></tr>
<tr><td>Cannot-link</td><td>Two objects must not be in the same cluster</td><td>Two competing shops in one trade area</td></tr>
<tr><td>Size constraint</td><td>Cluster must have between a and b members</td><td>Each sales team handles 20–30 accounts</td></tr>
<tr><td>Capacity constraint</td><td>Sum of a measure within a cluster is bounded</td><td>Vehicle capacity in delivery routing</td></tr>
<tr><td>Obstacle constraint</td><td>Clusters may not cross a physical barrier</td><td>Rivers, motorways, property boundaries</td></tr>
<tr><td>Density constraint</td><td>Minimum density within a cluster</td><td>Spatial clustering with minimum coverage</td></tr>
<tr><td>Instance-level (partial labels)</td><td>Some objects have known labels</td><td>A seed set of confirmed fraud cases</td></tr>
</tbody></table></div>

<h2 id="algorithms">Algorithms</h2>
<h3>Constrained k-means</h3>
<p>Assignment is restricted: a point may only join a cluster that does not violate a cannot-link with any member, and must join the cluster containing any must-linked partner. Centroids are then updated as usual.</p>
<h3>COP-k-means</h3>
<p>COP = constrained k-means: it assigns points in random order, respecting must-link and cannot-link, and can fail if constraints become unsatisfiable — a point with must-link to two clusters that are cannot-linked to each other. Reporting failure is part of the method's honesty.</p>
<h3>Constraint-based hierarchical (COD)</h3>
<p>Obstacle-based clustering for spatial data: the distance between two points is the length of the shortest path that does not cross an obstacle (a visibility graph), rather than the straight line. The clustering then respects barriers naturally.</p>
<h3>Semi-supervised clustering</h3>
<p>Two ways to use partial labels: <b>constraint-based</b> (the constraints shape the search) and <b>distance-based</b> (the metric is learned so that must-linked pairs become close and cannot-linked pairs far — metric learning). The two are often combined.</p>

<h2 id="worked">Worked: checking constraint satisfaction</h2>
<p>Six points with k = 2. Constraints: must-link(A,B), must-link(C,D), cannot-link(A,C), cannot-link(E,F). A candidate partition {A,B,E} and {C,D,F}:</p>
<ul>
<li>must-link(A,B): both in cluster 1 ✓</li>
<li>must-link(C,D): both in cluster 2 ✓</li>
<li>cannot-link(A,C): A in 1, C in 2 ✓</li>
<li>cannot-link(E,F): E in 1, F in 2 ✓</li>
</ul>
<p>Now consider moving E to cluster 2, giving {A,B} and {C,D,E,F}: cannot-link(E,F) is violated ✗. So E must stay in cluster 1, or F must move. This is exactly the propagation that a constraint-based algorithm performs automatically.</p>
<div class="note"><span class="label">Consistency</span>Must-link constraints are transitive: must-link(A,B) and must-link(B,C) force A, B and C into one cluster. Before running the algorithm, compute the transitive closure of must-links and check it against cannot-links — an unsatisfiable set should be reported, not silently approximated.</div>

<h2 id="eval">Evaluation with constraints</h2>
<p>Constraint satisfaction rate = satisfied constraints / total constraints. It must be reported alongside any internal measure: a clustering that scores well on silhouette but violates 30% of domain constraints is not usable.</p>

<div class="industry"><span class="label">Industry: logistics</span>Delivery-zone clustering uses obstacle-constrained distance: two addresses on opposite banks of a river are far apart in travel time even if close in a straight line. Ignoring the obstacle produces zones that look compact on a map and are operationally impossible.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Ignoring transitivity of must-links.</b> Constraints propagate.</li>
<li><b>Not checking satisfiability.</b> Conflicting constraints make some partitions infeasible; report it.</li>
<li><b>Using too many constraints.</b> Over-constraining turns clustering into supervised classification with a very small label set — and may simply encode the analyst's existing belief.</li>
<li><b>Reporting only an internal metric.</b> Always report constraint satisfaction too.</li>
</ul>`,
  examples: [
    {
      title: 'Detecting an unsatisfiable constraint set',
      type: 'conceptual', difficulty: 'intermediate',
      problem: '<p>Constraints: must-link(A,B), must-link(B,C), cannot-link(A,C). Is a valid clustering with two clusters possible?</p>',
      solution: '<ol class="steps"><li><b>Transitive closure of must-links.</b> must-link(A,B) and must-link(B,C) imply A, B and C must all be in the same cluster.</li><li><b>Check against cannot-links.</b> cannot-link(A,C) requires A and C in different clusters.</li><li><b>Contradiction.</b> A and C must be together and must not be together — the constraint set is unsatisfiable.</li><li><b>Resolution.</b> Report the conflict to the domain expert and ask which constraint is wrong. Do not silently drop one, and do not run an algorithm that violates constraints without saying so.</li><li><b>Detection in general.</b> Build a graph with must-link edges, compute connected components, then check that no cannot-link edge lies inside a component.</li></ol><div class="ans"><b>Answer.</b> No valid clustering exists. The must-link closure {A,B,C} contradicts cannot-link(A,C).</div><p><b>Interpretation.</b> Unsatisfiable constraints are common when several experts supply them independently; a pre-check costs seconds and prevents a silently wrong result.</p>'
    }
  ],
  mcq: [
    { q: 'A cannot-link constraint says that two objects:', options: ['Must be in the same cluster', 'Must not be in the same cluster', 'Must be noise', 'Must be centroids'], a: 1, exp: 'It forbids co-membership; must-link requires it.', level: 'basic' },
    { q: 'Must-link constraints are:', options: ['Transitive', 'Symmetric only', 'Never satisfiable', 'Only for numeric data'], a: 0, exp: 'If A must be with B and B with C, then A must be with C.', level: 'intermediate' },
    { q: 'Obstacle-constrained clustering changes:', options: ['The number of clusters', 'The distance function, using shortest paths around obstacles', 'The attribute types', 'The number of objects'], a: 1, exp: 'Obstacle distance replaces straight-line distance so clusters cannot cross barriers.', level: 'intermediate' },
    { q: 'Distance-based semi-supervised clustering works by:', options: ['Ignoring the constraints', 'Learning a metric that respects must-link and cannot-link pairs', 'Adding more clusters', 'Removing outliers'], a: 1, exp: 'Metric learning pulls must-linked pairs together and pushes cannot-linked pairs apart.', level: 'advanced' }
  ],
  short: [
    { q: 'Distinguish constraint-based from distance-based semi-supervised clustering.', a: '<p><b>Constraint-based</b> methods treat must-link and cannot-link as restrictions on the search: the algorithm may only produce partitions that satisfy them. <b>Distance-based</b> methods learn a metric from the constraints — pulling must-linked pairs closer and pushing cannot-linked pairs apart — and then run an ordinary clustering algorithm in the learned space. The first guarantees satisfaction but may be infeasible; the second is more flexible but satisfies constraints only approximately.</p>' },
    { q: 'Why should unsatisfiable constraints be detected before clustering?', a: '<p>Because a set such as must-link(A,B), must-link(B,C), cannot-link(A,C) has no valid solution, and an algorithm will either fail unpredictably or silently violate a constraint while reporting a normal-looking result. Detecting it is cheap: build the must-link graph, take connected components, and check that no cannot-link lies inside a component. The conflict then goes back to the domain expert, who can say which constraint is wrong.</p>' }
  ],
  long: [
    { q: 'Explain constraint-based cluster analysis: the types of constraints, how they are incorporated into algorithms, a worked consistency check, semi-supervised approaches, and the evaluation of a constrained clustering.', a: '<p><b>Motivation.</b> Unsupervised clustering cannot use domain knowledge. Constraints express that knowledge — same household, competing shops, capacity limits, physical barriers — and make the result both more accurate and more usable.</p><p><b>Types.</b> Must-link and cannot-link (instance level); size and capacity constraints (cluster level); obstacle constraints for spatial data; density constraints; and partial labels, which turn the problem semi-supervised.</p><p><b>Algorithms.</b> Constrained k-means restricts assignment so that cannot-links are never violated and must-linked partners are kept together; COP-k-means does the same in random order and reports failure when constraints become unsatisfiable; obstacle-based clustering (COD) replaces straight-line distance with shortest paths around barriers; metric-learning approaches adjust the distance function instead of the search.</p><p><b>Consistency.</b> Must-links are transitive. With must-link(A,B), must-link(B,C) and cannot-link(A,C), the closure {A,B,C} contradicts the cannot-link, so no valid clustering exists and the conflict must be reported. Algorithmically, compute connected components of the must-link graph and check that no cannot-link edge lies inside a component.</p><p><b>Evaluation.</b> Report the constraint satisfaction rate alongside an internal measure such as silhouette, and check the result against domain interpretation. Over-constraining should be avoided: it converts clustering into weakly supervised classification and may simply encode existing beliefs.</p>' }
  ]
},

{
  id: 'u4-outlier', unit: 4, num: '4.10',
  title: 'Outlier Analysis',
  subtopics: ['What an outlier is', 'Statistical, distance-based and density-based detection', 'Deviation-based and high-dimensional outliers', 'Applications and pitfalls'],
  summary: 'Sometimes the interesting object is the one that fits nothing. Detect it deliberately instead of deleting it as noise.',
  body: `
<h2 id="def">Definition</h2>
<div class="def"><span class="label">Definition</span><p>An outlier is an object that deviates so much from other objects that it appears to have been generated by a different mechanism. Outliers are not necessarily errors: a fraudulent transaction, a new product's first sales spike and an instrument fault all look alike statistically.</p></div>
<p>Three related concepts: <b>noise</b> is random error with no meaning; an <b>outlier</b> is a genuine but atypical observation; an <b>anomaly</b> usually implies a temporal or contextual deviation (a sudden change). The distinction matters because the response differs — noise is removed, an outlier is investigated.</p>

<h2 id="statistical">Statistical approaches</h2>
<p>Assume a distribution and flag points with low probability. For a normal distribution, a point more than 3 standard deviations from the mean has probability about 0.0027.</p>
<div class="formula"><span class="fx">z = (x − x̄)/s&nbsp;&nbsp;·&nbsp;&nbsp; Grubbs G = max|x_i − x̄|/s</span></div>
<p>For n = 10, the 5% critical value of the Grubbs statistic is 2.29, so any point with G above that is flagged. The test assumes approximate normality and is unreliable when several outliers are present (masking: outliers inflate s and hide each other).</p>
<p><b>Limitation:</b> the distribution must be known or assumed. Real data is often multimodal or heavy-tailed, and then a single mean and standard deviation are the wrong summary.</p>

<h2 id="distance">Distance-based approaches</h2>
<p>An object is an outlier if fewer than p other objects lie within distance d. This is distribution-free and works with any distance metric.</p>
<p><b>Example.</b> With d = 2 and p = 3, a point with only one neighbour inside the radius is an outlier. The k-NN distance is a common score: sort the k-th nearest-neighbour distances and flag the tail.</p>
<p><b>Limitation:</b> one global d is inadequate when density varies — a point in a sparse region looks like an outlier even if it belongs to a sparse but legitimate cluster. That motivates density-based scores.</p>

<h2 id="density">Density-based: LOF</h2>
<p>The <b>local outlier factor</b> compares a point's local density with that of its neighbours:</p>
<div class="formula"><span class="fx">LOF(p) = (1/|N_k(p)|) Σ_{o ∈ N_k(p)} lrd(o) / lrd(p)</span></div>
<p>where lrd is the local reachability density. LOF ≈ 1 means the point is as dense as its neighbours; LOF ≫ 1 means it is in a sparser region than its neighbours — a local outlier. This detects outliers in data with clusters of different densities, which distance-based methods cannot.</p>

<h2 id="deviation">Deviation-based approaches</h2>
<p>Given a set of objects, find the subset whose removal most increases the dissimilarity of the remainder — sequential exception technique (SEQUENTIAL), or OLAP data-cube approaches that compare a cell's measure with the expected value from its dimension values. Useful for detecting exceptions in aggregated business data: a store whose sales are far below what its size, region and season predict.</p>

<h2 id="highdim">High-dimensional and contextual outliers</h2>
<ul>
<li><b>Subspace outliers:</b> a point may be normal in every one-dimensional projection but abnormal in a combination — the "small orange basketball" among large orange balls and small brown basketballs. Angle-based outlier detection (ABOD) addresses this.</li>
<li><b>Contextual outliers:</b> abnormal only in context — a temperature of 30 °C is normal in Chennai in May and abnormal in Shimla in January. Detection requires context attributes (time, place) and behavioural attributes.</li>
<li><b>Collective outliers:</b> a group of points that is anomalous together, such as a sequence of transactions from one account in one hour.</li>
</ul>

<h2 id="apps">Applications</h2>
<div class="table-wrap"><table>
<thead><tr><th>Domain</th><th>What is the outlier</th><th>Response</th></tr></thead>
<tbody>
<tr><td>Banking</td><td>Transaction unlike the customer's history</td><td>Block, verify with the customer</td></tr>
<tr><td>Manufacturing</td><td>Sensor reading outside tolerance</td><td>Stop the line, inspect</td></tr>
<tr><td>Healthcare</td><td>Lab result far from the patient's baseline</td><td>Re-test, alert the clinician</td></tr>
<tr><td>Network security</td><td>Traffic pattern unlike the baseline</td><td>Investigate, quarantine</td></tr>
<tr><td>Retail</td><td>Store sales far from prediction</td><td>Check stock, pricing, data error</td></tr>
<tr><td>Science</td><td>Measurement inconsistent with theory</td><td>Re-examine — may be a discovery</td></tr>
</tbody></table></div>
<p>The detection problem is inherently imbalanced: outliers are rare, labels are scarce, and the cost of a false positive (investigating a normal case) is usually much lower than the cost of a false negative.</p>

<div class="industry"><span class="label">Industry: payments</span>A card network scores every transaction with a density-based outlier model updated hourly. A single global threshold would either drown the analysts or miss the fraud, so the score is calibrated per customer segment and the review queue is capped by team capacity — an operational constraint that shapes the statistical design.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Deleting outliers before understanding them.</b> In fraud, faults and discovery, the outlier is the finding.</li>
<li><b>Using a z-score on skewed data.</b> The mean and standard deviation are themselves distorted by the outliers.</li>
<li><b>Using one global distance threshold when densities vary.</b> Use LOF or a local method.</li>
<li><b>Ignoring context.</b> A value can be normal in one context and extreme in another.</li>
</ul>`,
  examples: [
    {
      title: 'Comparing a z-score and a distance-based flag',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Values: 10, 11, 12, 12, 13, 14, 15, 16, 90. (a) Compute the mean and standard deviation and the z-score of 90. (b) Compute the k-NN distance (k = 1) for 90 and for 16. (c) Which method better identifies 90, and what does the comparison show?</p>',
      solution: '<ol class="steps"><li><b>Mean</b> = (10+11+12+12+13+14+15+16+90)/9 = 193/9 = 21.44.</li><li><b>Deviations squared:</b> 129.4 + 108.9 + 89.1 + 89.1 + 71.2 + 55.4 + 41.6 + 29.5 + 4,702.2 = 5,316.4. Variance = 5,316.4/9 = 590.7, s = 24.30.</li><li><b>z(90)</b> = (90 − 21.44)/24.30 = 2.82 — below the usual 3σ threshold, so a naive z-score test does <em>not</em> flag it.</li><li><b>1-NN distances:</b> for 90, the nearest value is 16, distance 74. For 16, the nearest is 15, distance 1.</li><li><b>Interpretation.</b> The distance-based view shows 90 is 74 units from anything else while every other point is within 1–2 units — a far clearer signal than the z-score of 2.82.</li><li><b>Verification.</b> 193/9 = 21.444 ✓; (90 − 21.444)/24.30 = 2.821 ✓.</li></ol><div class="ans"><b>Answer.</b> z(90) = 2.82, which fails a 3σ rule; the 1-NN distance for 90 is 74 versus 1 for a normal point. The distance-based view is far more decisive.</div><p><b>Interpretation.</b> This is the masking problem: a single extreme value inflates s so much that it hides itself. Robust alternatives are the median absolute deviation, or distance-based and density-based methods.</p>'
    }
  ],
  mcq: [
    { q: 'The Grubbs test assumes:', options: ['No distribution', 'Approximately normal data', 'Categorical attributes', 'At least 1,000 records'], a: 1, exp: 'It is a statistical test based on the normal distribution and the sample standard deviation.', level: 'basic' },
    { q: 'A LOF value much greater than 1 indicates:', options: ['A point denser than its neighbours', 'A point in a sparser region than its neighbours', 'A duplicate point', 'A cluster centre'], a: 1, exp: 'LOF compares local density with the neighbours\' density; much greater than 1 means locally sparse.', level: 'intermediate' },
    { q: 'The masking problem in outlier detection means:', options: ['Outliers hide each other by inflating the standard deviation', 'Outliers are always deleted', 'The data is too large', 'Labels are missing'], a: 0, exp: 'Extreme values inflate s, reducing every z-score and hiding the outliers.', level: 'advanced' },
    { q: 'A contextual outlier is one that is anomalous:', options: ['In every dimension', 'Only given the context, such as time or location', 'Only in high dimensions', 'Only in categorical data'], a: 1, exp: 'The same value may be normal in one context and extreme in another.', level: 'intermediate' }
  ],
  short: [
    { q: 'Distinguish noise, an outlier and an anomaly.', a: '<p><b>Noise</b> is random error in a measured value with no underlying meaning, removed during cleaning. An <b>outlier</b> is a genuine observation that deviates strongly from the rest, and may be an error, a rare event or a discovery. An <b>anomaly</b> usually implies deviation in context — a change in behaviour over time, or a value unusual for its time and place. The response differs: noise is discarded, an outlier is investigated, an anomaly triggers an alert.</p>' },
    { q: 'Why is a z-score unreliable for outlier detection on skewed data?', a: '<p>Because the mean and standard deviation are themselves computed from the data including the outliers, so a single extreme value inflates s and reduces every z-score — the masking problem. On skewed distributions such as income or transaction value the mean is not the centre and the normal-theory threshold has no meaning. Robust alternatives are the median absolute deviation, IQR fences, or distance-based and density-based scores.</p>' }
  ],
  long: [
    { q: 'Explain outlier analysis: the definition and its distinction from noise, the statistical, distance-based, density-based and deviation-based approaches with formulas and examples, the high-dimensional and contextual cases, and the practical pitfalls.', a: '<p><b>Definition.</b> An outlier deviates so much from other objects that it appears generated by a different mechanism. It differs from noise (random error) and from an anomaly (deviation in context), and the response differs: investigate rather than delete.</p><p><b>Statistical.</b> Assume a distribution and flag low-probability points, for example |z| &gt; 3 or the Grubbs statistic G = max|x<sub>i</sub>−x̄|/s against a critical value (2.29 for n = 10 at 5%). Limitation: normality assumption and masking, where outliers inflate s.</p><p><b>Distance-based.</b> Flag objects with fewer than p neighbours within distance d, or rank by k-NN distance. Distribution-free but needs a global threshold. Example: with values 10–16 and one value of 90, the 1-NN distance for 90 is 74 against 1 for the others, whereas its z-score is only 2.82 — the masking problem in action.</p><p><b>Density-based.</b> LOF compares a point\'s local density with its neighbours\': LOF(p) = mean(lrd(o)/lrd(p)). Values near 1 are normal, much greater than 1 indicate a local outlier, and the method works when clusters have different densities.</p><p><b>Deviation-based.</b> Find the subset whose removal most changes the remainder, or compare a cube cell\'s measure with the value predicted by its dimensions — suited to business exception reporting.</p><p><b>Hard cases.</b> Subspace outliers are normal in each one-dimensional projection but abnormal in combination (ABOD); contextual outliers depend on time or place; collective outliers are groups that are anomalous together.</p><p><b>Pitfalls.</b> Deleting outliers before understanding them, applying z-scores to skewed data, using one global distance threshold across varying densities, and ignoring context. Because outliers are rare and labels scarce, evaluation should use precision at a fixed review capacity rather than accuracy.</p>' }
  ]
}

);
