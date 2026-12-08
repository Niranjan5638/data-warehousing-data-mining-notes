/* ==========================================================================
   DWDM Portal — course metadata, syllabus text, glossary, formulas,
   references, revision centre, lab registry
   ========================================================================== */
window.DWDM = {
  course: {
    title: 'Data Warehousing and Mining',
    code: 'DS-F-1003',
    programme: 'M.Tech in Data Science',
    institute: 'Indian Institute of Information Technology Bhopal',
    department: 'Department of Information Technology',
    year: 'First year, First semester',
    type: 'Compulsory',
    prerequisites: 'None specified in the syllabus',
    objectives: [
      'Understand the principles of data warehouses and data mining.',
      'Be familiar with data warehouse architecture and its implementation.',
      'Know the architecture of a data mining system.',
      'Perform classification and prediction of data.'
    ],
    outcomes: [
      'Explain why transactional databases cannot answer analytical questions, and design a warehouse that can.',
      'Draw and justify a data warehouse architecture, and choose between star, snowflake and fact-constellation schemas.',
      'Write ETL logic and OLAP queries (roll-up, drill-down, slice, dice, pivot) against a dimensional model.',
      'Run and interpret the KDD process on a raw data set, including cleaning, reduction and discretisation.',
      'Mine frequent itemsets and association rules by Apriori and FP-growth, and evaluate rules by confidence and lift.',
      'Build and evaluate classifiers — decision trees, naive Bayes, rule learners, backpropagation, SVM, k-NN — and report accuracy, precision, recall and ROC behaviour.',
      'Apply partitioning, hierarchical, density-based and model-based clustering, and detect outliers.',
      'Explain how mining extends to spatial, multimedia, text and web data.'
    ]
  },

  units: [
    { n: 1, title: 'Data Warehousing and Business Analysis', short: 'Data Warehousing', blurb: 'Why warehouses exist, how they are architected and built, dimensional modelling (star, snowflake, fact constellation), ETL, metadata, reporting and multidimensional OLAP analysis.' },
    { n: 2, title: 'Data Mining, Preprocessing and Association Rules', short: 'Mining & Associations', blurb: 'The KDD process and mining functionalities, data cleaning, integration, reduction and discretisation, then frequent itemset mining by Apriori and FP-growth, correlation analysis and constraint-based mining.' },
    { n: 3, title: 'Classification and Prediction', short: 'Classification', blurb: 'Decision trees, Bayesian and rule-based classifiers, backpropagation, support vector machines, lazy learners, prediction by regression, accuracy measures, ensembles and model selection.' },
    { n: 4, title: 'Cluster Analysis', short: 'Clustering', blurb: 'Proximity measures, partitioning (k-means, k-medoids), hierarchical, density-based, grid-based and model-based clustering, high-dimensional and constraint-based clustering, and outlier analysis.' },
    { n: 5, title: 'Mining Complex Data Types', short: 'Complex Data', blurb: 'Multidimensional analysis of complex objects, then spatial, multimedia, text and web mining — what changes when the data is not a clean relational table.' }
  ],

  syllabusText: {
    1: 'Components, Building a Data Warehouse, its Architecture, DBMS Schemas for Decision Support, Data Extraction, Cleanup, and Transformation Tools, Metadata, Reporting, Query Tools and Applications, Online Analytical Processing (OLAP) and Multidimensional Data Analysis.',
    2: 'Functionalities, Data Preprocessing, Data Cleaning, Data Integration and Transformation, Data Reduction, Data Discretization and Concept Hierarchy Generation, Architecture of a Typical Data Mining Systems, Classification of Data Mining Systems. Association Rule Mining: Efficient and Scalable Frequent Item Set Mining Methods, Mining Various Kinds of Association Rules, Association Mining to Correlation Analysis, Constraint-Based Association Mining.',
    3: 'Issues Regarding Classification and Prediction, Classification by Decision Tree, Introduction to Bayesian Classification, Rule Based Classification, Classification by Back Propagation, Support Vector Machines, Associative Classification, Lazy Learners, Other Classification Methods, Prediction, Accuracy and Error Measures, Evaluating the Accuracy of a Classifier or Predictor, Ensemble Methods, Model Selection.',
    4: 'Types of Data in Cluster Analysis, A Categorization of Major Clustering Methods, Partitioning Methods, Hierarchical Methods, Density-Based Methods, Grid-Based Methods, Model-Based Clustering Methods, Clustering High-Dimensional Data, Constraint-Based Cluster Analysis, Outlier Analysis.',
    5: 'Multidimensional Analysis and Descriptive Mining of Complex Data Objects, Spatial Data Mining, Multimedia Data Mining, Text Mining, Mining the World Wide Web.'
  },

  courseOutcomes: [
    { co: 'CO1', text: 'Explain the stage of programming language interpretation and compilation.', note: 'Not covered — no module of the course content addresses compilers. Appears to be a template carry-over.' },
    { co: 'CO2', text: 'Understand fundamental concepts in data mining algorithms.', note: 'Covered in Units 2, 3 and 4, and by the ten interactive labs.' },
    { co: 'CO3', text: 'Explain basics of computational learning theory.', note: 'Partially covered — PAC learning and bias/variance are mentioned as supplementary material in Unit 3.10 (accuracy measures).' },
    { co: 'CO4', text: 'Hands-on problem solving with programming in Python and MATLAB.', note: 'Covered — Python examples in Units 2–4, plus in-browser labs for Apriori, k-means, k-NN, DBSCAN, naive Bayes and regression.' },
    { co: 'CO5', text: 'Technical know-how of the Data Mining principles and techniques for real time applications.', note: 'Covered — industry sections in every unit and the applications part of Unit 5.' }
  ],

  books: [
    { type: 'Textbook', title: 'Data Mining: Concepts and Techniques (3rd ed.)', authors: 'Jiawei Han, Micheline Kamber, Jian Pei', pub: 'Elsevier / Morgan Kaufmann, 2011' },
    { type: 'Textbook', title: 'Data Warehousing, Data Mining, and OLAP', authors: 'Alex Berson, Stephen J. Smith', pub: 'McGraw-Hill, 1997 (Indian reprint 2017), ISBN 978-0-07-058741-0' },
    { type: 'Textbook', title: 'Insight into Data Mining: Theory and Practice', authors: 'K. P. Soman, Shyam Diwakar, V. Ajay', pub: 'Prentice Hall of India, 2006' },
    { type: 'Reference', title: 'Introduction to Data Mining with Case Studies', authors: 'G. K. Gupta', pub: 'Prentice Hall of India, 2006' },
    { type: 'Reference', title: 'Introduction to Data Mining', authors: 'Pang-Ning Tan, Michael Steinbach, Vipin Kumar', pub: 'Pearson Education, 2007' }
  ],

  references: [
    { title: 'Get started with database architecture design (includes data warehouse architectures)', author: 'Microsoft Learn — Azure Architecture Center', type: 'Vendor documentation', topic: 'Unit 1 — warehouse architecture, lakehouse', url: 'https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/data-warehousing', linkText: 'learn.microsoft.com' },
    { title: 'PostgreSQL 19 documentation (SQL syntax, data definition, queries)', author: 'PostgreSQL Global Development Group', type: 'Vendor documentation', topic: 'Units 1–2 — SQL for warehouses', url: 'https://www.postgresql.org/docs/current/', linkText: 'postgresql.org/docs' },
    { title: 'Clustering — K-means, bisecting k-means, GMM, LDA', author: 'Apache Spark MLlib documentation', type: 'Vendor documentation', topic: 'Unit 4 — partitioning and model-based clustering', url: 'https://spark.apache.org/docs/latest/ml-clustering.html', linkText: 'spark.apache.org' },
    { title: 'Frequent Pattern Mining — FP-growth and PFP', author: 'Apache Spark MLlib documentation', type: 'Vendor documentation', topic: 'Unit 2 — FP-growth at scale', url: 'https://spark.apache.org/docs/latest/mllib-frequent-pattern-mining.html', linkText: 'spark.apache.org' },
    { title: 'Apache Hadoop 3.5 documentation (HDFS, YARN)', author: 'Apache Software Foundation', type: 'Vendor documentation', topic: 'Units 1–2 — storage layer for large warehouses', url: 'https://hadoop.apache.org/docs/current/', linkText: 'hadoop.apache.org' },
    { title: 'Apache Kafka documentation', author: 'Apache Software Foundation', type: 'Vendor documentation', topic: 'Unit 1 — streaming ingestion into a warehouse', url: 'https://kafka.apache.org/documentation/', linkText: 'kafka.apache.org' },
    { title: 'Decision Trees (1.10)', author: 'scikit-learn developers', type: 'Library documentation', topic: 'Unit 3 — tree induction, pruning, instability', url: 'https://scikit-learn.org/stable/modules/tree.html', linkText: 'scikit-learn.org' },
    { title: 'Clustering (2.3) — comparison of clustering methods', author: 'scikit-learn developers', type: 'Library documentation', topic: 'Unit 4 — method selection', url: 'https://scikit-learn.org/stable/modules/clustering.html', linkText: 'scikit-learn.org' },
    { title: 'Nearest Neighbors (1.6)', author: 'scikit-learn developers', type: 'Library documentation', topic: 'Unit 3 — lazy learners', url: 'https://scikit-learn.org/stable/modules/neighbors.html', linkText: 'scikit-learn.org' },
    { title: 'Naive Bayes (1.9)', author: 'scikit-learn developers', type: 'Library documentation', topic: 'Unit 3 — Bayesian classification', url: 'https://scikit-learn.org/stable/modules/naive_bayes.html', linkText: 'scikit-learn.org' },
    { title: 'Support Vector Machines (1.4)', author: 'scikit-learn developers', type: 'Library documentation', topic: 'Unit 3 — SVM and kernels', url: 'https://scikit-learn.org/stable/modules/svm.html', linkText: 'scikit-learn.org' },
    { title: 'Metrics and scoring: precision, recall, F-measure, ROC', author: 'scikit-learn developers', type: 'Library documentation', topic: 'Unit 3 — accuracy and error measures', url: 'https://scikit-learn.org/stable/modules/model_evaluation.html', linkText: 'scikit-learn.org' },
    { title: 'Ensemble methods (random forests, gradient boosting)', author: 'scikit-learn developers', type: 'Library documentation', topic: 'Unit 3 — ensemble methods', url: 'https://scikit-learn.org/stable/modules/ensemble.html', linkText: 'scikit-learn.org' },
    { title: 'Preprocessing data (normalisation, discretisation, encoding)', author: 'scikit-learn developers', type: 'Library documentation', topic: 'Unit 2 — preprocessing', url: 'https://scikit-learn.org/stable/modules/preprocessing.html', linkText: 'scikit-learn.org' },
    { title: 'Fast Algorithms for Mining Association Rules', author: 'R. Agrawal, R. Srikant', type: 'Conference paper', topic: 'Unit 2 — Apriori', where: 'Proc. 20th VLDB, 1994, pp. 487–499' },
    { title: 'Mining Frequent Patterns without Candidate Generation', author: 'J. Han, J. Pei, Y. Yin', type: 'Conference paper', topic: 'Unit 2 — FP-growth', where: 'Proc. ACM SIGMOD, 2000, pp. 1–12' },
    { title: 'A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise', author: 'M. Ester, H.-P. Kriegel, J. Sander, X. Xu', type: 'Conference paper', topic: 'Unit 4 — DBSCAN', where: 'Proc. 2nd ACM SIGKDD, 1996, pp. 226–231' },
    { title: 'Induction of Decision Trees', author: 'J. R. Quinlan', type: 'Journal paper', topic: 'Unit 3 — ID3', where: 'Machine Learning, 1(1), 1986, pp. 81–106' },
    { title: 'Support-Vector Networks', author: 'C. Cortes, V. Vapnik', type: 'Journal paper', topic: 'Unit 3 — SVM', where: 'Machine Learning, 20(3), 1995, pp. 273–297' },
    { title: 'Learning Representations by Back-Propagating Errors', author: 'D. E. Rumelhart, G. E. Hinton, R. J. Williams', type: 'Journal paper', topic: 'Unit 3 — backpropagation', where: 'Nature, 323, 1986, pp. 533–536' },
    { title: 'Random Forests', author: 'L. Breiman', type: 'Journal paper', topic: 'Unit 3 — ensembles', where: 'Machine Learning, 45(1), 2001, pp. 5–32' },
    { title: 'BIRCH: An Efficient Data Clustering Method for Very Large Databases', author: 'T. Zhang, R. Ramakrishnan, M. Livny', type: 'Conference paper', topic: 'Unit 4 — high-dimensional and scalable clustering', where: 'Proc. ACM SIGMOD, 1996, pp. 103–114' },
    { title: 'Automatic Subspace Clustering of High Dimensional Data for Data Mining Applications (CLIQUE)', author: 'R. Agrawal, J. Gehrke, D. Gunopulos, P. Raghavan', type: 'Conference paper', topic: 'Unit 4 — grid-based and subspace clustering', where: 'Proc. ACM SIGMOD, 1998, pp. 94–105' },
    { title: 'STING: A Statistical Information Grid Approach to Spatial Data Mining', author: 'W. Wang, J. Yang, R. Muntz', type: 'Conference paper', topic: 'Unit 4 — grid-based clustering', where: 'Proc. 23rd VLDB, 1997, pp. 186–195' },
    { title: 'CURE: An Efficient Clustering Algorithm for Large Databases', author: 'S. Guha, R. Rastogi, K. Shim', type: 'Conference paper', topic: 'Unit 4 — hierarchical clustering', where: 'Proc. ACM SIGMOD, 1998, pp. 73–84' },
    { title: 'Finding Groups in Data: An Introduction to Cluster Analysis', author: 'L. Kaufman, P. J. Rousseeuw', type: 'Book', topic: 'Unit 4 — PAM, silhouette', where: 'Wiley, 1990' },
    { title: 'Survey of Clustering Data Mining Techniques', author: 'P. Berkhin', type: 'Technical report', topic: 'Unit 4 — taxonomy of clustering methods', where: 'Accrue Software, 2002' }
  ],

  labs: [
    { key: 'olap', title: 'OLAP cube operations', unit: 1, topic: '1.9 OLAP and multidimensional analysis', topicId: 'u1-olap', blurb: 'Roll-up, drill-down, slice, dice and pivot a real 3-D sales cube and check that every aggregation balances.' },
    { key: 'apriori', title: 'Apriori itemset miner', unit: 2, topic: '2.9 Apriori algorithm', topicId: 'u2-apriori', blurb: 'Paste your own transactions, set support and confidence, and watch candidate generation level by level.' },
    { key: 'entropy', title: 'Entropy and information gain', unit: 3, topic: '3.2 Decision tree induction', topicId: 'u3-decision-tree', blurb: 'Edit the buys_computer table and see the entropy, weighted entropy and gain for each candidate split.' },
    { key: 'bayes', title: 'Naive Bayes posterior calculator', unit: 3, topic: '3.3 Bayesian classification', topicId: 'u3-bayes', blurb: 'Choose a record, see priors, conditional probabilities, products and normalised posteriors.' },
    { key: 'knn', title: 'k-Nearest Neighbours classifier', unit: 3, topic: '3.7 Associative classification and lazy learners', topicId: 'u3-assoc-lazy', blurb: 'Move the query point, change k, and see the neighbours that vote.' },
    { key: 'metrics', title: 'Confusion matrix to metrics', unit: 3, topic: '3.10 Accuracy and error measures', topicId: 'u3-accuracy', blurb: 'Turn TP, FP, FN, TN into accuracy, precision, recall, F1, specificity and MCC.' },
    { key: 'regression', title: 'Least-squares regression', unit: 3, topic: '3.9 Prediction and regression', topicId: 'u3-prediction', blurb: 'Fit a line by hand-computable sums and see R² and a prediction.' },
    { key: 'similarity', title: 'Proximity measures', unit: 4, topic: '4.1 Types of data in cluster analysis', topicId: 'u4-data-types', blurb: 'Euclidean, Manhattan, Minkowski, cosine, correlation and Jaccard between two records.' },
    { key: 'kmeans', title: 'k-Means step-by-step', unit: 4, topic: '4.3 Partitioning methods', topicId: 'u4-partitioning', blurb: 'Run Lloyd iterations one at a time, watch centroids move, and track the sum of squared errors.' },
    { key: 'dbscan', title: 'DBSCAN density clustering', unit: 4, topic: '4.5 Density-based methods', topicId: 'u4-density', blurb: 'Change ε and MinPts, classify points as core, border or noise, and see clusters split and merge.' }
  ],

  formulas: [
    { unit: 1, topic: '1.5 Dimensional modelling', name: 'Star-schema join cardinality (rows in the fact table)', formula: 'rows(fact) = rows(centre) × ∏ rows(dimension)', symbols: 'rows(centre) is the number of measured events; each dimension contributes its number of member rows.', condition: 'Valid only as an upper bound: a fact table holds one row per measured event, not a full cross-product.', example: 'A grocery chain records 2 lakh sales events a day. Fact table rows per day = 2,00,000, independent of the 500 products × 30 days × 40 stores grid.' },
    { unit: 1, topic: '1.9 OLAP', name: 'Number of cuboids in a full data cube', formula: 'cuboids = 2^n   (including the apex and base)', symbols: 'n = number of dimensions.', condition: 'Full materialisation of every aggregation level.', example: 'n = 4 dimensions (product, time, region, customer) → 2^4 = 16 cuboids, of which 1 is the base cuboid and 1 the apex (grand total).' },
    { unit: 1, topic: '1.9 OLAP', name: 'Data cube cell count with hierarchies', formula: 'cells = ∏ (L_i + 1)', symbols: 'L_i = number of levels in dimension i (the +1 is the "all" level).', condition: 'Counting aggregate cells only, one per distinct level combination.', example: 'Time 3 levels, product 2, region 2 → 4 × 3 × 3 = 36 cells.' },
    { unit: 2, topic: '2.8 Association basics', name: 'Support of an itemset', formula: 'support(X) = count(X) / N', symbols: 'count(X) = transactions containing every item of X; N = total transactions.', condition: 'Itemset support is antimonotone: support(X ∪ Y) ≤ support(X).', example: 'Bread appears in 4 of 5 transactions → support({Bread}) = 4/5 = 0.8 = 80%.' },
    { unit: 2, topic: '2.8 Association basics', name: 'Confidence of a rule', formula: 'confidence(A → B) = support(A ∪ B) / support(A)', symbols: 'A = antecedent, B = consequent.', condition: 'Confidence is not symmetric: confidence(A→B) ≠ confidence(B→A) in general.', example: 'support({Bread, Milk}) = 0.4, support({Bread}) = 0.8 → confidence = 0.5 = 50%.' },
    { unit: 2, topic: '2.8 Association basics', name: 'Lift', formula: 'lift(A → B) = confidence(A → B) / support(B) = support(A ∪ B) / (support(A)·support(B))', symbols: 'Values > 1 mean positive correlation, = 1 independence, < 1 negative correlation.', condition: 'Requires support(B) > 0.', example: 'confidence = 0.5, support({Milk}) = 0.6 → lift = 0.833 < 1, so Bread and Milk are negatively correlated in this data.' },
    { unit: 2, topic: '2.8 Association basics', name: 'χ² statistic for two items', formula: 'χ² = Σ (observed − expected)² / expected', symbols: 'expected = (row total × column total) / N over the 2×2 contingency table of the two items.', condition: 'Expected counts should be ≥ 5 for the χ² approximation; use Fisher exact test otherwise.', example: 'Bread and Milk: observed [[2,2],[1,0]] with N = 5, expected [[2.4,1.6],[0.6,0.4]] → χ² ≈ 1.04, well below 3.84 (5% level, 1 d.f.), so no significant dependence.' },
    { unit: 2, topic: '2.9 Apriori', name: 'Minimum support count', formula: 'mincount = ⌈min_sup × N⌉', symbols: 'min_sup is the support threshold as a fraction; N is the transaction count.', condition: 'Use the ceiling so that a threshold of 40% of 5 transactions means at least 2, not 2.0.', example: 'min_sup = 0.4, N = 5 → mincount = ⌈2⌉ = 2 transactions.' },
    { unit: 2, topic: '2.9 Apriori', name: 'Number of candidate k-itemsets from L(k−1)', formula: '|C_k| ≤ C(|L_(k−1)|, 2)', symbols: 'C(n,2) = n(n−1)/2 pairs joined at the (k−2)-prefix.', condition: 'Upper bound before the subset-pruning step removes candidates.', example: '|L2| = 6 → |C3| ≤ 6×5/2 = 15 candidates before pruning.' },
    { unit: 2, topic: '2.12 Correlation', name: 'All-confidence', formula: 'all_conf(X) = support(X) / max support(x_i),  x_i ∈ X', symbols: 'The denominator is the largest single-item support inside the itemset.', condition: 'all_conf ∈ (0,1]; a high value means the items co-occur almost as often as the most frequent one.', example: 'support({a,b,c}) = 0.2, max support = 0.25 → all_conf = 0.8.' },
    { unit: 2, topic: '2.6 Data reduction', name: 'Principal-component variance share', formula: 'share_i = λ_i / Σ λ_j', symbols: 'λ_i are eigenvalues of the covariance matrix, sorted descending.', condition: 'Requires numeric, standardised attributes.', example: 'Eigenvalues 4.0, 1.0 → the first component explains 4/5 = 80% of total variance.' },
    { unit: 2, topic: '2.7 Discretisation', name: 'Equal-width bin width', formula: 'w = (max − min) / k', symbols: 'k = number of bins.', condition: 'Sensitive to outliers; prefer equal-frequency or entropy-based splits for skewed data.', example: 'Income from 20,000 to 1,20,000 in 5 bins → w = 20,000; bins 20k–40k, 40k–60k, …' },
    { unit: 3, topic: '3.2 Decision trees', name: 'Entropy (information needed to classify D)', formula: 'Info(D) = − Σ p_i log₂ p_i', symbols: 'p_i = fraction of tuples in D belonging to class i.', condition: 'Uses base-2 logarithms so the unit is bits; 0 log 0 is defined as 0.', example: '9 yes, 5 no → −(9/14)log₂(9/14) − (5/14)log₂(5/14) = 0.940 bits.' },
    { unit: 3, topic: '3.2 Decision trees', name: 'Information gain', formula: 'Gain(A) = Info(D) − Info_A(D),  Info_A(D) = Σ (|D_j|/|D|) × Info(D_j)', symbols: 'D_j = partition of D where attribute A takes its j-th value.', condition: 'Gain is biased toward attributes with many distinct values — use gain ratio to correct.', example: 'Splitting on age: Info_age(D) = 0.694, so Gain(age) = 0.940 − 0.694 = 0.246 bits.' },
    { unit: 3, topic: '3.2 Decision trees', name: 'Gain ratio', formula: 'GainRatio(A) = Gain(A) / SplitInfo(A),  SplitInfo(A) = − Σ (|D_j|/|D|) log₂(|D_j|/|D|)', symbols: 'SplitInfo penalises attributes that fragment the data into many small partitions.', condition: 'Divide-by-zero when |D_j| = |D| for one branch; handle that case separately.', example: 'Gain(income) = 0.029, SplitInfo(income) = 1.557 → gain ratio 0.019.' },
    { unit: 3, topic: '3.2 Decision trees', name: 'Gini index', formula: 'Gini(D) = 1 − Σ p_i²', symbols: 'p_i = relative frequency of class i in D.', condition: 'Used by CART; a split is chosen to maximise the reduction in weighted Gini.', example: '9 yes, 5 no → Gini = 1 − (0.643² + 0.357²) = 0.459.' },
    { unit: 3, topic: '3.3 Naive Bayes', name: 'Bayes theorem', formula: 'P(C | X) = P(X | C) · P(C) / P(X)', symbols: 'C = class label, X = attribute-value vector of the record to classify.', condition: 'P(X) is the same for every class, so it can be ignored when only the ranking matters.', example: 'P(yes)·P(X|yes) = 0.643 × 0.0442 = 0.0284; P(no)·P(X|no) = 0.357 × 0.0194 = 0.0069 → predict yes.' },
    { unit: 3, topic: '3.3 Naive Bayes', name: 'Conditional independence assumption', formula: 'P(X | C) = ∏ P(x_k | C)', symbols: 'x_k is the k-th attribute value of X.', condition: 'Assumes attributes are conditionally independent given the class — rarely true, yet the classifier often works well.', example: 'P(X|yes) = 0.222 × 0.444 × 0.667 × 0.667 = 0.0442.' },
    { unit: 3, topic: '3.3 Naive Bayes', name: 'Laplace (add-one) smoothing', formula: 'P(x_k | C) = (count(x_k, C) + 1) / (count(C) + |V_k|)', symbols: '|V_k| = number of distinct values of attribute k.', condition: 'Needed whenever a zero count would otherwise force the whole product to zero.', example: '0 of 5 “no” records have credit = fair, with |V| = 2 → (0+1)/(5+2) = 0.143 instead of 0.' },
    { unit: 3, topic: '3.4 Rule-based classification', name: 'Rule accuracy and coverage', formula: 'accuracy = n_correct / n_covered,  coverage = n_covered / |D|', symbols: 'n_covered = records satisfying the rule antecedent; n_correct = those with the rule consequent.', condition: 'Rules are ranked by a metric such as accuracy, Laplace accuracy or (p−k) significance.', example: 'IF age = youth AND student = yes THEN buys = yes covers 2 records, both correct → accuracy 100%, coverage 2/14 = 14.3%.' },
    { unit: 3, topic: '3.5 Backpropagation', name: 'Sigmoid activation and its derivative', formula: 'O = 1 / (1 + e^(−I)),  O′ = O(1 − O)', symbols: 'I = weighted input sum to a unit, O = its output.', condition: 'Requires inputs and outputs scaled to [0,1] for the logistic form.', example: 'I = 0.5 → O = 0.622; derivative = 0.622 × 0.378 = 0.235.' },
    { unit: 3, topic: '3.5 Backpropagation', name: 'Weight update rule', formula: 'Δw_ji = l · Err_j · O_i,  w_ji ← w_ji + Δw_ji', symbols: 'l = learning rate, Err_j = error at output unit j, O_i = output of the preceding unit i.', condition: 'Errors at hidden layers are propagated back through the weights, hence "backpropagation".', example: 'l = 0.9, Err = 0.05, O_i = 0.332 → Δw = 0.0149.' },
    { unit: 3, topic: '3.6 SVM', name: 'Margin of a separating hyperplane', formula: 'margin = 2 / ‖w‖,  w·x + b = 0', symbols: 'w = weight vector normal to the hyperplane, b = bias.', condition: 'Linear case with the two classes linearly separable; maximise the margin = minimise ‖w‖².', example: 'w = (1, 1) → ‖w‖ = √2 = 1.414, margin = 2/1.414 = 1.414.' },
    { unit: 3, topic: '3.7 Lazy learners', name: 'k-NN distance and vote', formula: 'd(x, x_i) = √Σ (x_j − x_ij)²,  ŷ = mode{ y_i : x_i ∈ k nearest }', symbols: 'x = query point; the k training points with smallest distance vote.', condition: 'Attributes must be normalised first, otherwise a large-scale attribute dominates the distance.', example: 'k = 3 with neighbours of classes A, A, B → prediction A (2 votes to 1).' },
    { unit: 3, topic: '3.9 Prediction', name: 'Simple linear regression coefficients', formula: 'b₁ = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²),  b₀ = (Σy − b₁Σx)/n', symbols: 'x = predictor, y = response, n = number of observations.', condition: 'Assumes a linear relationship with constant-variance, independent errors.', example: 'Σx = 28, Σy = 35, Σxy = 164, Σx² = 140, n = 7 → b₁ = 0.857, b₀ = 1.571.' },
    { unit: 3, topic: '3.9 Prediction', name: 'Coefficient of determination', formula: 'R² = 1 − SS_res / SS_total', symbols: 'SS_res = Σ(y − ŷ)², SS_total = Σ(y − ȳ)².', condition: 'R² always increases when variables are added, so compare adjusted R² across models.', example: 'SS_res = 3.429, SS_total = 24.0 → R² = 0.857, i.e. 85.7% of variance explained.' },
    { unit: 3, topic: '3.10 Accuracy measures', name: 'Accuracy, precision, recall, F1', formula: 'acc = (TP+TN)/N;  P = TP/(TP+FP);  R = TP/(TP+FN);  F1 = 2PR/(P+R)', symbols: 'TP, FP, FN, TN are the four cells of the confusion matrix.', condition: 'Accuracy misleads when classes are imbalanced; report P, R and F1 together.', example: 'TP 40, FP 10, FN 15, TN 35 → acc 0.75, P 0.80, R 0.727, F1 0.762.' },
    { unit: 3, topic: '3.10 Accuracy measures', name: 'Holdout and k-fold estimates', formula: 'acc_holdout = correct / |D_test|,  acc_cv = (1/k) Σ acc_i', symbols: 'D_test is the held-out partition; k is the number of folds.', condition: 'Stratified k-fold (k = 10 is conventional) preserves class proportions in each fold.', example: '10-fold with fold accuracies 0.78, 0.82, 0.80, … → mean 0.80, spread reported as a standard deviation.' },
    { unit: 3, topic: '3.11 Ensembles', name: 'Bagging vs boosting', formula: 'bagging: ŷ = majority{ h_t(x) };  boosting: ŷ = sign( Σ α_t h_t(x) )', symbols: 'h_t = base learner, α_t = weight learned from its error.', condition: 'Bagging reduces variance (use deep, low-bias learners); boosting reduces bias (use weak learners).', example: 'AdaBoost with 10 stumps on a 2-D data set typically reaches 95%+ accuracy on a mildly non-linear boundary.' },
    { unit: 4, topic: '4.1 Proximity', name: 'Minkowski distance', formula: 'd(i, j) = ( Σ |x_if − x_jf|^p )^(1/p)', symbols: 'p = 1 gives Manhattan, p = 2 Euclidean, p → ∞ the Chebyshev (maximum) distance.', condition: 'Continuous attributes must be scaled (e.g. min-max to [0,1] or z-score).', example: 'a = (1,2), b = (4,6): Manhattan = 7, Euclidean = 5, Chebyshev = 4.' },
    { unit: 4, topic: '4.1 Proximity', name: 'Cosine similarity', formula: 'sim(a, b) = (a · b) / (‖a‖ ‖b‖)', symbols: 'a·b = dot product; ‖·‖ = Euclidean norm.', condition: 'Ignores magnitude, so it suits text vectors and sparse high-dimensional data.', example: 'a = (1,2,3,4), b = (2,4,3,1) → dot = 23, norms 5.477 and 5.477 → sim = 0.767.' },
    { unit: 4, topic: '4.1 Proximity', name: 'Jaccard coefficient for binary data', formula: 'J = f₁₁ / (f₁₁ + f₁₀ + f₀₁)', symbols: 'f₁₁ = both 1; f₁₀ = only first is 1; f₀₁ = only second is 1.', condition: 'Use when co-absence carries no information (market baskets, document terms).', example: 'f₁₁ = 2, f₁₀ = 1, f₀₁ = 1 → J = 2/4 = 0.5.' },
    { unit: 4, topic: '4.3 Partitioning', name: 'k-means objective (sum of squared errors)', formula: 'E = Σ_{i=1..k} Σ_{p ∈ C_i} ‖p − m_i‖²', symbols: 'm_i = centroid (mean) of cluster C_i.', condition: 'Converges to a local minimum; result depends on initial centroids (use k-means++ or several restarts).', example: 'Clusters with SSE 4.0 and 5.5 give total E = 9.5; a better partition would lower E.' },
    { unit: 4, topic: '4.3 Partitioning', name: 'Manhattan cost for k-medoids', formula: 'E = Σ_{i=1..k} Σ_{p ∈ C_i} |p − o_i|', symbols: 'o_i = the medoid, an actual data point closest to the cluster centre.', condition: 'Used when the mean is not meaningful (categorical or mixed data) or outliers must not dominate.', example: 'Swapping a medoid is accepted only if the total absolute deviation falls.' },
    { unit: 4, topic: '4.4 Hierarchical', name: 'Cluster-to-cluster distance (linkages)', formula: 'single: min d(a,b); complete: max d(a,b); average: mean d(a,b); Ward: merge that minimises SSE increase', symbols: 'a ∈ cluster A, b ∈ cluster B.', condition: 'Single linkage chains; complete and Ward give compact clusters; average is a compromise.', example: 'A = {1, 2}, B = {6, 8}: single = 4, complete = 7, average = 5.5.' },
    { unit: 4, topic: '4.4 Hierarchical', name: 'Silhouette coefficient', formula: 's(i) = (b(i) − a(i)) / max(a(i), b(i))', symbols: 'a(i) = mean distance to points in its own cluster; b(i) = mean distance to the nearest other cluster.', condition: 'Range −1 to 1; only meaningful for convex, well-separated clusters.', example: 'a = 1.2, b = 4.6 → s = 0.739, a well-placed point.' },
    { unit: 4, topic: '4.5 Density-based', name: 'DBSCAN core-point condition', formula: '|N_ε(p)| ≥ MinPts,  N_ε(p) = { q : dist(p, q) ≤ ε }', symbols: 'ε = neighbourhood radius, MinPts = minimum neighbourhood size.', condition: 'Single global ε struggles when clusters have very different densities (use OPTICS).', example: 'ε = 1.2, MinPts = 3: a point with 4 neighbours inside the radius is core.' },
    { unit: 4, topic: '4.7 Model-based', name: 'EM responsibility (E-step)', formula: 'γ_ij = π_j N(x_i | μ_j, Σ_j) / Σ_k π_k N(x_i | μ_k, Σ_k)', symbols: 'π_j = mixture weight, N(·) = Gaussian density.', condition: 'Iterate E and M steps until the log-likelihood change falls below a tolerance.', example: 'Two-component 1-D mixture with π = (0.5, 0.5) → responsibilities sum to 1 for every point.' },
    { unit: 4, topic: '4.10 Outliers', name: 'Grubbs test statistic', formula: 'G = max|x_i − x̄| / s', symbols: 'x̄ and s are the sample mean and standard deviation.', condition: 'Assumes approximately normal data; critical value depends on n and significance level.', example: 'n = 10, G = 2.9 exceeds the 5% critical value 2.29 → the point is an outlier.' },
    { unit: 5, topic: '5.4 Text mining', name: 'TF-IDF weight', formula: 'w(t, d) = tf(t, d) × log(N / df(t))', symbols: 'tf = term frequency in document d; df = number of documents containing t; N = corpus size.', condition: 'Log base does not matter for ranking; add smoothing when df = 0.', example: 'tf = 3, N = 1000, df = 50 → w = 3 × log(20) = 3 × 2.996 = 8.99.' },
    { unit: 5, topic: '5.4 Text mining', name: 'Cosine similarity of two documents', formula: 'sim(d_1, d_2) = (d_1 · d_2) / (‖d_1‖ ‖d_2‖)', symbols: 'd_1, d_2 are TF-IDF vectors.', condition: 'Vectors are sparse and high-dimensional; normalise before comparing.', example: 'Two documents sharing three weighted terms give a similarity close to 1 when the vectors point the same way.' },
    { unit: 5, topic: '5.5 Web mining', name: 'PageRank update', formula: 'PR(p) = (1 − d)/N + d · Σ_{q → p} PR(q)/L(q)', symbols: 'd = damping factor (usually 0.85), L(q) = out-degree of page q, N = number of pages.', condition: 'Iterate until the rank vector changes by less than a tolerance; handle dangling nodes.', example: 'With d = 0.85 and N = 3, a page with no in-links still receives 0.05 from the teleport term.' }
  ],

  glossary: [
    { t: 'Aggregation', d: 'Summarising many detailed records into fewer, coarser values (daily sales into monthly totals). A core OLAP operation and a standard data-reduction technique.', unit: 1 },
    { t: 'Apriori property', d: 'If an itemset is frequent, every subset of it is frequent; equivalently, if an itemset is infrequent, every superset is infrequent. This antimonotonicity lets Apriori prune candidates.', unit: 2 },
    { t: 'Association rule', d: 'An implication X → Y between itemsets, accepted when its support and confidence exceed user thresholds.', unit: 2 },
    { t: 'Attribute (dimension) table', d: 'In a star schema, a table describing one entity of analysis — product, customer, time — with a surrogate key and descriptive columns.', unit: 1 },
    { t: 'Backpropagation', d: 'Gradient-descent training of a multilayer neural network in which output errors are propagated backwards to update each layer\'s weights.', unit: 3 },
    { t: 'Bagging', d: 'Bootstrap aggregating: train the same learner on many bootstrap samples and vote or average. Reduces variance.', unit: 3 },
    { t: 'Binning', d: 'Discretisation by grouping a continuous attribute into intervals — equal-width, equal-frequency or by clustering.', unit: 2 },
    { t: 'BIRCH', d: 'A scalable hierarchical clustering method that summarises data in a CF-tree of cluster features and then clusters the summaries.', unit: 4 },
    { t: 'Boosting', d: 'Sequential ensembling that gives more weight to records misclassified by earlier learners; AdaBoost is the canonical example. Reduces bias.', unit: 3 },
    { t: 'Border point', d: 'In DBSCAN, a point inside the ε-neighbourhood of a core point but with fewer than MinPts neighbours itself.', unit: 4 },
    { t: 'Business intelligence', d: 'The practice of turning warehouse data into reports, dashboards and decisions; the consumer of a data warehouse.', unit: 1 },
    { t: 'Candidate itemset', d: 'An itemset proposed for counting in the current pass of Apriori, generated from frequent itemsets of the previous pass.', unit: 2 },
    { t: 'Concept hierarchy', d: 'A mapping from low-level values to higher-level concepts, e.g. city → state → country. Used to generalise data and to roll up in OLAP.', unit: 2 },
    { t: 'Confidence', d: 'For a rule A → B, the conditional probability P(B | A) estimated as support(A ∪ B)/support(A).', unit: 2 },
    { t: 'Confusion matrix', d: 'A 2×2 (or k×k) table of predicted against actual classes, from which accuracy, precision, recall and specificity are computed.', unit: 3 },
    { t: 'Constraint-based mining', d: 'Mining that respects user-specified conditions — item constraints, support constraints, or aggregate constraints such as sum(price) < 100.', unit: 2 },
    { t: 'Core point', d: 'In DBSCAN, a point with at least MinPts points (including itself) within radius ε.', unit: 4 },
    { t: 'Cross-validation', d: 'Partitioning data into k folds, training on k−1 and testing on the remaining fold, then averaging the k results.', unit: 3 },
    { t: 'Cube (data cube)', d: 'A multidimensional array of aggregated measures indexed by dimension members; the logical structure behind OLAP.', unit: 1 },
    { t: 'Data cleaning', d: 'Detecting and repairing noisy, missing, inconsistent or duplicated values before mining.', unit: 2 },
    { t: 'Data mart', d: 'A department- or subject-specific subset of a warehouse, typically smaller and tuned for one group of users.', unit: 1 },
    { t: 'Data mining', d: 'The semi-automatic discovery of previously unknown, potentially useful patterns in large data sets.', unit: 2 },
    { t: 'Data reduction', d: 'Producing a smaller representation of the data — by dimensionality, numerosity or compression — that preserves the mining result closely.', unit: 2 },
    { t: 'Data warehouse', d: 'A subject-oriented, integrated, time-variant and non-volatile collection of data organised to support management decision making (Inmon).', unit: 1 },
    { t: 'DBSCAN', d: 'Density-Based Spatial Clustering of Applications with Noise: grows clusters from core points and labels the rest as border or noise.', unit: 4 },
    { t: 'Decision tree', d: 'A classifier built by recursively partitioning data on the attribute that best separates the classes; internal nodes test attributes, leaves carry class labels.', unit: 3 },
    { t: 'Denormalisation', d: 'Deliberately introducing redundancy (for example pre-joined dimension columns) to speed up analytical queries.', unit: 1 },
    { t: 'Dice', d: 'OLAP operation selecting a sub-cube by specifying ranges on two or more dimensions.', unit: 1 },
    { t: 'Dimensional modelling', d: 'Designing a warehouse as fact tables surrounded by dimension tables, optimised for querying rather than for update.', unit: 1 },
    { t: 'Discretisation', d: 'Converting a continuous attribute into a small number of interval labels.', unit: 2 },
    { t: 'Drill-down', d: 'OLAP operation moving from a summary to more detail, typically along a concept hierarchy (year → quarter → month).', unit: 1 },
    { t: 'ELT', d: 'Extract–Load–Transform: raw data is loaded into the warehouse or lake first and transformed in place using the target engine\'s compute.', unit: 1 },
    { t: 'Ensemble', d: 'A model built by combining several base learners, e.g. bagging, boosting or stacking.', unit: 3 },
    { t: 'Entropy', d: 'A measure of impurity or uncertainty; in decision trees, the expected information needed to identify the class of a tuple.', unit: 3 },
    { t: 'ETL', d: 'Extract–Transform–Load: the pipeline that pulls data from sources, cleanses and restructures it, and loads it into the warehouse.', unit: 1 },
    { t: 'Fact table', d: 'The centre of a star schema, holding foreign keys to dimensions plus numeric measures; one row per measured event.', unit: 1 },
    { t: 'Fact constellation', d: 'A schema with several fact tables sharing dimension tables (a galaxy schema).', unit: 1 },
    { t: 'FP-growth', d: 'Frequent-pattern growth: compresses the database into an FP-tree and mines it without candidate generation.', unit: 2 },
    { t: 'Frequent itemset', d: 'An itemset whose support is at least the minimum support threshold.', unit: 2 },
    { t: 'Granularity', d: 'The level of detail stored in a fact table — the single most consequential design decision in a warehouse.', unit: 1 },
    { t: 'Holdout method', d: 'Splitting data into training and test partitions and estimating accuracy on the untouched test partition.', unit: 3 },
    { t: 'Information gain', d: 'The reduction in entropy achieved by partitioning on an attribute; the standard split criterion for ID3 and C4.5.', unit: 3 },
    { t: 'Jaccard coefficient', d: 'For binary vectors, the ratio of co-present attributes to the union of present attributes; ignores co-absence.', unit: 4 },
    { t: 'KDD', d: 'Knowledge discovery in databases: the full process of cleaning, integrating, selecting, transforming, mining, evaluating and presenting data.', unit: 2 },
    { t: 'k-fold', d: 'See cross-validation.', unit: 3 },
    { t: 'k-means', d: 'Partitioning clustering that alternates assigning points to the nearest centroid and recomputing centroids to minimise squared error.', unit: 4 },
    { t: 'k-medoids', d: 'Partitioning clustering in which each cluster is represented by an actual data point (medoid); PAM and CLARA are implementations.', unit: 4 },
    { t: 'k-NN', d: 'k-nearest neighbours: a lazy learner that classifies a record by the majority class among its k closest training records.', unit: 3 },
    { t: 'Lazy learner', d: 'A learner that stores training data and does all its work at prediction time (k-NN, case-based reasoning).', unit: 3 },
    { t: 'Lift', d: 'The ratio of a rule\'s confidence to the consequent\'s support; measures departure from independence.', unit: 2 },
    { t: 'Metadata', d: 'Data about data: definitions, lineage, transformation rules, refresh schedules, ownership and usage statistics for warehouse content.', unit: 1 },
    { t: 'MOLAP', d: 'Multidimensional OLAP: aggregates stored in a proprietary multidimensional array for fast slicing.', unit: 1 },
    { t: 'Naive Bayes', d: 'A Bayesian classifier that assumes conditional independence of attributes given the class, making the likelihood a simple product.', unit: 3 },
    { t: 'Noise', d: 'Random error or variance in measured values; removed by binning, regression or clustering.', unit: 2 },
    { t: 'Normalisation', d: 'Scaling attribute values into a common range (min-max) or to zero mean and unit variance (z-score) so that no attribute dominates a distance.', unit: 2 },
    { t: 'OLAP', d: 'Online analytical processing: fast, interactive, multidimensional analysis of aggregated warehouse data.', unit: 1 },
    { t: 'OLTP', d: 'Online transaction processing: short, frequent, concurrent read/write operations on current, highly normalised operational data.', unit: 1 },
    { t: 'Outlier', d: 'An object that deviates so much from the rest of the data that it appears generated by a different mechanism.', unit: 4 },
    { t: 'Pivot', d: 'OLAP operation that rotates the cube to change which dimensions appear as rows, columns and pages.', unit: 1 },
    { t: 'Precision and recall', d: 'Precision = TP/(TP+FP), the share of positive predictions that are right; recall = TP/(TP+FN), the share of real positives found.', unit: 3 },
    { t: 'ROLAP', d: 'Relational OLAP: aggregates computed on demand from a relational star or snowflake schema.', unit: 1 },
    { t: 'Roll-up', d: 'OLAP operation that aggregates along a concept hierarchy or removes a dimension, producing a coarser view.', unit: 1 },
    { t: 'Sampling', d: 'Selecting a representative subset of data; used both in data reduction and in evaluation (holdout, bootstrap).', unit: 2 },
    { t: 'Silhouette', d: 'A per-point measure of how well it fits its own cluster compared with the nearest other cluster; averages give a clustering quality score.', unit: 4 },
    { t: 'Slice', d: 'OLAP operation that fixes one dimension to a single value, producing a lower-dimensional view.', unit: 1 },
    { t: 'Snowflake schema', d: 'A star schema whose dimension tables are normalised into hierarchies of smaller tables, saving space at the cost of more joins.', unit: 1 },
    { t: 'Star schema', d: 'A dimensional model with one central fact table joined to denormalised dimension tables, forming a star.', unit: 1 },
    { t: 'Support', d: 'The fraction of transactions (or records) that contain an itemset.', unit: 2 },
    { t: 'Surrogate key', d: 'A system-generated integer key for a dimension member, independent of the source system\'s business key, enabling slowly changing dimensions.', unit: 1 },
    { t: 'SVM', d: 'Support vector machine: a classifier that finds the maximum-margin separating hyperplane, extended to non-linear boundaries by kernel functions.', unit: 3 },
    { t: 'TF-IDF', d: 'Term frequency × inverse document frequency: a weight that rewards terms frequent in one document but rare across the corpus.', unit: 5 },
    { t: 'Training and test error', d: 'Error on the data used to build the model versus error on unseen data; the gap indicates overfitting.', unit: 3 },
    { t: 'Web mining', d: 'Applying mining to web content, web link structure and web usage logs.', unit: 5 }
  ],

  revision: [
    {
      unit: 1,
      defs: [
        'Data warehouse: "a subject-oriented, integrated, time-variant and non-volatile collection of data in support of management\'s decision-making process" (Inmon).',
        'Data mart: a department-level subset of a warehouse.',
        'Metadata: data about data — definitions, lineage, rules, refresh policy and usage statistics.',
        'Fact table: contains foreign keys to dimensions and numeric measures; one row per measured event.',
        'Star schema: central fact table plus denormalised dimension tables.',
        'Snowflake schema: dimensions normalised into hierarchies of tables.',
        'OLAP: interactive multidimensional analysis of aggregated data.'
      ],
      mistakes: [
        'Writing "non-volatile = read only". It means data is loaded and refreshed in bulk and not updated by users; it is not a technical read-only flag.',
        'Confusing a data mart with a data warehouse: a mart is a subset for one department.',
        'Saying a star schema "has no joins". It has fewer joins than a snowflake, but the fact table is still joined to every dimension.',
        'Treating ETL and OLAP as alternatives. ETL builds the warehouse; OLAP queries it.',
        'Forgetting that grain is decided before dimensions are designed.'
      ],
      tables: [
        { title: 'OLTP vs OLAP', html: '<div class="table-wrap"><table><thead><tr><th>Aspect</th><th>OLTP</th><th>OLAP</th></tr></thead><tbody><tr><td>Purpose</td><td>Run the business</td><td>Analyse the business</td></tr><tr><td>Data</td><td>Current, detailed</td><td>Historical, aggregated</td></tr><tr><td>Operations</td><td>INSERT/UPDATE/DELETE</td><td>SELECT with aggregation</td></tr><tr><td>Users</td><td>Many clerks</td><td>Few analysts</td></tr><tr><td>Design</td><td>Normalised (3NF)</td><td>Dimensional (star/snowflake)</td></tr><tr><td>Size per operation</td><td>Few rows</td><td>Millions of rows per query</td></tr></tbody></table></div>' },
        { title: 'Star vs snowflake vs fact constellation', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Star</th><th>Snowflake</th><th>Fact constellation</th></tr></thead><tbody><tr><td>Dimensions</td><td>Denormalised</td><td>Normalised hierarchies</td><td>Shared dimensions across several facts</td></tr><tr><td>Joins</td><td>Few</td><td>Many</td><td>Few per fact, many overall</td></tr><tr><td>Space</td><td>Higher</td><td>Lower</td><td>Higher</td></tr><tr><td>Query speed</td><td>Fast</td><td>Slower</td><td>Fast per fact</td></tr><tr><td>Typical use</td><td>Most marts</td><td>Large, shared dimensions</td><td>Enterprise warehouse</td></tr></tbody></table></div>' }
      ],
      formulas: ['cuboids = 2^n', 'cells = ∏(L_i + 1)', 'fact rows = number of measured events'],
      questions: [
        'Define a data warehouse and explain its four characteristics with one example each.',
        'Draw and explain the three-tier data warehouse architecture. Where does metadata live and why?',
        'Compare star and snowflake schemas; state when you would choose each.',
        'Explain the five OLAP operations on a sales cube with a diagram.',
        'Describe the ETL process for a retail chain that must merge POS, CRM and inventory data.'
      ]
    },
    {
      unit: 2,
      defs: [
        'KDD: the process of extracting knowledge from data — cleaning, integration, selection, transformation, mining, pattern evaluation, knowledge presentation.',
        'Data mining: semi-automatic discovery of previously unknown, potentially useful patterns in large data.',
        'Frequent itemset: an itemset whose support ≥ minimum support.',
        'Support(X) = count(X)/N; Confidence(A→B) = support(A∪B)/support(A); Lift = confidence/support(B).',
        'Apriori property: any superset of an infrequent itemset is infrequent.',
        'FP-tree: a compressed prefix-tree representation of transactions used by FP-growth.'
      ],
      mistakes: [
        'Using floor instead of ceiling for the minimum support count (40% of 5 transactions means 2, not 2.0 rows rounded down).',
        'Reporting confidence as if it were symmetric; confidence(B→A) must be computed separately.',
        'Concluding that high confidence means a useful rule without checking lift.',
        'Forgetting that Apriori needs one full database pass per level.',
        'Calling discretisation a data-cleaning step; it is a reduction/transformation step.'
      ],
      tables: [
        { title: 'Apriori vs FP-growth', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Apriori</th><th>FP-growth</th></tr></thead><tbody><tr><td>Candidates</td><td>Generates and tests them</td><td>None — grows patterns from the tree</td></tr><tr><td>Database passes</td><td>One per level</td><td>Two</td></tr><tr><td>Data structure</td><td>Horizontal transactions</td><td>FP-tree (compressed prefixes)</td></tr><tr><td>Weakness</td><td>Candidate explosion, repeated scans</td><td>Tree may not fit in memory</td></tr></tbody></table></div>' },
        { title: 'Supervised vs unsupervised', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Classification</th><th>Clustering</th></tr></thead><tbody><tr><td>Labels</td><td>Known class labels</td><td>No labels</td></tr><tr><td>Goal</td><td>Predict a label</td><td>Find natural groups</td></tr><tr><td>Evaluation</td><td>Accuracy, precision, recall</td><td>Silhouette, SSE, domain judgement</td></tr><tr><td>Example</td><td>Loan default prediction</td><td>Customer segmentation</td></tr></tbody></table></div>' }
      ],
      formulas: ['support(X) = count(X)/N', 'confidence(A→B) = s(A∪B)/s(A)', 'lift = conf(A→B)/s(B)', 'χ² = Σ(o−e)²/e', 'all_conf = s(X)/max s(x_i)'],
      questions: [
        'Explain the KDD process with a diagram; state the output of each step.',
        'State and prove the Apriori property; show how it prunes candidates.',
        'Given five transactions, run Apriori at 40% support and 70% confidence and list all rules.',
        'Compare Apriori, FP-growth and ECLAT on passes, memory and candidate generation.',
        'Explain why confidence alone is insufficient and how lift and χ² improve rule selection.'
      ]
    },
    {
      unit: 3,
      defs: [
        'Classification: supervised prediction of a categorical label; prediction/regression: of a continuous value.',
        'Entropy Info(D) = −Σ p_i log₂ p_i; Gain(A) = Info(D) − Info_A(D).',
        'Naive Bayes: P(C|X) ∝ P(C)·∏P(x_k|C), assuming conditional independence.',
        'Confusion matrix cells TP, FP, FN, TN; accuracy (TP+TN)/N; precision TP/(TP+FP); recall TP/(TP+FN); F1 = harmonic mean.',
        'Backpropagation: gradient descent on multilayer networks, error propagated backwards through the sigmoid derivative O(1−O).',
        'SVM: maximum-margin hyperplane; margin = 2/‖w‖; kernels map data to a higher-dimensional space.',
        'k-NN: lazy learner, majority vote of k nearest neighbours after normalisation.'
      ],
      mistakes: [
        'Reporting accuracy on imbalanced data as if it proved a good classifier.',
        'Using the test set repeatedly to tune parameters (that is training on test data).',
        'Forgetting to normalise attributes before k-NN or SVM.',
        'Assuming naive Bayes needs independent attributes to be useful; it assumes independence, and still often works.',
        'Confusing overfitting with a high training accuracy — the diagnostic is the gap between training and test error.'
      ],
      tables: [
        { title: 'Classifier comparison', html: '<div class="table-wrap"><table><thead><tr><th>Method</th><th>Strengths</th><th>Weaknesses</th></tr></thead><tbody><tr><td>Decision tree</td><td>Interpretable, mixed data types, no scaling</td><td>Unstable, overfits, biased to many-valued attributes</td></tr><tr><td>Naive Bayes</td><td>Fast, few parameters, good for text</td><td>Independence assumption, zero-count problem</td></tr><tr><td>Backpropagation</td><td>Learns complex non-linear boundaries</td><td>Slow, many hyperparameters, black box</td></tr><tr><td>SVM</td><td>Strong in high dimensions, margin theory</td><td>Kernel and C tuning, slow on large n</td></tr><tr><td>k-NN</td><td>No training, multi-class, non-linear</td><td>Slow prediction, sensitive to scaling and irrelevant features</td></tr></tbody></table></div>' },
        { title: 'Evaluation methods', html: '<div class="table-wrap"><table><thead><tr><th>Method</th><th>Idea</th><th>Note</th></tr></thead><tbody><tr><td>Holdout</td><td>Train/test split (e.g. 2/3–1/3)</td><td>Cheap, high variance on small data</td></tr><tr><td>Random subsampling</td><td>Repeat holdout k times, average</td><td>Overlapping test sets</td></tr><tr><td>k-fold CV</td><td>k−1 folds train, 1 test, rotate</td><td>k = 10 conventional; stratified preferred</td></tr><tr><td>Bootstrap</td><td>Sample with replacement, .632 estimate</td><td>Useful for very small data sets</td></tr></tbody></table></div>' }
      ],
      formulas: ['Info(D) = −Σ p_i log₂ p_i', 'Gain(A) = Info(D) − Σ(|D_j|/|D|)Info(D_j)', 'GainRatio = Gain/SplitInfo', 'Gini = 1 − Σ p_i²', 'P(C|X) ∝ P(C)∏P(x_k|C)', 'acc = (TP+TN)/N', 'P = TP/(TP+FP)', 'R = TP/(TP+FN)', 'F1 = 2PR/(P+R)', 'margin = 2/‖w‖', 'b₁ = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²)'],
      questions: [
        'Build a decision tree for the 14-record buys_computer data set using information gain; show all entropy calculations.',
        'Explain naive Bayes with a worked posterior calculation and discuss the independence assumption.',
        'Derive the backpropagation weight-update rule for one output unit.',
        'Compare decision trees, SVM, k-NN and naive Bayes on interpretability, data preparation and scalability.',
        'Explain holdout, k-fold cross-validation and bootstrap; state when each is preferred.',
        'Define accuracy, precision, recall and F1 and show why accuracy alone is misleading on imbalanced data.'
      ]
    },
    {
      unit: 4,
      defs: [
        'Clustering: grouping unlabelled objects so that objects in a group are similar and objects in different groups are dissimilar.',
        'k-means objective: minimise E = Σ_i Σ_{p∈C_i} ‖p − m_i‖², alternating assignment and centroid update.',
        'k-medoids (PAM): centres are actual points; minimises sum of absolute deviations.',
        'AGNES: agglomerative; DIANA: divisive hierarchical clustering.',
        'DBSCAN: core point if |N_ε(p)| ≥ MinPts; clusters are maximal density-connected sets.',
        'Outlier: an object that deviates so much that it looks generated by another mechanism.'
      ],
      mistakes: [
        'Choosing k by eye without a criterion (elbow on SSE, silhouette, domain knowledge).',
        'Running k-means on unscaled attributes or on non-convex clusters and blaming the algorithm.',
        'Thinking hierarchical clustering gives one clustering; it gives a dendrogram you cut.',
        'Saying DBSCAN needs k. It needs ε and MinPts.',
        'Treating outliers as errors to delete; in fraud detection the outlier is the signal.'
      ],
      tables: [
        { title: 'Clustering method families', html: '<div class="table-wrap"><table><thead><tr><th>Family</th><th>Representatives</th><th>Shape assumed</th><th>Needs k</th></tr></thead><tbody><tr><td>Partitioning</td><td>k-means, k-medoids, CLARA</td><td>Convex, similar size</td><td>Yes</td></tr><tr><td>Hierarchical</td><td>AGNES, DIANA, BIRCH, CURE</td><td>Any (via linkage)</td><td>No (cut later)</td></tr><tr><td>Density</td><td>DBSCAN, OPTICS, DENCLUE</td><td>Arbitrary, with noise</td><td>No (ε, MinPts)</td></tr><tr><td>Grid</td><td>STING, CLIQUE</td><td>Grid cells, subspaces</td><td>No</td></tr><tr><td>Model-based</td><td>EM/GMM, SOM, COBWEB</td><td>Probabilistic / neural</td><td>Components</td></tr></tbody></table></div>' },
        { title: 'Linkage measures', html: '<div class="table-wrap"><table><thead><tr><th>Linkage</th><th>Distance between clusters</th><th>Behaviour</th></tr></thead><tbody><tr><td>Single (MIN)</td><td>closest pair</td><td>Chains, handles non-convex shapes</td></tr><tr><td>Complete (MAX)</td><td>farthest pair</td><td>Compact clusters, sensitive to outliers</td></tr><tr><td>Average</td><td>mean of all pairs</td><td>Compromise, robust</td></tr><tr><td>Ward</td><td>merge minimising SSE increase</td><td>Compact, Euclidean only</td></tr></tbody></table></div>' }
      ],
      formulas: ['E = Σ_i Σ_{p∈C_i} ‖p − m_i‖²', 'd = (Σ|x_if − x_jf|^p)^(1/p)', 'cos = a·b/(‖a‖‖b‖)', 'J = f₁₁/(f₁₁+f₁₀+f₀₁)', 's(i) = (b−a)/max(a,b)', '|N_ε(p)| ≥ MinPts'],
      questions: [
        'Run k-means by hand on the eight points (2,10), (2,5), (8,4), (5,8), (7,5), (6,4), (1,2), (4,9) with k = 3 and initial centres (2,10), (5,8), (1,2); show two iterations.',
        'Explain the five families of clustering methods with one algorithm each.',
        'Compare single, complete, average and Ward linkage; show the dendrogram for a small example.',
        'Explain DBSCAN with core, border and noise points, and its parameter sensitivity.',
        'Describe three outlier-detection approaches: statistical, distance-based and density-based.',
        'Explain how BIRCH and CLIQUE address high-dimensional and large-scale data.'
      ]
    },
    {
      unit: 5,
      defs: [
        'Complex data: data with non-standard structure — spatial, temporal, multimedia, text, web, graph.',
        'Spatial data mining: pattern extraction from spatial databases using spatial proximity and spatial hierarchies.',
        'Text mining: knowledge discovery from unstructured text — tokenise, remove stop words, stem, weight (TF-IDF), then classify, cluster or extract topics.',
        'Web mining: content mining (page text), structure mining (links, PageRank) and usage mining (clickstreams).',
        'Multimedia mining: similarity search on images, audio and video using extracted features.'
      ],
      mistakes: [
        'Treating text as numeric without vectorising it.',
        'Using plain Euclidean distance on unnormalised TF vectors.',
        'Assuming PageRank measures relevance; it measures link-based importance.',
        'Confusing web usage mining with web analytics reports — usage mining builds models, analytics reports numbers.'
      ],
      tables: [
        { title: 'Three kinds of web mining', html: '<div class="table-wrap"><table><thead><tr><th>Type</th><th>Data used</th><th>Typical task</th></tr></thead><tbody><tr><td>Content</td><td>Page text, tags</td><td>Classification, clustering, topic extraction</td></tr><tr><td>Structure</td><td>Hyperlinks, graph</td><td>PageRank, HITS, community detection</td></tr><tr><td>Usage</td><td>Server logs, clickstream</td><td>Session analysis, recommender input</td></tr></tbody></table></div>' }
      ],
      formulas: ['w(t,d) = tf × log(N/df)', 'cos(d₁,d₂) = d₁·d₂/(‖d₁‖‖d₂‖)', 'PR(p) = (1−d)/N + d·Σ PR(q)/L(q)'],
      questions: [
        'What makes data "complex"? Explain multidimensional analysis of complex objects.',
        'Describe spatial data mining tasks and the role of spatial hierarchies.',
        'Outline a text-mining pipeline from raw documents to a classifier.',
        'Explain the three categories of web mining with an application of each.',
        'How does multimedia data mining differ from mining relational data?'
      ]
    }
  ]
};
