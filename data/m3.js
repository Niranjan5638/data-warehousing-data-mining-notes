/* Module 3 — Classification and Prediction */
window.DWDM.topics = window.DWDM.topics || [];
window.DWDM.topics.push(

{
  id: 'u3-issues', unit: 3, num: '3.1',
  title: 'Classification and Prediction: The General Approach and Its Issues',
  subtopics: ['Two-step process: learning and classification', 'Supervised versus unsupervised', 'Issues: data preparation, relevance, overfitting', 'Comparing classifiers'],
  summary: 'Classification learns a mapping from attributes to a label; prediction learns a mapping to a number. Both are supervised, and both fail in the same predictable ways.',
  body: `
<h2 id="def">Definitions</h2>
<div class="def"><span class="label">Classification</span><p>Learning a model that maps a record's attributes to one of a finite set of class labels, using a training set of records whose labels are known, then using the model to label unseen records.</p></div>
<div class="def"><span class="label">Prediction (numeric)</span><p>Learning a model that maps attributes to a continuous value — demand, price, risk score — usually by regression.</p></div>
<p>Both are <b>supervised</b>: the training data carries the answer. Clustering (Unit 4) is unsupervised and has no labels.</p>

<h2 id="two-step">The two-step process</h2>
<ol>
<li><b>Learning (training).</b> A model is built from the training tuples. The model is a set of rules, a tree, a set of weights, or a probability table.</li>
<li><b>Classification (testing/use).</b> The model's accuracy is estimated on a test set that was not used in training; if acceptable, the model scores new records.</li>
</ol>
<div class="warn"><span class="label">The cardinal rule</span>The test set must never influence training — not for feature selection, not for hyperparameters, not for discretisation. Violating this produces a model whose reported accuracy cannot be reproduced in production.</div>

<h2 id="supervised">Supervised learning at a glance</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Classification</th><th>Prediction</th><th>Clustering</th></tr></thead>
<tbody>
<tr><td>Label</td><td>Discrete class</td><td>Continuous value</td><td>None</td></tr>
<tr><td>Goal</td><td>Assign a class</td><td>Estimate a number</td><td>Find groups</td></tr>
<tr><td>Evaluation</td><td>Accuracy, precision, recall, F1, ROC</td><td>MAE, RMSE, R²</td><td>Silhouette, SSE, domain judgement</td></tr>
<tr><td>Example</td><td>Will this loan default?</td><td>How much will this customer spend?</td><td>Which customers behave alike?</td></tr>
</tbody></table></div>

<h2 id="issues">Issues in classification and prediction</h2>
<h3>1. Data preparation</h3>
<ul>
<li><b>Missing values</b> — most classifiers cannot handle them natively; impute or use a model that can.</li>
<li><b>Noise</b> — overfits the model to irrelevant detail; smooth or remove.</li>
<li><b>Outliers</b> — a few extreme values can dominate a distance or a split.</li>
<li><b>Scaling</b> — required for distance-based methods (k-NN, SVM, neural networks), irrelevant for trees.</li>
<li><b>Class imbalance</b> — 1% positives makes accuracy meaningless; resample or reweight.</li>
</ul>
<h3>2. Relevance of attributes</h3>
<p>Irrelevant or redundant attributes slow learning and can degrade accuracy, especially for distance-based methods. Attribute selection (topic 2.6) is part of building a classifier, not an optional extra.</p>
<h3>3. Overfitting and underfitting</h3>
<div class="table-wrap"><table>
<thead><tr><th>Symptom</th><th>Cause</th><th>Remedy</th></tr></thead>
<tbody>
<tr><td>Training accuracy 99%, test accuracy 72%</td><td>Overfitting: the model memorises noise</td><td>Prune, regularise, limit depth, more data, ensembles</td></tr>
<tr><td>Both training and test accuracy low</td><td>Underfitting: model too simple</td><td>Richer model, better features, less aggressive pruning</td></tr>
<tr><td>Accuracy falls when an attribute is added</td><td>Noise attribute exploited by chance</td><td>Attribute selection; significance testing</td></tr>
</tbody></table></div>
<h3>4. Accuracy, speed and interpretability</h3>
<p>Three objectives that trade off. A gradient-boosted model may win on accuracy and lose on interpretability, which is unacceptable in regulated credit decisions. A decision tree is interpretable and may be 3 points less accurate. State the trade-off explicitly rather than pretending it does not exist.</p>
<h3>5. Cost sensitivity</h3>
<p>A false negative in cancer screening and a false positive in spam filtering have very different costs. A classifier tuned for maximum accuracy is not necessarily the right classifier; you may need to move the decision threshold or reweight the classes.</p>

<h2 id="compare">Comparing classifiers</h2>
<div class="table-wrap"><table>
<thead><tr><th>Method</th><th>Interpretable</th><th>Handles mixed types</th><th>Needs scaling</th><th>Handles non-linearity</th><th>Training speed</th></tr></thead>
<tbody>
<tr><td>Decision tree</td><td>High</td><td>Yes</td><td>No</td><td>Yes (axis-aligned)</td><td>Fast</td></tr>
<tr><td>Naive Bayes</td><td>Medium</td><td>Yes (with care)</td><td>No</td><td>Limited</td><td>Very fast</td></tr>
<tr><td>Rule learner</td><td>High</td><td>Yes</td><td>No</td><td>Yes</td><td>Medium</td></tr>
<tr><td>Backpropagation</td><td>Low</td><td>Needs encoding</td><td>Yes</td><td>Yes</td><td>Slow</td></tr>
<tr><td>SVM</td><td>Low–medium</td><td>Needs encoding</td><td>Yes</td><td>Yes (kernels)</td><td>Medium–slow</td></tr>
<tr><td>k-NN</td><td>Medium</td><td>With a suitable metric</td><td>Yes</td><td>Yes</td><td>None (lazy)</td></tr>
</tbody></table></div>

<div class="industry"><span class="label">Industry: credit scoring</span>A bank must explain every rejection. It uses a decision tree or a logistic scorecard, not a neural network, even at some cost in accuracy. Interpretability is a regulatory requirement, so it becomes a hard constraint in the model-selection problem.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Tuning on the test set.</b> The reported accuracy becomes fiction.</li>
<li><b>Reporting accuracy on imbalanced data.</b> A "always predict negative" model scores 99% when positives are 1%.</li>
<li><b>Ignoring cost asymmetry.</b> Accuracy is not the objective; the decision is.</li>
<li><b>Choosing the most accurate model when it cannot be deployed.</b></li>
</ul>`,
  examples: [
    {
      title: 'Diagnosing a classifier from its two accuracies',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>Three classifiers on the same data: A — training 99%, test 71%; B — training 74%, test 72%; C — training 72%, test 55%. Diagnose each and state one action.</p>',
      solution: '<ol class="steps"><li><b>A: overfitting.</b> The 28-point gap means the model has memorised training noise. Action: prune, limit depth, add regularisation, or gather more data.</li><li><b>B: well fitted.</b> Training and test accuracy are close, and the level is reasonable. Action: none required; consider whether a richer model could raise both.</li><li><b>C: underfitting plus a distribution problem.</b> Both accuracies are low, and the 17-point gap suggests the test set differs from training (or the split was not random). Action: check the split and leakage first, then increase model capacity.</li><li><b>Verification.</b> The diagnostic is the gap, not the absolute value: gap ≈ 0 with low accuracy means underfitting; gap large means overfitting.</li></ol><p><b>Interpretation.</b> Always report both accuracies; one number cannot distinguish memorising from learning.</p>'
    }
  ],
  mcq: [
    { q: 'Classification differs from clustering because classification:', options: ['Uses no data', 'Uses labelled training data', 'Always uses neural networks', 'Produces continuous output'], a: 1, exp: 'Classification is supervised; clustering finds groups without labels.', level: 'basic' },
    { q: 'A large gap between training and test accuracy indicates:', options: ['Underfitting', 'Overfitting', 'A perfect model', 'Data leakage from test to train'], a: 1, exp: 'The model has fitted noise that does not generalise.', level: 'basic' },
    { q: 'Which model needs attribute scaling before training?', options: ['Decision tree', 'Naive Bayes', 'k-NN', 'Rule learner'], a: 2, exp: 'Distance-based methods are dominated by large-scale attributes unless scaled.', level: 'basic' },
    { q: 'For a screening test where missing a positive case is very costly, you should:', options: ['Maximise accuracy', 'Favour recall, accepting lower precision', 'Favour precision', 'Use a random classifier'], a: 1, exp: 'Recall measures the share of real positives found; the threshold should be moved to reduce false negatives.', level: 'intermediate' }
  ],
  short: [
    { q: 'Describe the two steps of classification and the role of each data partition.', a: '<p><b>Learning:</b> a model is induced from the training partition, whose labels are known. <b>Classification:</b> the model labels unseen records. The training partition fits the model; the validation partition selects hyperparameters and prunes; the test partition gives the final unbiased accuracy estimate and is used once. Mixing these roles — tuning on test — inflates the reported accuracy.</p>' },
    { q: 'State four issues that affect classifier performance.', a: '<p>(1) <b>Data quality</b> — missing values, noise and outliers distort the learned boundary. (2) <b>Attribute relevance</b> — irrelevant or redundant attributes add noise and slow learning. (3) <b>Overfitting</b> — a model that memorises training noise generalises badly. (4) <b>Class imbalance and cost</b> — accuracy misleads when one class dominates or when errors have unequal cost. A fifth is <b>scalability</b> to large data.</p>' }
  ],
  long: [
    { q: 'Explain the general approach to classification and prediction, and discuss the major issues involved, including overfitting, attribute relevance, data preparation and the accuracy–interpretability trade-off.', a: '<p><b>Approach.</b> Classification is a two-step process: a learning step induces a model from labelled training data, and a classification step applies the model to unseen records. Prediction is the same process with a continuous target, usually by regression. A validation set selects hyperparameters and a held-out test set provides the final estimate.</p><p><b>Data preparation.</b> Missing values, noise, outliers, inconsistent scales and class imbalance all affect the learned model. Distance-based methods need scaling; trees do not. Imbalance makes accuracy misleading and requires resampling, reweighting or a different metric.</p><p><b>Attribute relevance.</b> Irrelevant and redundant attributes increase the search space and can degrade accuracy through spurious splits or distance distortion; attribute selection is part of model building.</p><p><b>Overfitting.</b> A model that fits noise shows high training accuracy and low test accuracy. Remedies are pruning, regularisation, depth limits, more data and ensembles. Underfitting is the opposite: both accuracies are low and the model is too simple.</p><p><b>Trade-offs.</b> Accuracy, training and scoring speed, and interpretability conflict. Regulated domains such as credit scoring require explainability, so an interpretable tree or scorecard may be chosen over a more accurate black box; cost sensitivity may require favouring recall over precision.</p><p><b>Conclusion.</b> Model choice is a multi-objective decision constrained by data quality, deployment environment and regulation — not a search for the highest accuracy number.</p>' }
  ]
},

{
  id: 'u3-decision-tree', unit: 3, num: '3.2',
  title: 'Classification by Decision Tree Induction',
  subtopics: ['Entropy and information gain', 'ID3, C4.5 and gain ratio', 'Gini index and CART', 'Tree pruning', 'Strengths and weaknesses'],
  summary: 'The most examinable classifier in the course: build a tree by choosing the attribute that most reduces impurity, then prune it.',
  body: `
<h2 id="idea">The idea</h2>
<p>A decision tree partitions the data recursively. Each internal node tests an attribute, each branch is an attribute value, each leaf carries a class label. The tree is equivalent to a set of if-then rules and is therefore directly interpretable.</p>

<h2 id="entropy">Entropy and information gain</h2>
<div class="formula"><span class="label">Formulas</span><span class="fx">Info(D) = − Σ p_i log₂ p_i<br>
Info_A(D) = Σ (|D_j|/|D|) × Info(D_j)<br>
Gain(A) = Info(D) − Info_A(D)</span></div>
<p>p<sub>i</sub> is the fraction of tuples in D belonging to class i; D<sub>j</sub> is the subset where attribute A takes value j. 0 log 0 is defined as 0. The base-2 logarithm makes the unit the <b>bit</b>.</p>

<h2 id="worked">Complete worked example: the buys_computer data set</h2>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th>age</th><th>income</th><th>student</th><th>credit_rating</th><th>buys_computer</th></tr></thead>
<tbody>
<tr><td>1</td><td>youth</td><td>high</td><td>no</td><td>fair</td><td>no</td></tr>
<tr><td>2</td><td>youth</td><td>high</td><td>no</td><td>excellent</td><td>no</td></tr>
<tr><td>3</td><td>middle_aged</td><td>high</td><td>no</td><td>fair</td><td>yes</td></tr>
<tr><td>4</td><td>senior</td><td>medium</td><td>no</td><td>fair</td><td>yes</td></tr>
<tr><td>5</td><td>senior</td><td>low</td><td>yes</td><td>fair</td><td>yes</td></tr>
<tr><td>6</td><td>senior</td><td>low</td><td>yes</td><td>excellent</td><td>no</td></tr>
<tr><td>7</td><td>middle_aged</td><td>low</td><td>yes</td><td>excellent</td><td>yes</td></tr>
<tr><td>8</td><td>youth</td><td>medium</td><td>no</td><td>fair</td><td>no</td></tr>
<tr><td>9</td><td>youth</td><td>low</td><td>yes</td><td>fair</td><td>yes</td></tr>
<tr><td>10</td><td>senior</td><td>medium</td><td>yes</td><td>fair</td><td>yes</td></tr>
<tr><td>11</td><td>youth</td><td>medium</td><td>yes</td><td>excellent</td><td>yes</td></tr>
<tr><td>12</td><td>middle_aged</td><td>medium</td><td>no</td><td>excellent</td><td>yes</td></tr>
<tr><td>13</td><td>middle_aged</td><td>high</td><td>yes</td><td>fair</td><td>yes</td></tr>
<tr><td>14</td><td>senior</td><td>medium</td><td>no</td><td>excellent</td><td>no</td></tr>
</tbody></table></div>
<p>Class counts: 9 yes, 5 no; |D| = 14.</p>
<h3>Step 1 — entropy of the root</h3>
<p>Info(D) = −(9/14)log₂(9/14) − (5/14)log₂(5/14) = −0.643×(−0.637) − 0.357×(−1.485) = 0.410 + 0.530 = <b>0.940 bits</b>.</p>
<h3>Step 2 — entropy after splitting on each attribute</h3>
<p><b>age:</b> youth 5 (2 yes, 3 no) → Info = 0.971; middle_aged 4 (4, 0) → 0.000; senior 5 (3, 2) → 0.971.</p>
<p>Info_age(D) = (5/14)(0.971) + (4/14)(0) + (5/14)(0.971) = 0.347 + 0 + 0.347 = <b>0.694</b> → Gain = 0.940 − 0.694 = <b>0.246</b>.</p>
<p><b>income:</b> high 4 (2,2) → 1.000; medium 6 (4,2) → 0.918; low 4 (3,1) → 0.811.</p>
<p>Info_income = (4/14)(1.000) + (6/14)(0.918) + (4/14)(0.811) = 0.286 + 0.393 + 0.232 = <b>0.911</b> → Gain = <b>0.029</b>.</p>
<p><b>student:</b> yes 7 (6,1) → 0.592; no 7 (3,4) → 0.985.</p>
<p>Info_student = (7/14)(0.592) + (7/14)(0.985) = 0.296 + 0.493 = <b>0.789</b> → Gain = <b>0.151</b>.</p>
<p><b>credit_rating:</b> fair 8 (6,2) → 0.811; excellent 6 (3,3) → 1.000.</p>
<p>Info_credit = (8/14)(0.811) + (6/14)(1.000) = 0.463 + 0.429 = <b>0.892</b> → Gain = <b>0.048</b>.</p>
<div class="table-wrap"><table>
<thead><tr><th>Attribute</th><th class="num">Info_A(D)</th><th class="num">Gain</th><th>Rank</th></tr></thead>
<tbody>
<tr><td>age</td><td class="num">0.694</td><td class="num">0.246</td><td>1 — chosen as root</td></tr>
<tr><td>student</td><td class="num">0.789</td><td class="num">0.151</td><td>2</td></tr>
<tr><td>credit_rating</td><td class="num">0.892</td><td class="num">0.048</td><td>3</td></tr>
<tr><td>income</td><td class="num">0.911</td><td class="num">0.029</td><td>4</td></tr>
</tbody></table></div>
<h3>Step 3 — recurse</h3>
<p><b>Branch age = middle_aged:</b> all 4 records are "yes" → leaf labelled yes.</p>
<p><b>Branch age = youth:</b> 5 records, 2 yes / 3 no, so entropy is not zero and the subtree must be split. Only attributes with more than one value in this subset are candidates: student (yes: 2 yes/0 no; no: 0 yes/3 no) gives Info = 0 → Gain = 0.971, a perfect split. <b>student</b> is chosen; both children are pure leaves.</p>
<p><b>Branch age = senior:</b> 5 records, 3 yes / 2 no. credit_rating: fair (3 yes, 0 no) → 0; excellent (0 yes, 2 no) → 0 → Gain = 0.971, a perfect split. <b>credit_rating</b> is chosen; both children are leaves.</p>
<figure>
<svg viewBox="0 0 720 320" role="img" aria-label="Decision tree for buys_computer with age at the root, student and credit_rating below, and yes/no leaves">
<defs><marker id="a7" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#8794b8"/></marker></defs>
<rect x="300" y="16" width="120" height="42" rx="8" fill="#f2fbf9" stroke="#0d8b7d" stroke-width="2"/>
<text x="360" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0b3f39">age?</text>

<rect x="60" y="112" width="130" height="42" rx="8" fill="#fff" stroke="#3f4fd8"/>
<text x="125" y="138" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">student?</text>
<rect x="300" y="112" width="120" height="42" rx="8" fill="#e3f5ea" stroke="#137a4b"/>
<text x="360" y="138" text-anchor="middle" font-size="12" font-weight="600" fill="#0e5c39">yes</text>
<rect x="520" y="112" width="150" height="42" rx="8" fill="#fff" stroke="#3f4fd8"/>
<text x="595" y="138" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2540">credit_rating?</text>

<rect x="20" y="228" width="100" height="40" rx="8" fill="#e3f5ea" stroke="#137a4b"/>
<text x="70" y="253" text-anchor="middle" font-size="12" font-weight="600" fill="#0e5c39">yes</text>
<rect x="140" y="228" width="100" height="40" rx="8" fill="#fdecea" stroke="#b3261e"/>
<text x="190" y="253" text-anchor="middle" font-size="12" font-weight="600" fill="#8f1f18">no</text>
<rect x="470" y="228" width="100" height="40" rx="8" fill="#e3f5ea" stroke="#137a4b"/>
<text x="520" y="253" text-anchor="middle" font-size="12" font-weight="600" fill="#0e5c39">yes</text>
<rect x="590" y="228" width="110" height="40" rx="8" fill="#fdecea" stroke="#b3261e"/>
<text x="645" y="253" text-anchor="middle" font-size="12" font-weight="600" fill="#8f1f18">no</text>

<line x1="330" y1="58" x2="140" y2="110" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a7)"/>
<text x="200" y="82" font-size="10.5" fill="#5b6785">youth</text>
<line x1="360" y1="58" x2="360" y2="110" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a7)"/>
<text x="368" y="82" font-size="10.5" fill="#5b6785">middle_aged</text>
<line x1="392" y1="58" x2="580" y2="110" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a7)"/>
<text x="500" y="82" font-size="10.5" fill="#5b6785">senior</text>
<line x1="100" y1="154" x2="70" y2="226" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a7)"/>
<text x="58" y="192" font-size="10.5" fill="#5b6785">yes</text>
<line x1="150" y1="154" x2="190" y2="226" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a7)"/>
<text x="188" y="192" font-size="10.5" fill="#5b6785">no</text>
<line x1="570" y1="154" x2="520" y2="226" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a7)"/>
<text x="520" y="192" font-size="10.5" fill="#67907c">fair</text>
<line x1="620" y1="154" x2="645" y2="226" stroke="#8794b8" stroke-width="1.6" marker-end="url(#a7)"/>
<text x="655" y="192" font-size="10.5" fill="#5b6785">excellent</text>
</svg>
<figcaption>Figure 3.1 — The induced tree. Three internal nodes, five leaves; the rule "age = middle_aged ⇒ yes" is read directly from the middle branch.</figcaption>
</figure>

<h2 id="variants">Attribute-selection measures</h2>
<div class="table-wrap"><table>
<thead><tr><th>Algorithm</th><th>Measure</th><th>Note</th></tr></thead>
<tbody>
<tr><td>ID3</td><td>Information gain</td><td>Categorical attributes only; biased toward attributes with many values</td></tr>
<tr><td>C4.5</td><td>Gain ratio</td><td>Corrects the bias; handles continuous attributes by binary splits; handles missing values</td></tr>
<tr><td>CART</td><td>Gini index</td><td>Binary splits; classification and regression trees</td></tr>
<tr><td>CHAID</td><td>χ² significance</td><td>Multi-way splits with statistical stopping</td></tr>
</tbody></table></div>
<div class="formula"><span class="label">Gain ratio and Gini</span><span class="fx">SplitInfo(A) = − Σ (|D_j|/|D|) log₂(|D_j|/|D|)&nbsp;&nbsp;·&nbsp;&nbsp; GainRatio(A) = Gain(A)/SplitInfo(A)<br>
Gini(D) = 1 − Σ p_i²</span></div>
<p><b>Why gain is biased.</b> An attribute with a distinct value for every record (such as a customer ID) splits the data into singletons, each pure, so its gain is maximal — yet it has no predictive value. Gain ratio divides by the split information, penalising fragmentation. In practice C4.5 uses gain to shortlist and gain ratio to choose.</p>
<p><b>Gini for the root.</b> Gini(D) = 1 − (9/14)² − (5/14)² = 1 − 0.413 − 0.128 = 0.459. A split is chosen to minimise the weighted Gini of the children.</p>

<h2 id="pruning">Tree pruning</h2>
<p>An unpruned tree can be enormous and overfitted. Two approaches:</p>
<ul>
<li><b>Pre-pruning (early stopping):</b> stop growing when a node has fewer than a minimum number of records, when the gain is below a threshold, or when the tree reaches a maximum depth. Fast, but risks stopping too early.</li>
<li><b>Post-pruning:</b> grow the full tree, then replace subtrees with leaves if the replacement does not reduce accuracy on a validation set (pessimistic pruning in C4.5 uses training error plus a penalty). Better trees, more computation.</li>
</ul>

<h2 id="proscons">Strengths and weaknesses</h2>
<div class="grid g2">
<div class="card card-pad"><h4 style="margin-top:0">Strengths</h4><ul style="margin-bottom:0"><li>Interpretable; converts to rules</li><li>No scaling needed; mixed attribute types</li><li>Fast to build; handles non-linear boundaries</li><li>Shows attribute importance implicitly</li></ul></div>
<div class="card card-pad"><h4 style="margin-top:0">Weaknesses</h4><ul style="margin-bottom:0"><li>Unstable: small data changes alter the tree</li><li>Overfits without pruning</li><li>Biased to attributes with many values</li><li>Axis-aligned splits make diagonal boundaries inefficient</li><li>Poor at extrapolation for regression</li></ul></div>
</div>

<h2 id="code">Inducing a tree in Python</h2>
<pre><code>from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.model_selection import train_test_split

# X: one-hot encoded attributes; y: class labels
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)
clf = DecisionTreeClassifier(criterion='entropy', max_depth=4, min_samples_leaf=5, random_state=42)
clf.fit(X_train, y_train)
print('train', clf.score(X_train, y_train), 'test', clf.score(X_test, y_test))
print(export_text(clf, feature_names=list(X.columns)))</code></pre>
<p><b>Notes.</b> <code>criterion='entropy'</code> selects information gain; <code>max_depth</code> and <code>min_samples_leaf</code> are pre-pruning controls; <code>stratify=y</code> keeps class proportions in both partitions. scikit-learn cannot use categorical attributes directly, so they must be one-hot encoded — a genuine difference from C4.5.</p>

<div class="industry"><span class="label">Industry: insurance</span>An underwriter uses a depth-4 tree to explain risk tiers to a regulator, then uses a random forest of 300 such trees for the actual pricing. The tree provides the explanation; the ensemble provides the accuracy. This pairing is common and worth stating in an answer about interpretability.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Using log base 10 or e without saying so.</b> Gains are then not in bits and will not match a textbook answer.</li>
<li><b>Forgetting 0 log 0 = 0.</b> A pure node has entropy exactly 0.</li>
<li><b>Choosing a split by gain when one attribute has many distinct values.</b> Use gain ratio.</li>
<li><b>Reporting the training accuracy of an unpruned tree.</b> It is always close to 100%.</li>
</ul>`,
  lab: 'entropy',
  examples: [
    {
      title: 'One full split computation for a small data set',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Data: 6 records with classes {+, +, −, +, −, −} and attribute A with values {a1: +,+,−} and {a2: +,−,−}. Compute Info(D), Info_A(D), Gain(A) and SplitInfo(A), then the gain ratio.</p>',
      solution: '<ol class="steps"><li><b>Class counts.</b> 3 plus, 3 minus → p = 0.5 each.</li><li><b>Info(D)</b> = −0.5log₂0.5 − 0.5log₂0.5 = 0.5 + 0.5 = 1.000 bit.</li><li><b>Subset a1:</b> 2 plus, 1 minus → Info = −(2/3)log₂(2/3) − (1/3)log₂(1/3) = 0.918.</li><li><b>Subset a2:</b> 1 plus, 2 minus → Info = 0.918.</li><li><b>Info_A(D)</b> = (3/6)(0.918) + (3/6)(0.918) = 0.918.</li><li><b>Gain(A)</b> = 1.000 − 0.918 = 0.082.</li><li><b>SplitInfo(A)</b> = −(3/6)log₂(3/6) − (3/6)log₂(3/6) = 1.000.</li><li><b>GainRatio(A)</b> = 0.082/1.000 = 0.082.</li><li><b>Verification.</b> The split is balanced (3 and 3), so SplitInfo = 1 and the ratio equals the gain. For an unbalanced split, SplitInfo &lt; 1 and the ratio exceeds the gain.</li></ol><div class="ans"><b>Answer.</b> Info(D) = 1.000, Info_A(D) = 0.918, Gain = 0.082, SplitInfo = 1.000, GainRatio = 0.082.</div><p><b>Interpretation.</b> A gain of 0.082 bits is weak: the attribute barely separates the classes. Expect the algorithm to prefer another attribute.</p>'
    },
    {
      title: 'Why a unique identifier must never be used as a split',
      type: 'conceptual', difficulty: 'basic',
      problem: '<p>A data set of 14 records includes an attribute <code>record_id</code> with 14 distinct values. Show why information gain would select it and how gain ratio prevents this.</p>',
      solution: '<ol class="steps"><li><b>Split on record_id:</b> 14 branches, each containing one record, each pure.</li><li><b>Info_record_id(D)</b> = Σ (1/14) × 0 = 0.</li><li><b>Gain</b> = 0.940 − 0 = 0.940, the maximum possible — higher than age (0.246).</li><li><b>SplitInfo</b> = −Σ (1/14)log₂(1/14) over 14 branches = log₂14 = 3.807.</li><li><b>GainRatio</b> = 0.940/3.807 = 0.247 — still comparable to age, which shows that gain ratio alone is not a complete defence.</li><li><b>Practical defences:</b> exclude identifier columns before induction, require a minimum number of records per leaf, and validate on a test set (the identifier-based tree will generalise terribly).</li></ol><div class="ans">Gain = 0.940 (perfect), GainRatio = 0.247; both look acceptable, so the real defence is excluding identifiers and requiring minimum leaf size.</div><p><b>Interpretation.</b> This is the classic illustration of why data preparation and attribute filtering precede tree induction.</p>'
    }
  ],
  mcq: [
    { q: 'Info(D) for 9 positive and 5 negative records is approximately:', options: ['0.694', '0.940', '1.000', '0.246'], a: 1, exp: '−0.643log₂0.643 − 0.357log₂0.357 = 0.940 bits.', level: 'basic' },
    { q: 'Which attribute does information gain select as the root of the buys_computer tree?', options: ['income', 'student', 'age', 'credit_rating'], a: 2, exp: 'Gain(age) = 0.246, the highest of the four.', level: 'basic' },
    { q: 'Gain ratio improves on information gain because it:', options: ['Uses natural logarithms', 'Penalises attributes that split the data into many small partitions', 'Handles continuous attributes', 'Removes the need for pruning'], a: 1, exp: 'SplitInfo in the denominator penalises fragmentation.', level: 'intermediate' },
    { q: 'Post-pruning differs from pre-pruning because it:', options: ['Grows the full tree first, then removes subtrees', 'Stops growth early', 'Uses a different entropy formula', 'Never uses a validation set'], a: 0, exp: 'Post-pruning simplifies a fully grown tree, typically using validation accuracy.', level: 'intermediate' }
  ],
  short: [
    { q: 'Write the formulas for Info(D), Info_A(D) and Gain(A), and define every symbol.', a: '<p>Info(D) = −Σ p<sub>i</sub> log₂ p<sub>i</sub>, where p<sub>i</sub> is the proportion of tuples in D belonging to class i — the expected information needed to classify a tuple. Info_A(D) = Σ<sub>j</sub> (|D<sub>j</sub>|/|D|) × Info(D<sub>j</sub>), where D<sub>j</sub> is the subset of D for which attribute A takes value j — the expected information after partitioning on A. Gain(A) = Info(D) − Info_A(D), the reduction in entropy, measured in bits when base-2 logarithms are used.</p>' },
    { q: 'State three strengths and three weaknesses of decision-tree classifiers.', a: '<p><b>Strengths:</b> interpretable and convertible to if-then rules; requires no attribute scaling and handles mixed types; fast to build and able to represent non-linear, axis-aligned boundaries. <b>Weaknesses:</b> unstable — a small change in data can produce a different tree; prone to overfitting without pruning; biased toward attributes with many distinct values, and inefficient for diagonal decision boundaries.</p>' }
  ],
  long: [
    { q: 'Explain decision tree induction using information gain. Show the complete computation for the buys_computer data set, state the resulting tree, and discuss pruning, the gain-ratio correction and the algorithm\'s limitations.', a: '<p><b>Induction.</b> A tree is grown top-down by selecting, at each node, the attribute with the highest information gain; branches are created for its values and the process recurses on each subset until a node is pure, no attributes remain, or no tuples remain (in which case the majority class of the parent is used).</p><p><b>Root computation.</b> With 9 yes and 5 no, Info(D) = 0.940 bits. Splitting on age gives subsets of 5, 4 and 5 with entropies 0.971, 0.000 and 0.971, so Info_age = 0.694 and Gain(age) = 0.246. For income: 0.911 and 0.029; student: 0.789 and 0.151; credit_rating: 0.892 and 0.048. Age is selected.</p><p><b>Recursion.</b> The middle_aged branch is pure (all yes). The youth branch (2 yes, 3 no) splits perfectly on student. The senior branch (3 yes, 2 no) splits perfectly on credit_rating. The resulting tree has three internal nodes and five leaves and gives the rules: age = middle_aged ⇒ yes; age = youth ∧ student = yes ⇒ yes; age = youth ∧ student = no ⇒ no; age = senior ∧ credit_rating = fair ⇒ yes; age = senior ∧ credit_rating = excellent ⇒ no.</p><p><b>Gain ratio.</b> Gain is biased toward attributes with many values — an identifier attribute gives gain equal to the root entropy. C4.5 divides by SplitInfo = −Σ(|D<sub>j</sub>|/|D|)log₂(|D<sub>j</sub>|/|D|) to penalise fragmentation, and uses gain to shortlist attributes before comparing ratios.</p><p><b>Pruning.</b> Pre-pruning stops growth early using minimum leaf size, gain threshold or depth; post-pruning grows the full tree and removes subtrees that do not improve validation accuracy. Pruning is what converts a memorising tree into a generalising one.</p><p><b>Limitations.</b> Instability, bias to many-valued attributes, axis-aligned boundaries, and poor extrapolation for regression. Ensembles (random forests) address instability at the cost of interpretability.</p>' }
  ]
},

{
  id: 'u3-bayes', unit: 3, num: '3.3',
  title: 'Bayesian Classification',
  subtopics: ['Bayes theorem', 'Naive Bayes and conditional independence', 'Worked posterior calculation', 'Laplace smoothing', 'Strengths and limits'],
  summary: 'Classify by posterior probability. One assumption — conditional independence — turns an intractable product into a simple count, and it works surprisingly well.',
  body: `
<h2 id="theorem">Bayes theorem</h2>
<div class="formula"><span class="fx">P(C | X) = P(X | C) · P(C) / P(X)</span></div>
<ul>
<li><b>P(C)</b> — prior probability of class C (how common it is).</li>
<li><b>P(X | C)</b> — likelihood: the probability of observing this attribute vector in class C.</li>
<li><b>P(C | X)</b> — posterior: what we want.</li>
<li><b>P(X)</b> — evidence, identical for every class, so it can be ignored when only ranking matters.</li>
</ul>

<h2 id="naive">The naive assumption</h2>
<p>Estimating P(X | C) directly requires the joint distribution over all attribute combinations — with 4 attributes of 3 values each that is 81 cells per class, and with 20 attributes it is hopeless. Naive Bayes assumes the attributes are <b>conditionally independent given the class</b>:</p>
<div class="formula"><span class="fx">P(X | C) = ∏ P(x_k | C)&nbsp;&nbsp;⟹&nbsp;&nbsp;P(C | X) ∝ P(C) · ∏ P(x_k | C)</span></div>
<p>Each factor is a single count from the training data, so the classifier is cheap to train and cheap to apply. The assumption is almost always false — income and occupation are correlated — yet the classifier often performs well because it only needs the <em>ranking</em> of classes to be right, not the probabilities.</p>

<h2 id="worked">Complete worked example</h2>
<p>Training data: the 14-record buys_computer table from topic 3.2. Classify X = (age = youth, income = medium, student = yes, credit_rating = fair).</p>
<h3>Step 1 — priors</h3>
<p>P(buys = yes) = 9/14 = 0.643; P(buys = no) = 5/14 = 0.357.</p>
<h3>Step 2 — conditional probabilities</h3>
<div class="table-wrap"><table>
<thead><tr><th>Attribute value</th><th>P(x | yes)</th><th>P(x | no)</th></tr></thead>
<tbody>
<tr><td>age = youth</td><td class="num">2/9 = 0.222</td><td class="num">3/5 = 0.600</td></tr>
<tr><td>income = medium</td><td class="num">4/9 = 0.444</td><td class="num">2/5 = 0.400</td></tr>
<tr><td>student = yes</td><td class="num">6/9 = 0.667</td><td class="num">1/5 = 0.200</td></tr>
<tr><td>credit_rating = fair</td><td class="num">6/9 = 0.667</td><td class="num">2/5 = 0.400</td></tr>
</tbody></table></div>
<h3>Step 3 — multiply</h3>
<p>P(X | yes)·P(yes) = 0.643 × 0.222 × 0.444 × 0.667 × 0.667 = <b>0.0282</b>.</p>
<p>P(X | no)·P(no) = 0.357 × 0.600 × 0.400 × 0.200 × 0.400 = <b>0.0069</b>.</p>
<h3>Step 4 — normalise</h3>
<p>P(X) ≈ 0.0282 + 0.0069 = 0.0351. So P(yes | X) = 0.0282/0.0351 = <b>0.804</b> and P(no | X) = 0.0069/0.0351 = <b>0.196</b>.</p>
<div class="ans"><b>Answer.</b> buys_computer = <b>yes</b>, with posterior probability ≈ 0.80.</div>
<p><b>Verification.</b> 0.804 + 0.196 = 1.000 ✓. The unnormalised products have the same ratio 0.0282 : 0.0069 ≈ 4.09 : 1, so the ranking does not depend on P(X).</p>

<h2 id="laplace">The zero-frequency problem and Laplace smoothing</h2>
<p>If no training record has (income = medium, class = no), the factor is 0 and the whole product collapses to 0, regardless of the other nine attributes. The fix is add-one (Laplace) smoothing:</p>
<div class="formula"><span class="fx">P(x_k | C) = (count(x_k, C) + 1) / (count(C) + |V_k|)</span></div>
<p>|V<sub>k</sub>| is the number of distinct values of attribute k. Example: if 0 of 5 "no" records had credit_rating = fair and |V| = 2, the smoothed estimate is (0+1)/(5+2) = 0.143 instead of 0.</p>

<h2 id="numeric">Numeric attributes</h2>
<p>Two options. (1) <b>Discretise</b> the attribute and use counts. (2) Assume a <b>Gaussian</b> per class and use the density:</p>
<div class="formula"><span class="fx">P(x | C) = (1/(√(2π)σ_C)) · exp(−(x − μ_C)²/(2σ_C²))</span></div>
<p>Compute μ and σ per class per attribute from the training data. This is the version implemented in most libraries.</p>

<h2 id="proscons">Strengths and limitations</h2>
<div class="grid g2">
<div class="card card-pad"><h4 style="margin-top:0">Strengths</h4><ul style="margin-bottom:0"><li>Very fast to train and score</li><li>Works with small training sets</li><li>Handles multi-class natively</li><li>Good baseline for text (spam, sentiment)</li><li>Probabilistic output, useful for ranking</li></ul></div>
<div class="card card-pad"><h4 style="margin-top:0">Limitations</h4><ul style="margin-bottom:0"><li>Independence assumption is usually violated</li><li>Probabilities are poorly calibrated (often extreme)</li><li>Zero counts without smoothing</li><li>Correlated attributes are effectively double-counted</li><li>Continuous attributes need a distributional assumption</li></ul></div>
</div>

<h2 id="code">Naive Bayes in Python</h2>
<pre><code>from sklearn.naive_bayes import CategoricalNB, GaussianNB
import numpy as np

# categorical attributes must be integer-encoded, not one-hot
model = CategoricalNB(alpha=1.0)          # alpha = 1 is Laplace smoothing
model.fit(X_train_enc, y_train)
proba = model.predict_proba(X_test_enc)    # columns follow model.classes_
print(model.classes_, proba[:3])

# continuous attributes
gnb = GaussianNB()
gnb.fit(X_train_num, y_train)
print('accuracy', gnb.score(X_test_num, y_test))</code></pre>
<p><b>Notes.</b> <code>CategoricalNB</code> expects integer codes for categories and applies smoothing via <code>alpha</code>; <code>GaussianNB</code> estimates μ and σ per class. Setting <code>alpha=0</code> reproduces the unsmoothed textbook calculation and will fail on unseen combinations.</p>

<div class="industry"><span class="label">Industry: email security</span>Spam filters are the canonical naive Bayes application: tokenise the message, treat each token as a binary attribute, and multiply likelihoods. It trains in seconds on millions of messages and remains a strong baseline two decades later — which is the practical answer to "is the independence assumption a problem?"</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Reporting the unnormalised product as a probability.</b> Normalise by the sum over classes.</li>
<li><b>Forgetting smoothing and concluding a class has probability 0.</b></li>
<li><b>One-hot encoding for CategoricalNB.</b> It expects integer category codes; one-hot breaks the model.</li>
<li><b>Believing the posterior is calibrated.</b> Naive Bayes probabilities are often pushed toward 0 or 1; use them for ranking, or calibrate separately.</li>
</ul>`,
  lab: 'bayes',
  examples: [
    {
      title: 'Naive Bayes with Laplace smoothing',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Training data for loan approval (6 records): attributes <code>income</code> {low, high} and <code>student</code> {yes, no}, class <code>approve</code> {yes, no}. Records: (low, no, no), (low, yes, no), (high, no, yes), (high, yes, yes), (high, no, yes), (high, yes, yes). Classify (low, yes) with Laplace smoothing (α = 1).</p>',
      solution: '<ol class="steps"><li><b>Class counts.</b> yes = 4, no = 2; P(yes) = 4/6 = 0.667, P(no) = 0.333.</li><li><b>Value counts.</b> |V| = 2 for each attribute.</li><li><b>P(income = low | yes)</b> = (0 + 1)/(4 + 2) = 0.167 — without smoothing this would be 0 and would kill the class.</li><li><b>P(student = yes | yes)</b> = (2 + 1)/(4 + 2) = 0.500.</li><li><b>P(income = low | no)</b> = (2 + 1)/(2 + 2) = 0.750; <b>P(student = yes | no)</b> = (1 + 1)/(2 + 2) = 0.500.</li><li><b>Numerators.</b> yes: 0.667 × 0.167 × 0.500 = 0.0556. no: 0.333 × 0.750 × 0.500 = 0.1250.</li><li><b>Normalise.</b> Z = 0.1806 → P(yes|X) = 0.308, P(no|X) = 0.692.</li><li><b>Verification.</b> Without smoothing, P(low|yes) = 0 so P(yes|X) = 0 — a clear demonstration of the zero-frequency problem. 0.308 + 0.692 = 1.000 ✓.</li></ol><div class="ans"><b>Answer.</b> Predict <b>no</b> with probability 0.69. Smoothing changed the outcome from a certain "no" (because of a zero) to a computed comparison.</div><p><b>Interpretation.</b> Smoothing does not just avoid the arithmetic failure — it also changes the decision, which is why the smoothing parameter should be validated rather than left unexamined.</p>'
    }
  ],
  mcq: [
    { q: 'The naive in naive Bayes refers to:', options: ['Ignoring priors', 'Assuming conditional independence of attributes given the class', 'Using only two classes', 'Ignoring the evidence P(X)'], a: 1, exp: 'The independence assumption lets the joint likelihood factorise into a product of counts.', level: 'basic' },
    { q: 'P(X) is ignored during classification because:', options: ['It is always 1', 'It is the same for all classes and does not affect the ranking', 'It cannot be estimated', 'It equals the prior'], a: 1, exp: 'It is a common denominator; only the relative magnitudes matter.', level: 'basic' },
    { q: 'Laplace smoothing changes the estimate of P(x|C) to:', options: ['count(x,C)/count(C)', '(count(x,C)+1)/(count(C)+|V|)', 'count(C)/N', '1/|V|'], a: 1, exp: 'Add one to each count and |V| to the denominator, removing zeros.', level: 'intermediate' },
    { q: 'A key weakness of naive Bayes probability outputs is that they are:', options: ['Always 0.5', 'Often poorly calibrated (too close to 0 or 1)', 'Negative', 'Undefined for multiple classes'], a: 1, exp: 'The independence assumption makes the product overconfident, so probabilities need calibration for decision thresholds.', level: 'advanced' }
  ],
  short: [
    { q: 'State Bayes theorem and explain each term in the context of classification.', a: '<p>P(C|X) = P(X|C)P(C)/P(X). P(C) is the prior — how frequent the class is in training data. P(X|C) is the likelihood — how probable this attribute combination is within the class. P(C|X) is the posterior — the probability the record belongs to the class, which is what we want. P(X) is the evidence, the probability of the attribute combination overall; it is identical across classes, so it is computed only to normalise the posteriors into a distribution summing to 1.</p>' },
    { q: 'Explain the zero-frequency problem and its standard remedy.', a: '<p>If a training set contains no record with a particular attribute value in a class, the corresponding conditional probability is zero, and multiplying it into the product forces the whole posterior for that class to zero — even if every other attribute strongly supports the class. Laplace (add-one) smoothing replaces the estimate with (count+1)/(count(C)+|V|), so no probability is ever exactly zero and the evidence from other attributes can still matter.</p>' }
  ],
  long: [
    { q: 'Explain Bayesian classification in detail: Bayes theorem, the naive assumption, a complete worked example, the zero-frequency problem, and the strengths and limitations of the method.', a: '<p><b>Theorem.</b> P(C|X) = P(X|C)P(C)/P(X). The posterior is proportional to the likelihood times the prior; the evidence is a normalising constant common to all classes.</p><p><b>Naive assumption.</b> P(X|C) is replaced by the product of per-attribute conditional probabilities. This reduces estimation from an exponential joint distribution to one count per attribute value per class, which is why the method trains and scores in linear time.</p><p><b>Worked example.</b> With the 14-record buys_computer set and X = (youth, medium, yes, fair): priors 0.643 and 0.357; likelihoods for yes are 0.222, 0.444, 0.667, 0.667, giving 0.0282; for no they are 0.600, 0.400, 0.200, 0.400, giving 0.0069. Normalising gives P(yes|X) = 0.804 and P(no|X) = 0.196, so the prediction is yes.</p><p><b>Zero-frequency problem.</b> An unseen attribute-value/class combination gives a zero likelihood and forces the posterior to zero. Laplace smoothing replaces counts with (count+1)/(count(C)+|V|); in the loan example it changes a forced "no" into a computed comparison.</p><p><b>Strengths.</b> Fast, needs little data, handles many classes and many attributes, naturally probabilistic, and an excellent text baseline.</p><p><b>Limitations.</b> The independence assumption is usually false and makes probabilities overconfident; correlated attributes are double-counted; numeric attributes need discretisation or a Gaussian assumption; and the outputs require calibration before use as decision thresholds.</p>' }
  ]
},

{
  id: 'u3-rule', unit: 3, num: '3.4',
  title: 'Rule-Based Classification',
  subtopics: ['IF-THEN rules and their quality measures', 'Sequential covering', 'FOIL and RIPPER', 'Rule pruning and ordering'],
  summary: 'Learn a set of if-then rules that cover the training data — the most human-readable classifier family.',
  body: `
<h2 id="form">Rule form and quality</h2>
<div class="def"><span class="label">Form</span><p><code>IF (age = youth) AND (student = yes) THEN buys_computer = yes</code> — an antecedent (conjunction of conditions) and a consequent (a class).</p></div>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th>Definition</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Coverage</td><td>n<sub>covered</sub>/|D|</td><td>Fraction of all records that satisfy the antecedent</td></tr>
<tr><td>Accuracy</td><td>n<sub>correct</sub>/n<sub>covered</sub></td><td>Fraction of covered records that have the rule's class</td></tr>
<tr><td>Laplace accuracy</td><td>(n<sub>correct</sub> + 1)/(n<sub>covered</sub> + k)</td><td>Smoothed accuracy for small coverage; k is the number of classes</td></tr>
<tr><td>FOIL information</td><td>n<sub>correct</sub> × (log₂(n<sub>correct</sub>/n<sub>covered</sub>) − log₂(P/(P+N)))</td><td>Rewards accuracy above the prior; used to grow rules</td></tr>
</tbody></table></div>
<p>A rule is <b>ideal</b> when coverage and accuracy are both 1. In practice they trade off: adding a condition raises accuracy and lowers coverage. That trade-off is exactly the search problem a rule learner solves.</p>

<h2 id="covering">Sequential covering</h2>
<ol>
<li>Start with an empty rule set and the full training set.</li>
<li>Learn one rule: begin with an empty antecedent (covering everything) and add conditions one at a time, each chosen to maximise a quality measure such as FOIL information.</li>
<li>Stop when the rule is accurate enough (or covers too few records).</li>
<li>Remove the records the rule covers from the training set.</li>
<li>Repeat until the remaining records are below a threshold or all classes are covered.</li>
</ol>
<p>Then prune each rule: remove a condition if doing so does not reduce accuracy on a validation set. Pruning shortens rules and improves generalisation.</p>

<h2 id="worked">Worked growth of a rule</h2>
<p>Data: 14 records, 9 yes / 5 no. Start with the empty rule "IF true THEN yes", coverage 14/14, accuracy 9/14 = 0.643.</p>
<p>FOIL gain of adding a condition is largest when it isolates positives. Adding <code>age = youth</code>: covers 5 records, 2 correct → accuracy 0.400 — worse than the empty rule. Adding <code>age = middle_aged</code>: covers 4, all correct → accuracy 1.000, coverage 4/14. Adding <code>student = yes</code>: covers 7, 6 correct → 0.857, coverage 7/14.</p>
<p>So <code>IF age = middle_aged THEN yes</code> is the best single-condition rule. It is already 100% accurate, so it is emitted and its 4 records are removed. Remaining: 10 records, 5 yes / 5 no. Repeat: the best next rule is <code>IF student = yes THEN yes</code> (7 covered, 6 correct). Emitted; remove those 6 records. Remaining: 4 records, all no, so a default rule "ELSE no" completes the set.</p>
<div class="ans"><b>Resulting rule set.</b> R1: IF age = middle_aged THEN yes. R2: IF student = yes THEN yes. Default: no.</div>
<p><b>Note the conflict.</b> A record with age = youth and student = yes is covered by R2 → yes, which is correct. A record with age = middle_aged is covered by R1 only. But if two rules with different consequents both cover a record, the rule set is <b>conflicting</b> and needs an ordering or a voting scheme.</p>

<h2 id="conflict">Conflict resolution</h2>
<ul>
<li><b>Ordered rule sets (decision list):</b> rules are ranked by a quality measure and the first matching rule fires. Simple, but a rule's effect depends on the rules above it.</li>
<li><b>Unordered rule sets:</b> all matching rules vote; ties are broken by coverage, accuracy or class prior. More robust, but the "default class" must be defined.</li>
</ul>

<h2 id="algorithms">Algorithms</h2>
<div class="table-wrap"><table>
<thead><tr><th>Algorithm</th><th>Growth measure</th><th>Distinguishing feature</th></tr></thead>
<tbody>
<tr><td>OneR</td><td>Single attribute with lowest error</td><td>One rule per attribute value; a baseline</td></tr>
<tr><td>PRISM</td><td>Purity (accuracy = 1 target)</td><td>Grows rules to perfect accuracy, then removes covered positives</td></tr>
<tr><td>FOIL</td><td>FOIL information gain</td><td>Handles negative and positive examples separately; first-order logic version exists</td></tr>
<tr><td>RIPPER</td><td>FOIL gain with a stopping rule</td><td>Repeated incremental pruning; fast and accurate on large data</td></tr>
</tbody></table></div>

<h2 id="extract">Rules from trees</h2>
<p>Any decision tree converts to rules by tracing every root-to-leaf path: one rule per leaf, conditions being the path labels, consequent the leaf class. Trees and rule sets are therefore two representations of the same hypothesis space — but rule learners can produce rules a tree cannot, because they do not require the conditions to be tested in a fixed hierarchy.</p>

<div class="industry"><span class="label">Industry: compliance</span>A rule set is the only classifier format a compliance officer can read and sign off. "IF transaction &gt; ₹10 lakh AND country not in approved list AND hour outside 09:00–18:00 THEN flag" can be audited line by line; a 200-tree ensemble cannot.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Reporting a rule's accuracy without its coverage.</b> A rule covering two records at 100% accuracy is not knowledge.</li>
<li><b>Ignoring conflicts between rules.</b> Define the ordering or the voting scheme explicitly.</li>
<li><b>Never pruning.</b> Long antecedents fit noise.</li>
<li><b>Forgetting the default class.</b> Every rule set needs a fallback for records no rule covers.</li>
</ul>`,
  examples: [
    {
      title: 'Ranking three rules',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>Three rules cover 20, 5 and 2 records, of which 15, 5 and 2 are correct. Rank them by accuracy, Laplace accuracy (k = 2) and FOIL information, with class priors P = 9/14 and N = 5/14.</p>',
      solution: '<ol class="steps"><li><b>Accuracy:</b> R1 = 15/20 = 0.750; R2 = 5/5 = 1.000; R3 = 2/2 = 1.000.</li><li><b>Laplace (k = 2):</b> R1 = (15+1)/(20+2) = 0.727; R2 = (5+1)/(5+2) = 0.857; R3 = (2+1)/(2+2) = 0.750.</li><li><b>FOIL:</b> R1 = 15 × (log₂(0.750) − log₂(9/14)) = 15 × (−0.415 − (−0.637)) = 15 × 0.222 = 3.33. R2 = 5 × (log₂1 − (−0.637)) = 5 × 0.637 = 3.19. R3 = 2 × 0.637 = 1.27.</li><li><b>Rankings.</b> By accuracy: R2 = R3 &gt; R1. By Laplace: R2 &gt; R3 &gt; R1. By FOIL: R1 &gt; R2 &gt; R3.</li><li><b>Verification.</b> log₂0.75 = −0.415; log₂0.643 = −0.637; difference 0.222 ✓; 15 × 0.222 = 3.33 ✓.</li></ol><div class="ans"><b>Answer.</b> Raw accuracy favours the small perfect rules; Laplace discounts them; FOIL favours the broadly accurate rule because it weights by coverage.</div><p><b>Interpretation.</b> Which measure to use depends on the purpose: FOIL for growing rules (rewards coverage and lift over the prior), Laplace for ranking rules in a decision list, raw accuracy only as a sanity check.</p>'
    }
  ],
  mcq: [
    { q: 'The coverage of a rule is:', options: ['Fraction of covered records that are correct', 'Fraction of all records that satisfy the antecedent', 'The number of conditions', 'Its confidence in a decision list'], a: 1, exp: 'Coverage is |covered|/|D|; accuracy is |correct|/|covered|.', level: 'basic' },
    { q: 'Sequential covering removes records after learning each rule because:', options: ['They are noisy', 'The next rule should address the remaining uncovered records', 'It saves memory only', 'It increases accuracy on those records'], a: 1, exp: 'Removing covered records lets subsequent rules focus on what is still unexplained.', level: 1 },
    { q: 'A conflicting rule set is one where:', options: ['Two rules with different consequents cover the same record', 'No rule covers some record', 'Rules have too many conditions', 'Coverage is 1'], a: 0, exp: 'Conflict requires an ordering or a voting scheme to resolve.', level: 'intermediate' },
    { q: 'FOIL information gain rewards:', options: ['Coverage only', 'Accuracy above the class prior, weighted by the number of correct records', 'Short rules only', 'Rules with one condition'], a: 1, exp: 'It multiplies correct records by the log-ratio of rule accuracy to prior probability.', level: 'advanced' }
  ],
  short: [
    { q: 'Describe the sequential covering algorithm in four steps.', a: '<p>(1) Start with an empty rule set and the full training data. (2) Learn a single rule by starting from an empty antecedent and greedily adding the condition that most improves a quality measure (for example FOIL gain), stopping when accuracy is high enough. (3) Add the rule to the set and remove the positive records it covers. (4) Repeat until the remaining records are too few or all classes are covered, then add a default class for anything left uncovered. Pruning follows, removing conditions that do not improve validation accuracy.</p>' },
    { q: 'How do you obtain a rule set from a decision tree?', a: '<p>Trace every root-to-leaf path: the conditions along the path form the antecedent and the leaf\'s class is the consequent, giving one rule per leaf. Paths can then be simplified by dropping conditions that do not change the covered set — which is exactly rule pruning. This shows that trees and rule sets share a hypothesis space, though a rule learner can produce non-hierarchical combinations that no single tree expresses.</p>' }
  ],
  long: [
    { q: 'Explain rule-based classification: the form of a rule, the measures used to evaluate and grow rules, the sequential covering algorithm with a worked example, conflict resolution, and the advantages and disadvantages relative to decision trees.', a: '<p><b>Form.</b> IF antecedent THEN class, where the antecedent is a conjunction of conditions on attributes. Rules are read directly by humans and can be audited individually.</p><p><b>Measures.</b> Coverage = covered/|D|; accuracy = correct/covered; Laplace accuracy = (correct+1)/(covered+k) to penalise tiny rules; FOIL information = correct × (log₂(correct/covered) − log₂(P/(P+N))) to reward accuracy above the prior, weighted by coverage.</p><p><b>Sequential covering.</b> Learn one rule by adding conditions greedily to maximise the measure, stop at sufficient accuracy, remove the covered records, and repeat, finishing with a default class. Worked: on the 14-record buys_computer data, "IF age = middle_aged THEN yes" achieves accuracy 1.0 over 4 records and is emitted first; after removing them, "IF student = yes THEN yes" covers 7 with accuracy 0.857; the remaining 4 records are all "no", giving the default rule.</p><p><b>Conflicts.</b> Two rules with different consequents may cover one record. Ordered rule sets (decision lists) rank rules and fire the first match; unordered sets vote and break ties by coverage or accuracy. Both need a default class.</p><p><b>Comparison with trees.</b> Rules are at least as interpretable, allow non-hierarchical condition combinations, and can be pruned and edited individually, which matters when a domain expert must correct a model. Trees are faster to learn, give a single coherent structure, and are easier to validate statistically. In practice trees are often converted to rules for presentation.</p>' }
  ]
},

{
  id: 'u3-backprop', unit: 3, num: '3.5',
  title: 'Classification by Backpropagation',
  subtopics: ['Multilayer feed-forward networks', 'Sigmoid units and error computation', 'Weight update worked example', 'Issues: architecture, overfitting, local minima'],
  summary: 'Train a multilayer network by gradient descent: propagate the error backwards and adjust every weight in proportion to its contribution.',
  body: `
<h2 id="network">The network</h2>
<p>A multilayer feed-forward network has an input layer (one unit per attribute), one or more hidden layers, and an output layer (one unit per class, or one for binary). Each unit computes a weighted sum of its inputs and passes it through a non-linear activation — classically the sigmoid.</p>
<div class="formula"><span class="label">Unit computation</span><span class="fx">I_j = Σ_i w_ji · O_i + θ_j&nbsp;&nbsp;·&nbsp;&nbsp; O_j = 1/(1 + e^(−I_j))&nbsp;&nbsp;·&nbsp;&nbsp; O′_j = O_j(1 − O_j)</span></div>
<p>The derivative O(1−O) is what makes the sigmoid convenient: it is expressible in terms of the output already computed.</p>

<h2 id="algorithm">The algorithm</h2>
<ol>
<li><b>Initialise</b> weights and biases to small random values (not zero — symmetry would never break).</li>
<li><b>Propagate forward:</b> compute the output of every unit, layer by layer, for one training record.</li>
<li><b>Compute the error</b> at each output unit: Err<sub>j</sub> = O<sub>j</sub>(1−O<sub>j</sub>)(T<sub>j</sub> − O<sub>j</sub>), where T<sub>j</sub> is the target.</li>
<li><b>Propagate backwards:</b> for a hidden unit h, Err<sub>h</sub> = O<sub>h</sub>(1−O<sub>h</sub>) Σ<sub>j</sub> w<sub>jh</sub> Err<sub>j</sub>, using the weights <em>before</em> the update.</li>
<li><b>Update:</b> Δw<sub>ji</sub> = l · Err<sub>j</sub> · O<sub>i</sub>; w<sub>ji</sub> ← w<sub>ji</sub> + Δw<sub>ji</sub>. Likewise θ<sub>j</sub> ← θ<sub>j</sub> + l · Err<sub>j</sub>.</li>
<li><b>Repeat</b> for every training record (one epoch), for many epochs, until the total error or validation accuracy stops improving.</li>
</ol>
<p><b>l</b> is the learning rate. Too large and the error oscillates or diverges; too small and training is very slow. Typical values are 0.01–0.5, often reduced over time.</p>

<h2 id="worked">Complete worked example</h2>
<p>Network: 2 inputs, 2 hidden units, 1 output. Sigmoid activations, no bias (θ = 0) for arithmetic clarity, learning rate l = 0.9.</p>
<div class="table-wrap"><table>
<thead><tr><th>Weight</th><th>Initial value</th></tr></thead>
<tbody>
<tr><td>w(h1←x1), w(h1←x2)</td><td class="num">0.20, 0.40</td></tr>
<tr><td>w(h2←x1), w(h2←x2)</td><td class="num">−0.30, 0.50</td></tr>
<tr><td>w(o←h1), w(o←h2)</td><td class="num">0.60, −0.20</td></tr>
</tbody></table></div>
<p>Record: x = (1, 0), target T = 1.</p>
<h3>Forward pass</h3>
<ul>
<li>I<sub>h1</sub> = 0.20×1 + 0.40×0 = 0.20 → O<sub>h1</sub> = 1/(1+e<sup>−0.20</sup>) = 0.5498.</li>
<li>I<sub>h2</sub> = −0.30×1 + 0.50×0 = −0.30 → O<sub>h2</sub> = 1/(1+e<sup>0.30</sup>) = 0.4256.</li>
<li>I<sub>o</sub> = 0.60×0.5498 + (−0.20)×0.4256 = 0.3299 − 0.0851 = 0.2448 → O<sub>o</sub> = 1/(1+e<sup>−0.2448</sup>) = 0.5609.</li>
</ul>
<h3>Output error</h3>
<p>Err<sub>o</sub> = O<sub>o</sub>(1−O<sub>o</sub>)(T − O<sub>o</sub>) = 0.5609 × 0.4391 × (1 − 0.5609) = 0.2463 × 0.4391 = <b>0.1082</b>.</p>
<h3>Update the output weights</h3>
<ul>
<li>Δw(o←h1) = 0.9 × 0.1082 × 0.5498 = 0.0535 → w = 0.6535.</li>
<li>Δw(o←h2) = 0.9 × 0.1082 × 0.4256 = 0.0414 → w = −0.1586.</li>
</ul>
<h3>Hidden errors (using the pre-update weights 0.60 and −0.20)</h3>
<ul>
<li>Err<sub>h1</sub> = 0.5498 × 0.4502 × (0.1082 × 0.60) = 0.2475 × 0.0649 = 0.01607.</li>
<li>Err<sub>h2</sub> = 0.4256 × 0.5744 × (0.1082 × (−0.20)) = 0.2444 × (−0.02164) = −0.00529.</li>
</ul>
<h3>Update the hidden weights</h3>
<ul>
<li>Δw(h1←x1) = 0.9 × 0.01607 × 1 = 0.01446 → 0.2145. Δw(h1←x2) = 0.9 × 0.01607 × 0 = 0 (no change, since x2 = 0).</li>
<li>Δw(h2←x1) = 0.9 × (−0.00529) × 1 = −0.00476 → −0.3048. Δw(h2←x2) = 0.</li>
</ul>
<div class="ans"><b>Result after one record.</b> O<sub>o</sub> rose from 0.5609 toward the target 1, and the error 0.1082 will shrink on the next pass. Repeat over all records and epochs.</div>
<p><b>Why weights on a zero input do not change:</b> Δw = l·Err·O<sub>i</sub>, and O<sub>i</sub> = x<sub>i</sub> = 0 for that connection. A record with x2 = 0 therefore teaches the network nothing about x2 — which is why training data must exercise every input.</p>

<h2 id="issues">Issues in backpropagation design</h2>
<div class="table-wrap"><table>
<thead><tr><th>Decision</th><th>Effect</th><th>Practical guidance</th></tr></thead>
<tbody>
<tr><td>Number of hidden layers</td><td>More layers can represent more complex functions</td><td>One hidden layer suffices for most tabular problems; deep networks for images and sequences</td></tr>
<tr><td>Units per hidden layer</td><td>Capacity</td><td>Start small, grow until validation error stops improving</td></tr>
<tr><td>Learning rate</td><td>Convergence speed and stability</td><td>0.01–0.5; use momentum or adaptive optimisers for deep nets</td></tr>
<tr><td>Epochs</td><td>Fit vs overfit</td><td>Early stopping on validation error</td></tr>
<tr><td>Activation</td><td>Gradient flow</td><td>Sigmoid historically; ReLU in modern deep networks to avoid vanishing gradients</td></tr>
<tr><td>Output encoding</td><td>Multi-class</td><td>One unit per class with softmax, or k−1 units for k classes</td></tr>
</tbody></table></div>
<h3>Known difficulties</h3>
<ul>
<li><b>Local minima and plateaus</b> — gradient descent can stall; multiple random restarts and momentum help.</li>
<li><b>Overfitting</b> — networks have many parameters; regularisation, dropout and early stopping are essential.</li>
<li><b>Slow training</b> — many epochs over many records; sensitive to scaling, so normalise inputs.</li>
<li><b>Black box</b> — no direct interpretation; feature-importance approximations are contested.</li>
<li><b>Vanishing gradient</b> — with sigmoid units, error signals shrink layer by layer.</li>
</ul>

<h2 id="code">Backpropagation in Python</h2>
<pre><code>from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

model = make_pipeline(
    StandardScaler(),
    MLPClassifier(hidden_layer_sizes=(16,), activation='relu', solver='adam',
                  alpha=1e-4, max_iter=500, early_stopping=True, random_state=42)
)
model.fit(X_train, y_train)
print('test accuracy', model.score(X_test, y_test))</code></pre>
<p><b>Notes.</b> <code>StandardScaler</code> is inside the pipeline so it is fitted on training data only; <code>alpha</code> is L2 regularisation; <code>early_stopping</code> holds out a validation slice to stop when it stops improving. Modern practice uses ReLU and Adam rather than raw sigmoid and plain gradient descent, but the chain rule being applied is exactly the one in the worked example.</p>

<div class="industry"><span class="label">Industry</span>A credit-card fraud model is a deep network over 200 transaction features, retrained nightly. It wins on accuracy but cannot be explained, so the bank pairs it with a rule-based layer that blocks obvious cases and a review queue for the rest — an ensemble of a black box and a transparent rule set, chosen for different reasons.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Initialising all weights to zero.</b> All hidden units stay identical; the network cannot learn.</li>
<li><b>Forgetting to scale inputs.</b> Large-magnitude attributes saturate the sigmoid and kill the gradient.</li>
<li><b>Updating hidden weights with post-update output weights.</b> Use the weights in force when the error was computed.</li>
<li><b>Training until the training error is zero.</b> That is memorisation; stop on validation error.</li>
</ul>`,
  examples: [
    {
      title: 'One forward pass and error term',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>A single sigmoid output unit has weights w1 = 0.5, w2 = −0.4, bias θ = 0.1, inputs (1, 1), target T = 0, learning rate 0.5. Compute the output, the error term and the updated weights.</p>',
      solution: '<ol class="steps"><li><b>Weighted sum.</b> I = 0.5×1 + (−0.4)×1 + 0.1 = 0.2.</li><li><b>Output.</b> O = 1/(1+e<sup>−0.2</sup>) = 0.5498.</li><li><b>Error term.</b> Err = O(1−O)(T−O) = 0.5498 × 0.4502 × (0 − 0.5498) = 0.2475 × (−0.5498) = −0.1361.</li><li><b>Updates.</b> Δw1 = 0.5 × (−0.1361) × 1 = −0.0680 → w1 = 0.4320. Δw2 = −0.0680 → w2 = −0.4680. Δθ = 0.5 × (−0.1361) × 1 = −0.0680 → θ = 0.0320.</li><li><b>Verification.</b> The new sum = 0.4320 − 0.4680 + 0.0320 = −0.0040, giving O = 0.4990 — closer to the target 0 than 0.5498 ✓.</li></ol><div class="ans"><b>Answer.</b> O = 0.5498, Err = −0.1361, new weights (0.4320, −0.4680) with bias 0.0320, giving O = 0.4990.</div><p><b>Interpretation.</b> The negative error reduces weights on positive inputs, which is the mechanism by which the network moves its output toward the target.</p>'
    }
  ],
  mcq: [
    { q: 'The derivative of the sigmoid O = 1/(1+e^−I) with respect to I is:', options: ['O', 'O(1−O)', '1−O', 'O²'], a: 1, exp: 'dO/dI = O(1−O), which is why the error term uses the output already computed.', level: 'basic' },
    { q: 'Weights must not be initialised to zero because:', options: ['The network would be too large', 'All hidden units would remain identical, so symmetry never breaks', 'The sigmoid would overflow', 'The error would be negative'], a: 1, exp: 'Identical units receive identical gradients and never differentiate.', level: 'intermediate' },
    { q: 'Hidden-unit errors are computed using:', options: ['The updated output weights', 'The output weights in force when the error was computed', 'Only the target value', 'A random subset of weights'], a: 1, exp: 'Backpropagation propagates through the weights that produced the output.', level: 'advanced' },
    { q: 'Early stopping addresses:', options: ['Local minima', 'Overfitting', 'Vanishing gradients', 'Slow forward passes'], a: 1, exp: 'Training stops when validation error starts rising, before the network memorises.', level: 'intermediate' }
  ],
  short: [
    { q: 'Write the backpropagation update rules for an output unit and a hidden unit, defining each symbol.', a: '<p>Output unit j: Err<sub>j</sub> = O<sub>j</sub>(1−O<sub>j</sub>)(T<sub>j</sub>−O<sub>j</sub>), Δw<sub>ji</sub> = l·Err<sub>j</sub>·O<sub>i</sub>. Hidden unit h: Err<sub>h</sub> = O<sub>h</sub>(1−O<sub>h</sub>)Σ<sub>j</sub> w<sub>jh</sub>Err<sub>j</sub>. Here O is a unit output, T the target, l the learning rate, w<sub>ji</sub> the weight from unit i to unit j, and the sum runs over the units j that h feeds. Weights are then updated as w ← w + Δw, including biases with O<sub>i</sub> = 1.</p>' },
    { q: 'Why must inputs be normalised before training a neural network?', a: '<p>Because the sigmoid saturates: a weighted sum of large-magnitude inputs pushes the unit into a region where O is nearly 0 or 1, the derivative O(1−O) is nearly 0, and the gradient — and therefore learning — vanishes. Normalising inputs keeps weighted sums in the responsive middle range, makes the learning rate meaningful across attributes, and speeds convergence.</p>' }
  ],
  long: [
    { q: 'Explain classification by backpropagation: the network structure, the forward and backward passes with formulas, a worked numerical example, and the design issues and limitations of the method.', a: '<p><b>Structure.</b> A multilayer feed-forward network with an input layer (one unit per attribute), one or more hidden layers and an output layer (one unit per class). Each unit computes I<sub>j</sub> = Σw<sub>ji</sub>O<sub>i</sub> + θ<sub>j</sub> and O<sub>j</sub> = 1/(1+e<sup>−I<sub>j</sub></sup>).</p><p><b>Forward pass.</b> Compute outputs layer by layer for a training record. <b>Output error.</b> Err<sub>j</sub> = O<sub>j</sub>(1−O<sub>j</sub>)(T<sub>j</sub>−O<sub>j</sub>). <b>Backward pass.</b> Err<sub>h</sub> = O<sub>h</sub>(1−O<sub>h</sub>)Σw<sub>jh</sub>Err<sub>j</sub> using pre-update weights. <b>Update.</b> Δw<sub>ji</sub> = l·Err<sub>j</sub>·O<sub>i</sub>.</p><p><b>Worked example.</b> With inputs (1,0), hidden weights (0.20, 0.40) and (−0.30, 0.50), output weights (0.60, −0.20) and l = 0.9: hidden outputs are 0.5498 and 0.4256; the output is 0.5609; Err<sub>o</sub> = 0.1082; output weights become 0.6535 and −0.1586; hidden errors are 0.01607 and −0.00529; hidden weights become 0.2145 and −0.3048. Connections fed by a zero input do not change, since Δw ∝ O<sub>i</sub>.</p><p><b>Design issues.</b> Number of hidden layers and units (capacity), learning rate (stability), epochs (early stopping), activation choice (sigmoid historically, ReLU to avoid vanishing gradients), and output encoding for multi-class problems.</p><p><b>Limitations.</b> Local minima, slow training, sensitivity to scaling, overfitting with many parameters, and no interpretability. Modern practice adds momentum or adaptive optimisers, regularisation and dropout, but the mechanism is unchanged.</p>' }
  ]
},

{
  id: 'u3-svm', unit: 3, num: '3.6',
  title: 'Support Vector Machines',
  subtopics: ['Maximum-margin hyperplane', 'Support vectors and soft margins', 'Kernel functions', 'Multi-class and practical issues'],
  summary: 'Find the separating hyperplane with the widest margin. Kernels extend it to non-linear boundaries; support vectors make it compact.',
  body: `
<h2 id="idea">The idea</h2>
<p>Many hyperplanes can separate two linearly separable classes. The SVM picks the one with the <b>maximum margin</b> — the largest distance to the nearest point of either class — because that choice is the most robust to noise and to unseen data.</p>
<div class="formula"><span class="label">Hyperplane and margin</span><span class="fx">w · x + b = 0&nbsp;&nbsp;·&nbsp;&nbsp; margin = 2/‖w‖&nbsp;&nbsp;·&nbsp;&nbsp; maximise margin ⟺ minimise ½‖w‖²</span></div>
<p>Constraints: w·x<sub>i</sub> + b ≥ +1 for positive records and ≤ −1 for negative ones. The records exactly on the margin (where equality holds) are the <b>support vectors</b>; every other record is irrelevant to the solution. This sparsity is the method's practical advantage.</p>
<div class="note"><span class="label">Worked margin</span>For w = (1,1), ‖w‖ = √2 = 1.414, so the margin is 2/1.414 = 1.414. Doubling w to (2,2) doubles ‖w‖ and halves the margin — which is why the objective minimises ‖w‖, not maximises it directly.</div>

<h2 id="soft">Soft margins and the C parameter</h2>
<p>Real data overlaps. The soft-margin formulation allows violations with slack variables ξ<sub>i</sub> ≥ 0, penalised by C:</p>
<div class="formula"><span class="fx">minimise ½‖w‖² + C Σ ξ_i&nbsp;&nbsp;subject to&nbsp;&nbsp;y_i(w·x_i + b) ≥ 1 − ξ_i</span></div>
<ul>
<li><b>Small C</b> — wide margin, more violations tolerated, smoother boundary, higher bias.</li>
<li><b>Large C</b> — narrow margin, few violations, boundary hugs the data, higher variance.</li>
</ul>
<p>C is the primary hyperparameter and must be tuned by cross-validation.</p>

<h2 id="kernel">Kernels: the non-linear extension</h2>
<p>Map the data into a higher-dimensional space where a linear boundary exists, without ever computing the mapping explicitly — the kernel trick computes only inner products.</p>
<div class="table-wrap"><table>
<thead><tr><th>Kernel</th><th>Function</th><th>Use when</th></tr></thead>
<tbody>
<tr><td>Linear</td><td>K(x,z) = x·z</td><td>Many features, text, linearly separable-ish data</td></tr>
<tr><td>Polynomial</td><td>K(x,z) = (x·z + 1)^d</td><td>Feature interactions of degree d</td></tr>
<tr><td>Gaussian RBF</td><td>K(x,z) = exp(−‖x−z‖²/(2σ²))</td><td>Default for non-linear, moderate-size data</td></tr>
<tr><td>Sigmoid</td><td>K(x,z) = tanh(κx·z + θ)</td><td>Rarely; not always a valid kernel</td></tr>
</tbody></table></div>
<p><b>The XOR example.</b> Points (0,0) and (1,1) are class −, and (0,1) and (1,0) are class +. No straight line separates them. Map to (x₁, x₂, x₁x₂): the positives get x₁x₂ = 0 and the negatives get 0 and 1 — still not separable. Use (x₁, x₂, (x₁−x₂)²): positives give 1 and negatives give 0 and 0, so the plane (x₁−x₂)² = 0.5 separates them. This is the standard demonstration that a kernel can make a non-separable problem separable.</p>

<h2 id="multi">Multi-class</h2>
<p>SVMs are binary. Two standard reductions:</p>
<ul>
<li><b>One-versus-rest (one-versus-all):</b> k binary classifiers, each separating one class from the rest; predict the class with the largest decision value. k models.</li>
<li><b>One-versus-one:</b> k(k−1)/2 pairwise classifiers with a voting scheme. More models, but each is trained on less data; often faster and more accurate in practice.</li>
</ul>

<h2 id="proscons">Strengths and limitations</h2>
<div class="grid g2">
<div class="card card-pad"><h4 style="margin-top:0">Strengths</h4><ul style="margin-bottom:0"><li>Effective in high-dimensional spaces</li><li>Uses only support vectors, so memory is modest</li><li>Kernels handle non-linear boundaries</li><li>Strong theoretical grounding (margin bounds)</li><li>Robust when the number of features exceeds the number of samples</li></ul></div>
<div class="card card-pad"><h4 style="margin-top:0">Limitations</h4><ul style="margin-bottom:0"><li>Slow to train on very large n (kernel matrix is n×n)</li><li>Requires scaling and careful C / kernel tuning</li><li>No native probability output (Platt scaling needed)</li><li>Not interpretable</li><li>Binary by design; multi-class needs reductions</li></ul></div>
</div>

<h2 id="code">SVM in Python</h2>
<pre><code>from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import GridSearchCV

pipe = make_pipeline(StandardScaler(), SVC(kernel='rbf', probability=True, random_state=42))
grid = {'svc__C': [0.1, 1, 10], 'svc__gamma': ['scale', 0.01, 0.1]}
search = GridSearchCV(pipe, grid, cv=5, scoring='f1').fit(X_train, y_train)
print(search.best_params_, search.best_score_)</code></pre>
<p><b>Notes.</b> Scaling inside the pipeline prevents leakage; <code>gamma</code> controls the RBF width (large gamma = narrow influence = complex boundary); <code>probability=True</code> enables Platt scaling so that <code>predict_proba</code> is available.</p>

<div class="industry"><span class="label">Industry: text classification</span>For support-ticket routing with 50,000 TF-IDF features and 8,000 labelled tickets, a linear SVM trains in seconds and often matches a deep model — the classic case where the number of features exceeds the number of samples and the margin approach is at its strongest.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Not scaling features.</b> The margin and the kernel both depend on distances.</li>
<li><b>Setting C very large "for accuracy".</b> It overfits the boundary to noise.</li>
<li><b>Using an RBF kernel on data with many features and few samples without tuning gamma.</b> The model either overfits or predicts one class.</li>
<li><b>Reading SVM coefficients as feature importance.</b> Only valid for the linear kernel, and only approximately.</li>
</ul>`,
  examples: [
    {
      title: 'Margin and support vectors for a simple 2-D case',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Positive points (1,1) and (2,2); negative points (−1,−1) and (−2,−2). Find a separating hyperplane, the margin, and identify the support vectors.</p>',
      solution: '<ol class="steps"><li><b>Geometry.</b> The points lie on the line y = x; positives on the positive side, negatives on the negative side.</li><li><b>Candidate hyperplane.</b> By symmetry, the boundary is perpendicular to y = x and passes through the origin: x₁ + x₂ = 0, i.e. w = (1,1), b = 0.</li><li><b>Decision values.</b> (1,1): 1+1 = 2; (2,2): 4; (−1,−1): −2; (−2,−2): −4.</li><li><b>Normalised so that the closest points satisfy ±1.</b> Divide by 2: w = (0.5, 0.5), giving values 1, 2, −1, −2.</li><li><b>Support vectors.</b> The points with value exactly ±1: (1,1) and (−1,−1).</li><li><b>Margin.</b> ‖w‖ = √(0.25+0.25) = 0.7071, so margin = 2/0.7071 = 2.828. Direct check: the distance between (1,1) and (−1,−1) is √8 = 2.828 ✓.</li><li><b>Verification.</b> Points (2,2) and (−2,−2) lie outside the margin and would not change the solution if removed — that is what "support vectors determine the boundary" means.</li></ol><div class="ans"><b>Answer.</b> Hyperplane x₁ + x₂ = 0 with scaled w = (0.5,0.5); margin 2.828; support vectors (1,1) and (−1,−1).</div><p><b>Interpretation.</b> If a new point at (1.5, 0.5) were added, the boundary would rotate to accommodate it only if it became a support vector — a useful way to reason about SVM stability.</p>'
    }
  ],
  mcq: [
    { q: 'The SVM objective in the linearly separable case is to:', options: ['Minimise the number of support vectors', 'Maximise the margin, equivalently minimise ½‖w‖²', 'Maximise the number of features', 'Minimise the number of classes'], a: 1, exp: 'Maximising 2/‖w‖ is the same as minimising ‖w‖².', level: 'basic' },
    { q: 'Support vectors are:', options: ['All training points', 'The points lying on the margin boundary', 'The misclassified points only', 'The class centroids'], a: 1, exp: 'They satisfy the equality constraint and alone determine the hyperplane.', level: 'basic' },
    { q: 'Increasing C in a soft-margin SVM:', options: ['Widens the margin', 'Penalises violations more, narrowing the margin', 'Removes the need for a kernel', 'Reduces the number of features'], a: 1, exp: 'Large C tolerates fewer violations, so the boundary hugs the data and the margin narrows.', level: 'intermediate' },
    { q: 'A kernel function allows an SVM to:', options: ['Train without data', 'Operate in a higher-dimensional space without explicit mapping', 'Handle only two classes', 'Avoid regularisation'], a: 1, exp: 'The kernel computes inner products in the mapped space, enabling non-linear boundaries.', level: 'intermediate' }
  ],
  short: [
    { q: 'What is the margin and why is maximising it desirable?', a: '<p>The margin is the distance between the separating hyperplane and the nearest training point of either class, equal to 2/‖w‖. Maximising it gives the classifier the largest possible buffer against noise and against unseen points near the boundary; statistical learning theory bounds generalisation error in terms of margin size, so a wide margin is expected to generalise better than an arbitrary narrow one.</p>' },
    { q: 'How are multi-class problems handled by SVMs?', a: '<p>SVMs are inherently binary. One-versus-rest trains k classifiers, each separating one class from all others, and predicts the class with the highest decision value. One-versus-one trains k(k−1)/2 pairwise classifiers and decides by majority vote. One-versus-one often trains faster because each classifier sees only two classes, at the cost of more models to store.</p>' }
  ],
  long: [
    { q: 'Explain support vector machines: the maximum-margin principle, soft margins, kernels, multi-class handling, and the strengths and weaknesses of the method.', a: '<p><b>Principle.</b> Among all hyperplanes separating two classes, the SVM selects the one with the maximum margin 2/‖w‖, found by minimising ½‖w‖² subject to y<sub>i</sub>(w·x<sub>i</sub>+b) ≥ 1. Only the points on the margin — the support vectors — determine the solution, so the model is compact and stable.</p><p><b>Soft margin.</b> Overlapping data is handled by slack variables ξ<sub>i</sub> ≥ 0 penalised by C: minimise ½‖w‖² + CΣξ<sub>i</sub>. Small C tolerates more violations and gives a smoother, wider-margin boundary; large C fits the data closely and risks overfitting. C is tuned by cross-validation.</p><p><b>Kernels.</b> Non-linear boundaries are obtained by replacing inner products with a kernel function — polynomial, Gaussian RBF, or sigmoid — which implicitly maps data into a higher-dimensional space. The XOR problem, not linearly separable in two dimensions, becomes separable under a mapping such as (x₁−x₂)².</p><p><b>Multi-class.</b> One-versus-rest (k classifiers) or one-versus-one (k(k−1)/2 classifiers with voting).</p><p><b>Example.</b> For positives (1,1), (2,2) and negatives (−1,−1), (−2,−2), the hyperplane x₁+x₂ = 0 with w = (0.5,0.5) gives decision values ±1 for the nearest points, so the support vectors are (1,1) and (−1,−1) and the margin is 2/0.7071 = 2.828.</p><p><b>Strengths.</b> Effective in high dimensions, memory-efficient because only support vectors matter, strong theoretical basis, good when features exceed samples. <b>Weaknesses.</b> Training cost grows with n², scaling and tuning are essential, probabilities need Platt scaling, and the model is not interpretable.</p>' }
  ]
},

{
  id: 'u3-assoc-lazy', unit: 3, num: '3.7',
  title: 'Associative Classification and Lazy Learners',
  subtopics: ['Associative classification and CBA', 'Instance-based learning', 'k-NN: algorithm and choices', 'Curse of dimensionality'],
  summary: 'Two ways to classify without an explicit tree or equation: mine rules and use the best ones, or store the data and decide at prediction time.',
  body: `
<h2 id="assoc">Associative classification</h2>
<p>Associative classification mines association rules whose consequent is the class label, then uses them as a classifier. The method (CBA — Classification Based on Associations) has three steps:</p>
<ol>
<li><b>Mine</b> all rules of the form <code>cond-set ⇒ class</code> at a low minimum support and high confidence.</li>
<li><b>Rank</b> the rules by confidence, then by support, then by the number of conditions (fewer conditions first for equal quality).</li>
<li><b>Predict</b> with the first rule that matches the record, or by voting among the top-k matching rules.</li>
</ol>
<p><b>Why it can beat a tree.</b> A tree forces every condition to be tested in a fixed hierarchical order and partitions the data into disjoint regions. Association rules may overlap and may use any combination of conditions, so they can capture patterns a single tree cannot express — for example a rule about high-income youth that cuts across the age and income branches.</p>
<p><b>Cost.</b> Rule mining at low support is expensive, and the rule set is much larger than a tree, which hurts interpretability and scoring time.</p>

<h2 id="lazy">Lazy versus eager learning</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Eager learner</th><th>Lazy learner</th></tr></thead>
<tbody>
<tr><td>When work happens</td><td>Training</td><td>Prediction</td></tr>
<tr><td>What is stored</td><td>A model (tree, weights, rules)</td><td>The training data itself</td></tr>
<tr><td>Prediction cost</td><td>Low</td><td>High (compare with many records)</td></tr>
<tr><td>Adapts to new data</td><td>Requires retraining</td><td>Immediately, by adding the record</td></tr>
<tr><td>Interpretability</td><td>Usually a model you can read</td><td>A neighbourhood you can inspect</td></tr>
<tr><td>Examples</td><td>Decision tree, naive Bayes, SVM</td><td>k-NN, case-based reasoning</td></tr>
</tbody></table></div>

<h2 id="knn">k-nearest neighbours</h2>
<p>Store all training records. To classify a new record x, compute the distance to every stored record, take the k nearest, and take the majority class (or the distance-weighted vote).</p>
<div class="formula"><span class="fx">d(x, x_i) = √Σ_j (x_j − x_ij)²&nbsp;&nbsp;·&nbsp;&nbsp; ŷ = mode{ y_i : x_i ∈ N_k(x) }</span></div>
<h3>Choices that determine performance</h3>
<div class="table-wrap"><table>
<thead><tr><th>Choice</th><th>Effect</th><th>Guidance</th></tr></thead>
<tbody>
<tr><td>k</td><td>Small k → low bias, high variance (noisy boundary); large k → smooth boundary, may blur classes</td><td>Odd k to avoid ties; tune by cross-validation; typical 3–15</td></tr>
<tr><td>Distance metric</td><td>Euclidean, Manhattan, cosine, Minkowski</td><td>Match the data: cosine for text, Euclidean for scaled numeric</td></tr>
<tr><td>Weighting</td><td>Uniform vs 1/distance</td><td>Weighting helps when close neighbours are much more informative</td></tr>
<tr><td>Scaling</td><td>Essential</td><td>Normalise so no attribute dominates</td></tr>
<tr><td>Attribute selection</td><td>Important</td><td>Irrelevant attributes add noise to every distance</td></tr>
</tbody></table></div>

<h2 id="curse">The curse of dimensionality</h2>
<p>As the number of dimensions grows, distances between points concentrate: the ratio of the nearest to the farthest distance tends to 1, so "nearest" loses meaning. Consequences: k-NN degrades, and any distance-based method needs either fewer dimensions (selection, PCA) or a metric suited to the data.</p>
<p><b>Illustration.</b> In 2-D, the farthest of 1,000 random points in a unit square is about 1.4 and the nearest about 0.03 — a ratio near 47. In 20-D the same 1,000 points give nearest ≈ 0.6 and farthest ≈ 1.9 — a ratio near 3. The neighbourhood has become almost the whole space.</p>

<h2 id="worked">Worked k-NN example</h2>
<p>Training points (scaled 0–10): P1(1,2) A; P2(2,3) A; P3(3,3) A; P4(6,6) B; P5(7,5) B; P6(8,6) B. Query Q(4,4), k = 3.</p>
<div class="table-wrap"><table>
<thead><tr><th>Point</th><th>Class</th><th class="num">Distance to Q</th><th>Rank</th></tr></thead>
<tbody>
<tr><td>P1(1,2)</td><td>A</td><td class="num">3.606</td><td>5</td></tr>
<tr><td>P2(2,3)</td><td>A</td><td class="num">2.236</td><td>2</td></tr>
<tr><td>P3(3,3)</td><td>A</td><td class="num">1.414</td><td>1</td></tr>
<tr><td>P4(6,6)</td><td>B</td><td class="num">2.828</td><td>3</td></tr>
<tr><td>P5(7,5)</td><td>B</td><td class="num">3.162</td><td>4</td></tr>
<tr><td>P6(8,6)</td><td>B</td><td class="num">4.472</td><td>6</td></tr>
</tbody></table></div>
<p>k = 3 → neighbours P3 (A), P2 (A), P5 (B) → votes A = 2, B = 1 → predict <b>A</b>. With distance weighting (1/d): A = 1/1.414 + 1/2.236 = 0.707 + 0.447 = 1.154; B = 1/3.162 = 0.316 → still A, with a larger margin.</p>
<p>With k = 5 the neighbourhood adds P4 (B) and P1 (A): A = 3, B = 2 → still A. With k = 1 the answer is A (P3). This is why k must be chosen deliberately: at k = 5, 4 or 6 the vote could flip with a small change in the data.</p>

<div class="industry"><span class="label">Industry: recommendation</span>Item-based collaborative filtering is k-NN with cosine similarity over purchase vectors: "users who bought this also bought" is a nearest-neighbour query. The curse of dimensionality is handled by keeping only items with enough co-occurrences, which is attribute selection by another name.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Even k without a tie-break.</b> Two classes can receive equal votes.</li>
<li><b>Not scaling.</b> The largest-range attribute dominates every distance.</li>
<li><b>Using k-NN on millions of records in a real-time path.</b> Prediction cost is O(n·d) per record.</li>
<li><b>Assuming associative classification is always better than a tree.</b> It is more expressive and far more expensive.</li>
</ul>`,
  lab: 'knn',
  examples: [
    {
      title: 'Effect of k on the decision',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>Using the six points above and Q(4,4), determine the prediction for k = 1, 3 and 5, and state which k you would choose and why.</p>',
      solution: '<ol class="steps"><li><b>Ranked neighbours (ascending):</b> P3 1.414 (A), P2 2.236 (A), P4 2.828 (B), P5 3.162 (B), P1 3.606 (A), P6 4.472 (B).</li><li><b>k = 1:</b> P3 → A.</li><li><b>k = 3:</b> P3, P2, P4 → A = 2, B = 1 → A.</li><li><b>k = 5:</b> add P5 (B) and P1 (A) → A = 3, B = 2 → A.</li><li><b>Choice.</b> All three agree, so the decision is stable here. Choose k = 3: it is odd (no ties), large enough to resist a single noisy point, and small enough to keep the boundary local. Validate with cross-validation rather than by inspection.</li><li><b>Verification.</b> Distances: √((4−6)²+(4−6)²) = √8 = 2.828 ✓; √((4−7)²+(4−5)²) = √10 = 3.162 ✓.</li></ol><div class="ans"><b>Answer.</b> A for all three values of k; k = 3 is the sensible default.</div><p><b>Interpretation.</b> P4 and P5 are close in distance (2.828 and 3.162) but on opposite sides of the k boundary at k = 3, which is exactly where hand-computed k-NN answers usually go wrong — always re-sort the distances before ranking.</p>'
    }
  ],
  mcq: [
    { q: 'A lazy learner does most of its work at:', options: ['Training time', 'Prediction time', 'Data collection time', 'Feature selection time'], a: 1, exp: 'It stores the data and computes at prediction; training is essentially free.', level: 'basic' },
    { q: 'In associative classification, rules are typically ranked by:', options: ['Alphabetical order of the consequent', 'Confidence, then support, then number of conditions', 'Length only', 'Random order'], a: 1, exp: 'CBA ranks by confidence, then support, with shorter rules preferred for equal quality.', level: 'intermediate' },
    { q: 'The curse of dimensionality affects k-NN because:', options: ['Distances concentrate so nearest neighbours are not meaningfully nearer', 'The data becomes categorical', 'k becomes invalid', 'The class labels disappear'], a: 0, exp: 'In high dimensions nearest and farthest distances converge, destroying locality.', level: 'intermediate' },
    { q: 'A large k in k-NN tends to:', options: ['Increase variance', 'Smooth the decision boundary and increase bias', 'Eliminate the need for scaling', 'Always improve accuracy'], a: 1, exp: 'A larger neighbourhood averages over more points, smoothing the boundary.', level: 'basic' }
  ],
  short: [
    { q: 'Why can associative classification outperform a decision tree on the same data?', a: '<p>Because a tree partitions the data into disjoint regions and forces conditions into a fixed hierarchy, whereas association rules may overlap and may combine any attributes. A pattern such as "high income AND youth ⇒ buys" can be captured by a rule even when the tree has already split on age at the root and on income lower down. The cost is a much larger rule set, expensive mining at low support, and slower scoring.</p>' },
    { q: 'State four decisions that must be made when using k-NN.', a: '<p>(1) <b>k</b> — odd to avoid ties, tuned by cross-validation. (2) <b>Distance metric</b> — Euclidean for scaled numeric data, cosine for text, and so on. (3) <b>Weighting</b> — uniform vote or inverse-distance weighting. (4) <b>Scaling and attribute selection</b> — attributes must be normalised and irrelevant ones removed, or distances become meaningless.</p>' }
  ],
  long: [
    { q: 'Explain associative classification and lazy learning. Describe the k-NN algorithm in detail with a worked example, the choices that affect its performance, and the curse of dimensionality.', a: '<p><b>Associative classification.</b> Mine rules of the form cond-set ⇒ class at low support and high confidence, rank them by confidence, support and brevity, and classify with the highest-ranked matching rule or by voting. It is more expressive than a tree because rules may overlap and cross hierarchical splits, at the cost of expensive mining and a large rule set.</p><p><b>Lazy learning.</b> No model is built during training; the data is stored and all computation happens at prediction time. Advantages: immediate adaptation to new data and a locally interpretable explanation (the neighbourhood). Disadvantages: slow prediction and high memory.</p><p><b>k-NN.</b> Compute the distance from the query to every training record, take the k nearest, and take the majority class, optionally weighted by 1/distance. In the worked example with six points and Q(4,4), the ranked distances are 1.414 (A), 2.236 (A), 2.828 (B), 3.162 (B), 3.606 (A), 4.472 (B); k = 3 gives A by 2 votes to 1, and k = 5 also gives A by 3 to 2.</p><p><b>Choices.</b> k (bias–variance trade-off, odd to avoid ties), distance metric, weighting scheme, scaling, and attribute selection.</p><p><b>Curse of dimensionality.</b> In high dimensions distances concentrate — nearest and farthest become comparable — so the neighbourhood is no longer local. Remedies: attribute selection, PCA, or a metric adapted to the data; alternatively use a model-based method rather than an instance-based one.</p>' }
  ]
},

{
  id: 'u3-other', unit: 3, num: '3.8',
  title: 'Other Classification Methods',
  subtopics: ['Logistic regression', 'Case-based reasoning', 'Genetic algorithms', 'Rough sets and fuzzy sets', 'Random forests and gradient boosting'],
  summary: 'The remaining members of the classifier family: statistical, instance-based, evolutionary and soft-computing approaches.',
  body: `
<h2 id="logistic">Logistic regression</h2>
<p>A linear model whose output is squashed into [0,1] by the logistic function, giving a probability of class membership:</p>
<div class="formula"><span class="fx">P(y=1 | x) = 1 / (1 + e^(−(β₀ + β₁x₁ + … + β_d x_d)))</span></div>
<p>Coefficients are estimated by maximum likelihood; each β<sub>i</sub> is the change in the log-odds per unit change in x<sub>i</sub>, which makes the model interpretable and auditable — the reason it dominates credit scorecards. The decision boundary is linear; interactions and non-linearity must be added as constructed features.</p>

<h2 id="cbr">Case-based reasoning</h2>
<p>Store solved cases; to solve a new problem, retrieve the most similar cases, adapt their solution, and retain the new case after it is validated. It differs from k-NN in that the output is a complex solution (a plan, a diagnosis, a design), not a class label, and adaptation is an explicit step.</p>
<div class="table-wrap"><table>
<thead><tr><th>Step</th><th>Activity</th></tr></thead>
<tbody>
<tr><td>Retrieve</td><td>Find similar past cases using a domain similarity measure</td></tr>
<tr><td>Reuse</td><td>Adapt the retrieved solution to the new situation</td></tr>
<tr><td>Revise</td><td>Test and repair the proposed solution</td></tr>
<tr><td>Retain</td><td>Store the validated case for future use</td></tr>
</tbody></table></div>

<h2 id="ga">Genetic algorithms</h2>
<p>Maintain a population of candidate classifiers (often rule sets), evaluate fitness (accuracy, or accuracy minus a complexity penalty), and evolve by selection, crossover and mutation over generations. Useful for combinatorial hypothesis spaces and for attribute selection; expensive, and without care they overfit and are hard to explain.</p>

<h2 id="rough">Rough sets</h2>
<p>A rough set approximates a concept using only the information available: the <b>lower approximation</b> contains objects definitely in the concept, the <b>upper approximation</b> those possibly in it. Attributes are reduced to a minimal subset (a reduct) that preserves the same partition of objects, which is attribute selection with a formal justification. Derived rules carry a certainty factor from the approximation.</p>

<h2 id="fuzzy">Fuzzy sets</h2>
<p>Instead of a hard boundary, an object has a degree of membership μ ∈ [0,1]: a person aged 35 has μ = 0.7 in "middle-aged" and 0.2 in "youth". Fuzzy rules then fire partially and are combined by inference. Valuable when the domain is genuinely gradual — risk, temperature, image regions — and when crisp thresholds would create artificial discontinuities.</p>

<h2 id="ensembles-as-methods">Random forests and gradient boosting</h2>
<p>Both are covered in detail in topic 3.11, but they belong on the list of "other methods" because they are now the default strong baselines:</p>
<ul>
<li><b>Random forest:</b> many decision trees on bootstrap samples with random attribute subsets, majority vote. Reduces the tree's instability; very little tuning; gives an out-of-bag error estimate.</li>
<li><b>Gradient boosting:</b> sequential trees, each fitted to the residual error of the current ensemble. Usually the most accurate method on tabular data, at the cost of tuning and interpretability.</li>
</ul>

<h2 id="compare">Choosing between them</h2>
<div class="table-wrap"><table>
<thead><tr><th>Method</th><th>Interpretability</th><th>Non-linearity</th><th>Data needs</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td>Logistic regression</td><td>High (coefficients)</td><td>No (unless engineered)</td><td>Moderate</td><td>Credit scoring, epidemiology</td></tr>
<tr><td>Case-based reasoning</td><td>High (shows the case)</td><td>Yes</td><td>Many solved cases</td><td>Help desks, legal precedent, diagnosis</td></tr>
<tr><td>Genetic algorithms</td><td>Low</td><td>Yes</td><td>Moderate</td><td>Rule discovery, attribute selection</td></tr>
<tr><td>Rough sets</td><td>High (rules)</td><td>Discrete</td><td>Discrete attributes</td><td>Medical and decision tables</td></tr>
<tr><td>Fuzzy sets</td><td>Medium</td><td>Yes</td><td>Expert knowledge</td><td>Control systems, risk grading</td></tr>
<tr><td>Random forest</td><td>Low–medium</td><td>Yes</td><td>Moderate to large</td><td>General tabular baseline</td></tr>
</tbody></table></div>

<div class="industry"><span class="label">Industry: medicine</span>A hospital's sepsis alert uses logistic regression so clinicians can see why a patient was flagged, with a random forest running in parallel for early warning and a case-based library of past sepsis presentations used in teaching. Three methods, three different jobs.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Treating logistic regression as a classifier only.</b> Its real value is calibrated probability output.</li>
<li><b>Assuming a genetic algorithm will find the global optimum.</b> It is a stochastic heuristic.</li>
<li><b>Applying rough sets to continuous data without discretisation.</b> The indiscernibility relation needs discrete values.</li>
<li><b>Using fuzzy membership without domain-defined sets.</b> The membership function is a modelling choice, not a measurement.</li>
</ul>`,
  examples: [
    {
      title: 'Interpreting logistic regression coefficients',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>A logistic model for loan default has β₀ = −4.0, β₁ = 0.05 per ₹1,000 of monthly income shortfall, β₂ = 0.8 if the applicant has a previous default. (a) Compute the probability for an applicant with a ₹20,000 shortfall and no previous default. (b) Same, with a previous default. (c) Interpret β₂ as an odds ratio.</p>',
      solution: '<ol class="steps"><li><b>Case (a).</b> z = −4.0 + 0.05×20 + 0.8×0 = −4.0 + 1.0 = −3.0. P = 1/(1+e<sup>3</sup>) = 1/(1+20.086) = 0.0474.</li><li><b>Case (b).</b> z = −3.0 + 0.8 = −2.2. P = 1/(1+e<sup>2.2</sup>) = 1/(1+9.025) = 0.0998.</li><li><b>Odds ratio for β₂.</b> e<sup>0.8</sup> = 2.226 — a previous default multiplies the odds of default by about 2.23.</li><li><b>Check the odds ratio against the probabilities.</b> Odds in (a) = 0.0474/0.9526 = 0.0498; odds in (b) = 0.0998/0.9002 = 0.1109; ratio = 2.23 ✓.</li><li><b>Verification.</b> e<sup>−3</sup> = 0.0498 (the odds) ✓; 0.0498/(1+0.0498) = 0.0474 ✓.</li></ol><div class="ans"><b>Answer.</b> 4.7% without a previous default, 10.0% with one; β₂ corresponds to an odds ratio of 2.23.</div><p><b>Interpretation.</b> Coefficients act on the log-odds, not on the probability, which is why a 0.8 coefficient does not add 80 percentage points. This distinction is a favourite examination question.</p>'
    }
  ],
  mcq: [
    { q: 'Logistic regression produces:', options: ['A hard class label only', 'A probability in [0,1] via the logistic function', 'A decision tree', 'A set of rules'], a: 1, exp: 'It models the log-odds linearly and transforms with the logistic function.', level: 'basic' },
    { q: 'A logistic coefficient β = 0.8 corresponds to an odds ratio of:', options: ['0.8', '2.23', '1.8', '0.45'], a: 1, exp: 'The odds ratio is e^β = e^0.8 = 2.23.', level: 'intermediate' },
    { q: 'Rough sets require attributes to be:', options: ['Continuous', 'Discrete (or discretised)', 'Normally distributed', 'Standardised'], a: 1, exp: 'Indiscernibility is defined over discrete attribute values.', level: 'intermediate' },
    { q: 'Case-based reasoning differs from k-NN mainly because it:', options: ['Uses no similarity measure', 'Produces and adapts a complex solution rather than a label', 'Requires no stored cases', 'Is unsupervised'], a: 1, exp: 'The output is a solution that must be adapted and revised, not a class vote.', level: 'advanced' }
  ],
  short: [
    { q: 'Why is logistic regression preferred to a neural network in credit scoring?', a: '<p>Because each coefficient has a direct interpretation as a change in log-odds, so a rejection can be explained to the customer and to a regulator, and the model can be audited and stress-tested. A neural network may be marginally more accurate but offers no such explanation, and regulation in most jurisdictions requires the lender to state the main reasons for a credit decision.</p>' },
    { q: 'State the four steps of case-based reasoning.', a: '<p><b>Retrieve</b> the most similar past cases using a domain-specific similarity measure. <b>Reuse</b> their solution, adapting it to the new situation. <b>Revise</b> the proposed solution by testing or simulation and repair it if it fails. <b>Retain</b> the validated case in the case base so that future problems benefit — the step that makes the system learn.</p>' }
  ],
  long: [
    { q: 'Describe four classification methods other than decision trees, naive Bayes, rule learners, backpropagation, SVM and k-NN, giving for each the principle, one strength, one weakness and an application.', a: '<p><b>Logistic regression.</b> Models the log-odds as a linear function of the attributes and transforms to a probability. Strength: coefficients are interpretable as odds ratios and the output is calibrated. Weakness: the boundary is linear unless interactions are engineered. Application: credit scorecards and epidemiological risk models.</p><p><b>Case-based reasoning.</b> Stores solved cases and solves new problems by retrieving, adapting, revising and retaining. Strength: explains itself by showing the precedent and improves as cases accumulate. Weakness: needs a good similarity measure and a large curated case base, and retrieval slows as the base grows. Application: help-desk diagnosis, legal precedent search.</p><p><b>Genetic algorithms.</b> Evolve a population of candidate classifiers or rule sets by selection, crossover and mutation against a fitness function. Strength: searches combinatorial hypothesis spaces that greedy methods handle poorly. Weakness: stochastic, expensive, hard to explain, and prone to overfitting without a complexity penalty. Application: rule discovery and attribute selection.</p><p><b>Rough sets.</b> Approximate a concept by lower and upper approximations over an indiscernibility relation, and reduce attributes to a minimal reduct. Strength: formal attribute reduction and rules with certainty factors. Weakness: requires discretisation and is sensitive to noise. Application: medical decision tables.</p><p><b>Fuzzy sets</b> (a fifth, for completeness) allow partial membership and graded rules; valuable where categories are genuinely gradual, such as risk grading and control systems.</p>' }
  ]
},

{
  id: 'u3-prediction', unit: 3, num: '3.9',
  title: 'Prediction and Regression',
  subtopics: ['Simple and multiple linear regression', 'Least squares with a worked fit', 'Non-linear and logistic regression', 'Accuracy of a predictor'],
  summary: 'Predicting a continuous value: fit a line (or curve) by least squares, check the fit, and be honest about extrapolation.',
  body: `
<h2 id="idea">Prediction versus classification</h2>
<p>Prediction estimates a continuous value — demand, revenue, lifetime value, temperature — rather than a class. The dominant technique is regression. Two flavours appear in practice: <b>linear regression</b> for a numeric response, and <b>logistic regression</b> (topic 3.8) when the response is binary.</p>

<h2 id="simple">Simple linear regression</h2>
<div class="formula"><span class="label">Least-squares estimates</span><span class="fx">ŷ = b₀ + b₁x<br>
b₁ = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²)&nbsp;&nbsp;·&nbsp;&nbsp; b₀ = (Σy − b₁Σx)/n</span></div>
<p>These minimise the sum of squared vertical deviations. The line always passes through the point (x̄, ȳ).</p>

<h2 id="worked">Worked fit</h2>
<p>Data (x, y): (1,2), (2,4), (3,5), (4,4), (5,5), (6,7), (7,8).</p>
<div class="table-wrap"><table>
<thead><tr><th>x</th><th>y</th><th>xy</th><th>x²</th><th>y²</th><th>ŷ</th><th>residual</th></tr></thead>
<tbody>
<tr><td>1</td><td>2</td><td>2</td><td>1</td><td>4</td><td class="num">2.43</td><td class="num">−0.43</td></tr>
<tr><td>2</td><td>4</td><td>8</td><td>4</td><td>16</td><td class="num">3.29</td><td class="num">0.71</td></tr>
<tr><td>3</td><td>5</td><td>15</td><td>9</td><td>25</td><td class="num">4.14</td><td class="num">0.86</td></tr>
<tr><td>4</td><td>4</td><td>16</td><td>16</td><td>16</td><td class="num">5.00</td><td class="num">−1.00</td></tr>
<tr><td>5</td><td>5</td><td>25</td><td>25</td><td>25</td><td class="num">5.86</td><td class="num">−0.86</td></tr>
<tr><td>6</td><td>7</td><td>42</td><td>36</td><td>49</td><td class="num">6.71</td><td class="num">0.29</td></tr>
<tr><td>7</td><td>8</td><td>56</td><td>49</td><td>64</td><td class="num">7.57</td><td class="num">0.43</td></tr>
<tr><td><b>Σ</b></td><td class="num">35</td><td class="num">164</td><td class="num">140</td><td class="num">199</td><td></td><td></td></tr>
</tbody></table></div>
<ol class="steps">
<li><b>n</b> = 7, Σx = 28, Σy = 35, Σxy = 164, Σx² = 140, Σy² = 199.</li>
<li><b>b₁</b> = (7×164 − 28×35)/(7×140 − 28²) = (1148 − 980)/(980 − 784) = 168/196 = <b>0.857</b>.</li>
<li><b>b₀</b> = (35 − 0.857×28)/7 = (35 − 24.0)/7 = 11.0/7 = <b>1.571</b>.</li>
<li><b>Model:</b> ŷ = 1.571 + 0.857x.</li>
<li><b>SS<sub>total</sub></b> = Σy² − (Σy)²/n = 199 − 35²/7 = 199 − 175 = 24.0.</li>
<li><b>SS<sub>residual</sub></b> = Σ(y − ŷ)² = 0.184 + 0.504 + 0.740 + 1.000 + 0.740 + 0.084 + 0.184 = 3.436.</li>
<li><b>R²</b> = 1 − 3.436/24.0 = <b>0.857</b>.</li>
<li><b>Prediction at x = 8:</b> ŷ = 1.571 + 0.857×8 = 8.43.</li>
</ol>
<div class="ans"><b>Answer.</b> ŷ = 1.571 + 0.857x, R² = 0.857, so 85.7% of the variance in y is explained; the prediction at x = 8 is 8.43.</div>
<p><b>Interpretation.</b> R² = 0.857 means the line accounts for most of the variation, but the residuals are not random: they follow a curve (−, +, +, −, −, +, +), which suggests a slight non-linearity. A good regression answer always reports R² <em>and</em> inspects the residuals.</p>

<h2 id="multi">Multiple regression</h2>
<p>With several predictors: ŷ = b₀ + b₁x₁ + … + b<sub>d</sub>x<sub>d</sub>. Solved by least squares in matrix form β = (XᵀX)<sup>−1</sup>Xᵀy. Each coefficient is the effect of its predictor <em>holding the others constant</em> — which is why multicollinearity (highly correlated predictors) makes coefficients unstable and hard to interpret.</p>
<div class="table-wrap"><table>
<thead><tr><th>Diagnostic</th><th>Checks</th><th>Warning sign</th></tr></thead>
<tbody>
<tr><td>R² and adjusted R²</td><td>Overall fit, penalised for the number of predictors</td><td>Adjusted R² falling when a predictor is added</td></tr>
<tr><td>Residual plot</td><td>Linearity and constant variance</td><td>Curvature or a funnel shape</td></tr>
<tr><td>Variance inflation factor</td><td>Multicollinearity</td><td>VIF &gt; 5–10</td></tr>
<tr><td>Durbin–Watson</td><td>Autocorrelation in time series</td><td>Values far from 2</td></tr>
<tr><td>Normality of residuals</td><td>Inference validity</td><td>Strong skew in a Q–Q plot</td></tr>
</tbody></table></div>

<h2 id="nonlinear">Non-linear regression</h2>
<p>Fit a polynomial, exponential, logarithmic or power curve, or use a non-parametric regressor (k-NN regression, regression tree, random forest). Polynomials fit curvature but extrapolate catastrophically; the higher the degree, the worse the extrapolation.</p>
<p><b>Example of a trap.</b> A degree-6 polynomial can pass through all seven points above with zero training error and R² = 1.0 — and predict a negative value at x = 10. Zero residual error is a symptom of overfitting, not of quality.</p>

<h2 id="accuracy">Accuracy of a predictor</h2>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th>Formula</th><th>Note</th></tr></thead>
<tbody>
<tr><td>MAE</td><td>(1/n)Σ|y − ŷ|</td><td>Same units as y; robust to outliers</td></tr>
<tr><td>MSE</td><td>(1/n)Σ(y − ŷ)²</td><td>Penalises large errors</td></tr>
<tr><td>RMSE</td><td>√MSE</td><td>Same units as y; the usual reporting measure</td></tr>
<tr><td>R²</td><td>1 − SS<sub>res</sub>/SS<sub>tot</sub></td><td>Proportion of variance explained; can be negative for a bad model</td></tr>
<tr><td>MAPE</td><td>(100/n)Σ|y − ŷ|/y</td><td>Percentage error; undefined when y = 0</td></tr>
</tbody></table></div>
<p>For the fit above: MAE = (0.43+0.71+0.86+1.00+0.86+0.29+0.43)/7 = 4.58/7 = 0.654; MSE = 3.436/7 = 0.491; RMSE = 0.700.</p>

<div class="industry"><span class="label">Industry: demand forecasting</span>A retailer forecasts weekly SKU demand with a regression on price, promotion flag, festival indicator and lagged sales. R² of 0.72 is respectable; the business judges the model by RMSE in units against the cost of a stock-out, not by R². Forecast error, not fit, is the metric that matters operationally.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Reporting R² alone.</b> It says nothing about the size of the errors in business units.</li>
<li><b>Extrapolating a fitted line far beyond the data range.</b> Linear models extrapolate confidently and wrongly.</li>
<li><b>Using a high-degree polynomial because it fits perfectly.</b> That is overfitting.</li>
<li><b>Ignoring residual patterns.</b> Structure in residuals means the model form is wrong.</li>
</ul>`,
  lab: 'regression',
  examples: [
    {
      title: 'Fitting a regression on three points',
      type: 'numerical', difficulty: 'basic',
      problem: '<p>Data: (1,2), (2,3), (3,5). Fit ŷ = b₀ + b₁x, compute R², and predict at x = 4.</p>',
      solution: '<ol class="steps"><li><b>Sums.</b> n = 3, Σx = 6, Σy = 10, Σxy = 2 + 6 + 15 = 23, Σx² = 1 + 4 + 9 = 14, Σy² = 4 + 9 + 25 = 38.</li><li><b>b₁</b> = (3×23 − 6×10)/(3×14 − 36) = (69 − 60)/(42 − 36) = 9/6 = 1.5.</li><li><b>b₀</b> = (10 − 1.5×6)/3 = (10 − 9)/3 = 0.333.</li><li><b>Model:</b> ŷ = 0.333 + 1.5x → predictions 1.833, 3.333, 4.833.</li><li><b>SS<sub>tot</sub></b> = 38 − 100/3 = 4.667. <b>SS<sub>res</sub></b> = (2−1.833)² + (3−3.333)² + (5−4.833)² = 0.0279 + 0.1111 + 0.0279 = 0.1669.</li><li><b>R²</b> = 1 − 0.1669/4.667 = 0.9642.</li><li><b>Prediction at x = 4:</b> 0.333 + 6.0 = 6.333.</li><li><b>Verification.</b> mean x = 2, mean y = 3.333; the line gives 0.333 + 1.5×2 = 3.333 ✓ (passes through the means).</li></ol><div class="ans"><b>Answer.</b> ŷ = 0.333 + 1.5x, R² = 0.964, prediction at x = 4 is 6.33.</div><p><b>Interpretation.</b> With three points and two parameters only one degree of freedom remains, so a high R² is weak evidence — a caution that applies to every small-sample regression.</p>'
    }
  ],
  mcq: [
    { q: 'In ŷ = b₀ + b₁x fitted by least squares, b₁ equals:', options: ['(nΣxy − ΣxΣy)/(nΣx² − (Σx)²)', 'Σy/n', 'Σx/n', 'R²'], a: 0, exp: 'This is the standard least-squares slope formula.', level: 'basic' },
    { q: 'R² = 1 − SS_res/SS_tot measures:', options: ['The slope of the line', 'The proportion of variance in y explained by the model', 'The number of outliers', 'The mean absolute error'], a: 1, exp: 'It is the explained fraction of total variance.', level: 'basic' },
    { q: 'A degree-6 polynomial fitting 7 points with zero error is:', options: ['An excellent model', 'A clear sign of overfitting', 'Proof of non-linearity', 'Equivalent to linear regression'], a: 1, exp: 'Zero training error with as many parameters as points means the model has memorised the data.', level: 'intermediate' },
    { q: 'RMSE is preferred to MSE for reporting because:', options: ['It is always smaller', 'It is in the same units as the response', 'It ignores outliers', 'It equals R²'], a: 1, exp: 'Taking the square root restores the original units, making the error interpretable.', level: 'basic' }
  ],
  short: [
    { q: 'Give the least-squares formulas for b₀ and b₁ and state what they minimise.', a: '<p>b₁ = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²) and b₀ = (Σy − b₁Σx)/n. They minimise the sum of squared vertical deviations Σ(y − ŷ)² between the observed values and the fitted line. The resulting line always passes through the point (x̄, ȳ), which is a useful arithmetic check.</p>' },
    { q: 'Why can a regression with a high R² still be a poor predictor?', a: '<p>Because R² measures fit to the observed range, not error in business units or behaviour outside it. A model can explain 95% of variance within the sample and extrapolate catastrophically beyond it; it can also have structured residuals indicating the wrong functional form; and with few observations a high R² is easily achieved by chance. Report RMSE or MAE in the response units, inspect residuals, and validate on held-out data.</p>' }
  ],
  long: [
    { q: 'Explain prediction by regression: simple and multiple linear regression, the least-squares method with a worked example, non-linear regression and its risks, and the measures used to judge a predictor.', a: '<p><b>Simple linear regression.</b> Fits ŷ = b₀ + b₁x by minimising Σ(y−ŷ)², giving b₁ = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²) and b₀ = (Σy − b₁Σx)/n.</p><p><b>Worked example.</b> For (1,2), (2,4), (3,5), (4,4), (5,5), (6,7), (7,8): Σx = 28, Σy = 35, Σxy = 164, Σx² = 140, so b₁ = 168/196 = 0.857 and b₀ = 1.571. SS<sub>tot</sub> = 24.0 and SS<sub>res</sub> = 3.436, giving R² = 0.857; the prediction at x = 8 is 8.43. The residuals follow a curve, which signals mild non-linearity.</p><p><b>Multiple regression.</b> ŷ = b₀ + Σb<sub>i</sub>x<sub>i</sub>, solved as β = (XᵀX)<sup>−1</sup>Xᵀy. Each coefficient measures the effect of its predictor holding the others fixed, so multicollinearity destabilises interpretation; check VIF, residual plots and adjusted R².</p><p><b>Non-linear regression.</b> Polynomial, exponential or non-parametric fits capture curvature but extrapolate badly; a degree-6 polynomial can fit seven points perfectly and predict nonsense beyond them, which is overfitting rather than modelling.</p><p><b>Accuracy measures.</b> MAE (robust, same units), MSE (penalises large errors), RMSE (same units, standard reporting), R² (variance explained) and MAPE (percentage error). For the example, MAE = 0.654, MSE = 0.491, RMSE = 0.700.</p><p><b>Conclusion.</b> A regression is judged by out-of-sample error in business units plus a residual check, never by R² alone.</p>' }
  ]
},

{
  id: 'u3-accuracy', unit: 3, num: '3.10',
  title: 'Accuracy and Error Measures; Evaluating a Classifier or Predictor',
  subtopics: ['Confusion matrix and derived measures', 'Holdout, random subsampling, cross-validation, bootstrap', 'ROC curves and AUC', 'Overfitting and the comparison of models'],
  summary: 'How to estimate honestly whether a classifier works: the measures, the resampling schemes, and the traps that inflate accuracy.',
  body: `
<h2 id="matrix">The confusion matrix</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Predicted positive</th><th>Predicted negative</th></tr></thead>
<tbody>
<tr><td><b>Actual positive</b></td><td>TP (true positive)</td><td>FN (false negative)</td></tr>
<tr><td><b>Actual negative</b></td><td>FP (false positive)</td><td>TN (true negative)</td></tr>
</tbody></table></div>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th>Formula</th><th>Answers</th></tr></thead>
<tbody>
<tr><td>Accuracy</td><td>(TP+TN)/N</td><td>Overall, how often is it right?</td></tr>
<tr><td>Error rate</td><td>(FP+FN)/N</td><td>Overall, how often is it wrong?</td></tr>
<tr><td>Precision</td><td>TP/(TP+FP)</td><td>When it says positive, how often is it right?</td></tr>
<tr><td>Recall (sensitivity, TPR)</td><td>TP/(TP+FN)</td><td>Of the real positives, how many did it find?</td></tr>
<tr><td>Specificity (TNR)</td><td>TN/(TN+FP)</td><td>Of the real negatives, how many did it clear?</td></tr>
<tr><td>F1</td><td>2PR/(P+R)</td><td>Balance of precision and recall</td></tr>
<tr><td>False positive rate</td><td>FP/(FP+TN)</td><td>1 − specificity</td></tr>
<tr><td>MCC</td><td>(TP·TN − FP·FN)/√((TP+FP)(TP+FN)(TN+FP)(TN+FN))</td><td>Balanced single number, −1 to +1</td></tr>
</tbody></table></div>
<p><b>Worked.</b> TP 40, FP 10, FN 15, TN 35, N = 100. Accuracy = 75/100 = 0.750; precision = 40/50 = 0.800; recall = 40/55 = 0.727; F1 = 2(0.8)(0.727)/(1.527) = 0.762; specificity = 35/45 = 0.778; MCC = (1400 − 150)/√(50×55×45×50) = 1250/√6,187,500 = 1250/2487.5 = 0.502.</p>
<div class="warn"><span class="label">Why accuracy misleads</span>With 55 real positives out of 100, a classifier that always predicts "negative" scores 45% accuracy while finding zero positives. With 1% positives it scores 99% while being useless. Always report precision and recall, or AUC, alongside accuracy.</div>

<h2 id="methods">Estimating accuracy</h2>
<div class="table-wrap"><table>
<thead><tr><th>Method</th><th>Procedure</th><th>Strengths</th><th>Weaknesses</th></tr></thead>
<tbody>
<tr><td>Holdout</td><td>Split into training and test (e.g. 2/3–1/3), train once</td><td>Cheap, simple</td><td>High variance on small data; wastes data</td></tr>
<tr><td>Random subsampling</td><td>Repeat holdout k times, average</td><td>Reduces variance</td><td>Test sets overlap; still wastes data</td></tr>
<tr><td>k-fold cross-validation</td><td>Partition into k folds; train on k−1, test on 1; rotate; average</td><td>Uses all data for both roles; k = 10 conventional</td><td>k times the training cost</td></tr>
<tr><td>Stratified k-fold</td><td>k-fold with class proportions preserved in each fold</td><td>Essential for imbalanced data</td><td>Same cost as k-fold</td></tr>
<tr><td>Leave-one-out</td><td>k = n</td><td>Least bias</td><td>n trainings; high variance</td></tr>
<tr><td>Bootstrap</td><td>Sample with replacement n times; test on the ~36.8% left out; .632 estimate</td><td>Good for very small data</td><td>Optimistically biased without correction</td></tr>
</tbody></table></div>
<p><b>Why 36.8%?</b> The probability that a given record is never drawn in n draws with replacement is (1 − 1/n)<sup>n</sup> → e<sup>−1</sup> ≈ 0.368. The .632 bootstrap estimate combines the training and test accuracies: acc = 0.632·acc<sub>test</sub> + 0.368·acc<sub>train</sub>.</p>

<h2 id="roc">ROC curves and AUC</h2>
<p>For a probabilistic classifier, sweeping the decision threshold traces the ROC curve: false positive rate on the x-axis, true positive rate (recall) on the y-axis. A perfect classifier reaches the top-left corner; the diagonal is random guessing.</p>
<ul>
<li><b>AUC</b> is the area under the curve; 0.5 is random, 1.0 is perfect. It has a clean interpretation: the probability that a randomly chosen positive is scored higher than a randomly chosen negative.</li>
<li><b>ROC is insensitive to class balance</b>, which is an advantage for comparison and a disadvantage when the operational question is about a small positive class — precision–recall curves are then more informative.</li>
</ul>

<h2 id="compare">Comparing classifiers</h2>
<p>Two models with accuracies 0.80 and 0.78 on 1,000 test records: is the difference real? The standard error of an accuracy estimate is √(p(1−p)/n) = √(0.8×0.2/1000) = 0.0126. The difference 0.02 is about 1.6 standard errors — not decisive. Report a confidence interval, or use a paired test such as McNemar's on the same test set.</p>

<h2 id="overfit">Overfitting, and the multiple-comparison trap</h2>
<p>If you evaluate 50 models on the same test set and report the best, its test accuracy is optimistically biased — you have implicitly used the test set for selection. Use a validation set (or nested cross-validation) for selection and touch the test set once.</p>

<div class="industry"><span class="label">Industry: fraud detection</span>At 0.1% fraud prevalence, a model with 99.9% accuracy may have zero recall. The operating point is chosen from the ROC or precision–recall curve to meet a false-positive budget (how many genuine transactions the team can review per day), not from accuracy.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Reporting accuracy for an imbalanced problem.</b></li>
<li><b>Selecting the model on the test set.</b></li>
<li><b>Not stratifying folds.</b> A fold may contain no positives.</li>
<li><b>Comparing AUC when the operational cost depends on precision at a fixed recall.</b></li>
</ul>`,
  lab: 'metrics',
  examples: [
    {
      title: 'Full evaluation from a confusion matrix',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>A model predicts loan default. On 500 test records: 60 true positives, 40 false positives, 30 false negatives, 370 true negatives. Compute accuracy, precision, recall, specificity, F1, MCC and the false positive rate, and comment on whether the model is usable.</p>',
      solution: '<ol class="steps"><li><b>N</b> = 60+40+30+370 = 500. Real positives = 90; real negatives = 410.</li><li><b>Accuracy</b> = (60+370)/500 = 430/500 = 0.860.</li><li><b>Precision</b> = 60/(60+40) = 0.600.</li><li><b>Recall</b> = 60/(60+30) = 0.667.</li><li><b>Specificity</b> = 370/410 = 0.902; <b>FPR</b> = 40/410 = 0.098.</li><li><b>F1</b> = 2(0.6)(0.667)/(1.267) = 0.8004/1.267 = 0.632.</li><li><b>MCC</b> = (60×370 − 40×30)/√(100×90×410×400) = (22,200 − 1,200)/√1,47,60,00,000. Denominator: TP+FP = 100, TP+FN = 90, TN+FP = 410, TN+FN = 400; product = 1,47,60,00,000; √ = 38,418.7. MCC = 21,000/38,418.7 = 0.547.</li><li><b>Baseline.</b> Always predicting "no default" gives 410/500 = 82% accuracy with zero recall — so the 86% is only 4 points above a useless baseline.</li></ol><div class="ans"><b>Answer.</b> Accuracy 0.860, precision 0.600, recall 0.667, specificity 0.902, F1 0.632, MCC 0.547, FPR 0.098.</div><p><b>Interpretation.</b> The model finds two-thirds of defaults and wrongly flags about 10% of good loans. Whether that is usable depends on the cost of a bad loan versus the cost of rejecting a good customer — a business decision, not a statistical one.</p>'
    },
    {
      title: 'Comparing two accuracies',
      type: 'numerical', difficulty: 'advanced',
      problem: '<p>Model A scores 0.80 and model B 0.78 on the same 1,000-record test set. Is A significantly better?</p>',
      solution: '<ol class="steps"><li><b>Standard error of an accuracy estimate</b> at p = 0.79: √(0.79×0.21/1000) = √0.0001659 = 0.01288.</li><li><b>Difference</b> = 0.02.</li><li><b>Ratio</b> = 0.02/0.01288 = 1.55 standard errors.</li><li><b>Interpretation.</b> For a 95% interval you need about 1.96 standard errors (0.025), so a difference of 0.02 is within sampling noise.</li><li><b>Better approach.</b> Use McNemar\'s test on the paired predictions, or repeated cross-validation with a paired comparison — both use the fact that the same records were scored.</li><li><b>Verification.</b> 1.96 × 0.01288 = 0.0252 &gt; 0.02 ✓, so the difference is not significant at the 5% level.</li></ol><div class="ans"><b>Answer.</b> No — a 2-point difference on 1,000 records is within noise (about 1.55 standard errors).</div><p><b>Interpretation.</b> Report confidence intervals. A two-point "improvement" is routinely reported in papers and routinely meaningless at this sample size.</p>'
    }
  ],
  mcq: [
    { q: 'With TP 40, FP 10, FN 15, TN 35, precision is:', options: ['0.727', '0.800', '0.750', '0.762'], a: 1, exp: '40/(40+10) = 0.800. Recall would be 40/55 = 0.727.', level: 'basic' },
    { q: 'In 10-fold cross-validation, each record is used for testing:', options: ['10 times', 'Once', 'Never', 'Twice'], a: 1, exp: 'The folds partition the data, so each record is in the test fold exactly once.', level: 'basic' },
    { q: 'A bootstrap sample of n draws with replacement leaves out approximately:', options: ['10%', '36.8%', '50%', '63.2%'], a: 1, exp: '(1−1/n)^n → e^−1 ≈ 0.368, so 36.8% are out-of-bag.', level: 'intermediate' },
    { q: 'AUC of 0.5 means the classifier is:', options: ['Perfect', 'No better than random', 'Inverted', 'Undefined'], a: 1, exp: 'The ROC curve follows the diagonal when ranking is random.', level: 'basic' }
  ],
  short: [
    { q: 'Define precision, recall and F1 and explain when each is the right focus.', a: '<p>Precision = TP/(TP+FP), the share of positive predictions that are correct — focus on it when a false positive is expensive, as in spam filtering or flagging a customer for investigation. Recall = TP/(TP+FN), the share of real positives found — focus on it when a false negative is expensive, as in disease screening or fraud detection. F1 = 2PR/(P+R) is the harmonic mean, appropriate when both errors matter and the classes are imbalanced.</p>' },
    { q: 'Why is the .632 bootstrap used instead of the plain bootstrap estimate?', a: '<p>Because a bootstrap sample contains about 63.2% distinct records, so the model is tested on the 36.8% left out, but the training set is a resample and the test set overlaps the original data in a way that makes the plain estimate pessimistically biased for small samples. The .632 estimate combines the out-of-bag accuracy with the training accuracy, weighting them 0.632 and 0.368, to correct that bias.</p>' }
  ],
  long: [
    { q: 'Discuss how the accuracy of a classifier or predictor is estimated and compared. Cover the confusion matrix and derived measures, holdout and cross-validation, the bootstrap, ROC/AUC, and the dangers of overfitting and test-set reuse.', a: '<p><b>Measures.</b> The confusion matrix yields accuracy (TP+TN)/N, error rate, precision TP/(TP+FP), recall TP/(TP+FN), specificity TN/(TN+FP), F1 and MCC. With TP 40, FP 10, FN 15, TN 35 the values are 0.750, 0.800, 0.727, 0.778, 0.762 and 0.502 respectively. Accuracy alone is misleading when classes are imbalanced, because a trivial classifier can score high.</p><p><b>Resampling.</b> Holdout is cheap but variable; random subsampling repeats it; k-fold cross-validation (k = 10) uses every record for both training and testing and is the standard; stratified folds preserve class proportions; leave-one-out is the least biased and most expensive; the bootstrap suits very small data, with the .632 correction for its optimistic bias.</p><p><b>ROC and AUC.</b> Sweeping the threshold traces false positive rate against true positive rate. AUC is the probability that a random positive scores above a random negative; 0.5 is random. ROC is insensitive to class balance, so for very rare positives a precision–recall curve is often more informative.</p><p><b>Comparison.</b> Differences must be judged against sampling error: on 1,000 records the standard error of an accuracy near 0.79 is about 0.0129, so a two-point difference is not significant. Use paired tests on the same test set, such as McNemar\'s.</p><p><b>Dangers.</b> Overfitting produces a large train–test gap; selecting among many models on the test set inflates the reported result; and tuning hyperparameters on the test set converts it into a training set. Keep a validation set or nested cross-validation for selection and evaluate once on the test set.</p>' }
  ]
},

{
  id: 'u3-ensemble', unit: 3, num: '3.11',
  title: 'Ensemble Methods and Model Selection',
  subtopics: ['Bagging and random forests', 'Boosting and AdaBoost', 'Stacking', 'Model selection: validation, ROC, Occam\'s razor'],
  summary: 'Combine many weak or unstable models into one strong one, then choose among candidates honestly.',
  body: `
<h2 id="why">Why ensembles work</h2>
<p>If k independent classifiers each have error rate ε &lt; 0.5 and their errors are independent, the majority vote errs only when more than half are wrong:</p>
<div class="formula"><span class="fx">P(majority wrong) = Σ_{i &gt; k/2} C(k,i) ε^i (1−ε)^(k−i)</span></div>
<p>With ε = 0.3 and k = 25, this is about 0.0001. The catch is the independence assumption: real classifiers trained on the same data make correlated errors, so the actual gain is much smaller. Ensembles work by <b>decorrelating</b> their members — through different samples, different attribute subsets, or sequential reweighting.</p>

<h2 id="bagging">Bagging</h2>
<ol>
<li>Draw B bootstrap samples (with replacement) from the training data.</li>
<li>Train one base learner on each.</li>
<li>Vote (classification) or average (regression).</li>
</ol>
<p>Bagging reduces <b>variance</b>, so it helps unstable learners — deep decision trees, neural networks — and does little for stable ones such as naive Bayes. The out-of-bag records (about 36.8% per sample) give a free validation estimate.</p>
<h3>Random forests</h3>
<p>Bagging plus attribute randomisation: at each node, only a random subset of m attributes (typically √d for classification) is considered. This further decorrelates the trees, which is what turns a good ensemble into a great one. Random forests need very little tuning, handle mixed data, and provide an out-of-bag error and a usable (if biased) feature-importance ranking.</p>

<h2 id="boosting">Boosting</h2>
<p>Sequential: each new learner focuses on the records the current ensemble gets wrong.</p>
<h3>AdaBoost for two classes</h3>
<ol>
<li>Initialise weights w<sub>i</sub> = 1/n for all records.</li>
<li>For t = 1..T: train a weak learner on the weighted data; compute its weighted error ε<sub>t</sub>; set α<sub>t</sub> = ½ ln((1−ε<sub>t</sub>)/ε<sub>t</sub>); increase the weights of misclassified records and decrease those of correct ones; normalise.</li>
<li>Final prediction: sign(Σ α<sub>t</sub> h<sub>t</sub>(x)) — a weighted vote, where better learners get larger α.</li>
</ol>
<p>Boosting reduces <b>bias</b>, so it works with weak learners (decision stumps). It is sensitive to noise and outliers, because misclassified records keep gaining weight, and it can overfit if run for too many rounds — hence early stopping on validation error.</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Bagging</th><th>Boosting</th></tr></thead>
<tbody>
<tr><td>Training</td><td>Parallel, independent</td><td>Sequential, dependent</td></tr>
<tr><td>Base learner</td><td>Low bias, high variance (deep tree)</td><td>High bias, low variance (stump)</td></tr>
<tr><td>Reduces</td><td>Variance</td><td>Bias (and variance, in practice)</td></tr>
<tr><td>Overfitting risk</td><td>Low</td><td>Higher; needs early stopping</td></tr>
<tr><td>Noise sensitivity</td><td>Moderate</td><td>High</td></tr>
<tr><td>Example</td><td>Random forest</td><td>AdaBoost, gradient boosting, XGBoost</td></tr>
</tbody></table></div>

<h2 id="stacking">Stacking</h2>
<p>Train several different base learners, then train a <b>meta-learner</b> on their out-of-fold predictions to combine them. More powerful than voting because the combination is learned, but it needs careful out-of-fold construction to avoid leakage, and it is harder to explain.</p>

<h2 id="selection">Model selection</h2>
<p>Choosing among candidate models is a separate decision from training them.</p>
<ol>
<li><b>Estimate performance</b> by cross-validation on the training data; keep the test set untouched.</li>
<li><b>Compare like with like</b> — same folds, same metric, same preprocessing.</li>
<li><b>Prefer the simpler model when performance is close</b> (Occam's razor): fewer parameters, fewer attributes, faster scoring, easier explanation.</li>
<li><b>Check the operational constraints</b> — latency, interpretability, cost per prediction, retraining cadence.</li>
<li><b>Evaluate once</b> on the test set, and report the confidence interval.</li>
</ol>
<div class="table-wrap"><table>
<thead><tr><th>Selection tool</th><th>Use</th></tr></thead>
<tbody>
<tr><td>Cross-validated accuracy / F1 / AUC</td><td>Primary comparison</td></tr>
<tr><td>Learning curves</td><td>Diagnose whether more data or a richer model would help</td></tr>
<tr><td>ROC / precision–recall curves</td><td>Choose the operating threshold, not just the model</td></tr>
<tr><td>Information criteria (AIC/BIC)</td><td>Penalise complexity for statistical models</td></tr>
<tr><td>Domain and regulatory constraints</td><td>Exclude models that cannot be deployed or explained</td></tr>
</tbody></table></div>

<h2 id="code">Ensembles in Python</h2>
<pre><code>from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, StackingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier

rf = RandomForestClassifier(n_estimators=300, max_features='sqrt', oob_score=True, random_state=42)
rf.fit(X_train, y_train)
print('OOB', rf.oob_score_, 'test', rf.score(X_test, y_test))

gb = GradientBoostingClassifier(n_estimators=200, learning_rate=0.05, max_depth=3, random_state=42)
gb.fit(X_train, y_train)

stack = StackingClassifier(
    estimators=[('rf', RandomForestClassifier(n_estimators=200, random_state=42)),
                ('dt', DecisionTreeClassifier(max_depth=6, random_state=42))],
    final_estimator=LogisticRegression(max_iter=1000), cv=5)
stack.fit(X_train, y_train)</code></pre>
<p><b>Notes.</b> <code>oob_score=True</code> gives a free validation estimate; <code>learning_rate</code> and <code>n_estimators</code> trade off against each other in boosting; <code>StackingClassifier(cv=5)</code> builds the meta-features from out-of-fold predictions, which is what prevents leakage.</p>

<div class="industry"><span class="label">Industry</span>Kaggle-style tabular competitions are dominated by gradient boosting (XGBoost, LightGBM, CatBoost), but production systems often deploy a single well-tuned tree or logistic model because the marginal accuracy of an ensemble does not justify the loss of explainability and the operational complexity.</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><b>Bagging a stable learner.</b> Little gain; naive Bayes benefits almost not at all.</li>
<li><b>Boosting with a complex base learner.</b> It overfits quickly; use stumps or shallow trees.</li>
<li><b>Reporting out-of-bag error as test error after tuning on it.</b> It becomes a validation set and then a training signal.</li>
<li><b>Choosing the ensemble blindly.</b> Simplicity, latency and explainability are legitimate selection criteria.</li>
</ul>`,
  examples: [
    {
      title: 'Majority-vote error for independent classifiers',
      type: 'numerical', difficulty: 'intermediate',
      problem: '<p>Five independent classifiers each have error 0.3. What is the probability that the majority vote is wrong? Repeat for error 0.4.</p>',
      solution: '<ol class="steps"><li><b>Majority wrong</b> means 3, 4 or 5 of the 5 are wrong.</li><li><b>ε = 0.3.</b> P(3) = C(5,3)(0.3)³(0.7)² = 10 × 0.027 × 0.49 = 0.1323. P(4) = 5 × 0.0081 × 0.7 = 0.02835. P(5) = 0.00243.</li><li><b>Total</b> = 0.1323 + 0.02835 + 0.00243 = 0.1631.</li><li><b>ε = 0.4.</b> P(3) = 10 × 0.064 × 0.36 = 0.2304; P(4) = 5 × 0.0256 × 0.6 = 0.0768; P(5) = 0.01024. Total = 0.3174.</li><li><b>Comparison.</b> The ensemble improves on 0.3 (to 0.163) but is barely better than 0.4 (0.317 vs 0.400) — and the independence assumption is what makes the first case work.</li><li><b>Verification.</b> 0.1323 + 0.02835 + 0.00243 = 0.16308 ✓; 0.2304 + 0.0768 + 0.01024 = 0.31744 ✓.</li></ol><div class="ans"><b>Answer.</b> With ε = 0.3 the ensemble errs 16.3% of the time; with ε = 0.4, 31.7%.</div><p><b>Interpretation.</b> Ensembles need members better than chance and decorrelated errors. With correlated errors — all trained on the same data — the real improvement is far smaller than this calculation suggests, which is precisely why random forests randomise attributes.</p>'
    }
  ],
  mcq: [
    { q: 'Bagging primarily reduces:', options: ['Bias', 'Variance', 'The number of attributes', 'Training time'], a: 1, exp: 'Averaging many high-variance models cancels their variance; boosting attacks bias.', level: 'basic' },
    { q: 'In AdaBoost, α_t = ½ ln((1−ε_t)/ε_t) means a more accurate learner gets:', options: ['A smaller weight', 'A larger weight', 'No weight', 'A negative weight always'], a: 1, exp: 'As ε_t falls, (1−ε)/ε rises, so α_t rises.', level: 'intermediate' },
    { q: 'A random forest adds attribute randomisation in order to:', options: ['Speed up training only', 'Decorrelate the trees so the ensemble generalises better', 'Remove the need for bootstrap sampling', 'Eliminate the out-of-bag estimate'], a: 1, exp: 'Correlated trees vote together; random attribute subsets break that correlation.', level: 'intermediate' },
    { q: 'Occam\'s razor in model selection suggests:', options: ['Always choose the most accurate model', 'Prefer the simpler model when performance is comparable', 'Always use ensembles', 'Never use cross-validation'], a: 1, exp: 'Simpler models generalise better and are easier to deploy and explain.', level: 'basic' }
  ],
  short: [
    { q: 'Compare bagging and boosting on training order, base learner and what each reduces.', a: '<p><b>Bagging</b> trains base learners independently in parallel on bootstrap samples and votes or averages; it suits low-bias, high-variance learners such as deep trees and reduces <b>variance</b>. <b>Boosting</b> trains sequentially, reweighting records that earlier learners got wrong, and combines them with weights α<sub>t</sub>; it suits high-bias weak learners such as stumps and reduces <b>bias</b>. Bagging is robust to noise; boosting is sensitive to it and needs early stopping.</p>' },
    { q: 'State four criteria for selecting among candidate models.', a: '<p>(1) Cross-validated performance on the same folds and metric. (2) Simplicity — fewer parameters and attributes, when performance is close (Occam\'s razor). (3) Operational constraints: scoring latency, retraining cost, and whether the model can be explained to users or regulators. (4) Stability — whether performance holds across folds and time periods. The test set should be used once, at the end, to report the final estimate with a confidence interval.</p>' }
  ],
  long: [
    { q: 'Explain ensemble methods — bagging, random forests, boosting and stacking — and discuss how a model should be selected among competing candidates.', a: '<p><b>Principle.</b> Combining classifiers helps when members are better than chance and their errors are decorrelated. With five independent classifiers at 30% error, a majority vote errs only 16.3% of the time; with correlated errors the gain shrinks sharply, so ensemble design is really about decorrelation.</p><p><b>Bagging.</b> Train the same learner on bootstrap samples and vote or average; it reduces variance, so it helps unstable learners such as deep trees. Out-of-bag records give a free validation estimate.</p><p><b>Random forests.</b> Bagging plus random attribute subsets at each node; the extra randomisation decorrelates the trees, giving a strong, low-tuning baseline with an out-of-bag error and feature-importance ranking.</p><p><b>Boosting.</b> Sequential reweighting of misclassified records; AdaBoost sets α<sub>t</sub> = ½ln((1−ε<sub>t</sub>)/ε<sub>t</sub>) and predicts by a weighted vote. It reduces bias, works with stumps, and is sensitive to noise and to running too many rounds, so early stopping is essential. Gradient boosting fits each new tree to the residual, and dominates tabular benchmarks.</p><p><b>Stacking.</b> Train diverse base learners and a meta-learner on their out-of-fold predictions; more expressive than voting, but leakage-prone and hard to explain.</p><p><b>Selection.</b> Compare candidates by cross-validated performance on identical folds and metric; prefer the simpler model when performance is close; check latency, cost, retraining cadence and explainability; choose the operating threshold from the ROC or precision–recall curve rather than defaulting to 0.5; and evaluate once on a held-out test set, reporting a confidence interval so that small differences are not over-interpreted.</p>' }
  ]
}

);
