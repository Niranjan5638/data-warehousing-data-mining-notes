/* Question bank — used by practice.html and mock.html.
   a = index of the correct option (0-based). */
window.DWM_QUESTIONS = [
  /* ---------------- Module 1 ---------------- */
  { m: 1, t: 'OLAP vs OLTP', d: 'easy', q: 'Which property distinguishes an OLAP system from an OLTP system?',
    o: ['It is optimised for many small concurrent transactions', 'It is optimised for complex read queries over large volumes of historical data', 'It stores only the current state of the data', 'It normalises every table to third normal form'],
    a: 1, why: 'OLTP systems are tuned for short, frequent writes and keep current state; OLAP systems are tuned for large scans and aggregations over history, and are typically denormalised into a star schema.' },

  { m: 1, t: 'Data warehouse characteristics', d: 'easy', q: 'A data warehouse is described as non-volatile. What does that mean?',
    o: ['It never loses data in a power failure', 'Data is loaded and queried but not updated or deleted in place', 'It stores data in read-only optical media', 'It keeps only one version of each record'],
    a: 1, why: 'Non-volatile means that once data is loaded it is not updated row by row or deleted; it is retained for query. Corrections arrive as new loads, not as in-place edits.' },

  { m: 1, t: 'Data warehouse characteristics', d: 'medium', q: 'A warehouse stores the same product under three different source codes from three legacy systems, resolved to one warehouse key. Which characteristic does this demonstrate?',
    o: ['Time-variant', 'Subject-oriented', 'Integrated', 'Non-volatile'],
    a: 2, why: 'Integration is the resolution of inconsistencies in naming, coding and units across sources into a single consistent representation.' },

  { m: 1, t: 'Schemas', d: 'medium', q: 'In a star schema, where are the numeric measures stored?',
    o: ['In the dimension tables', 'In the fact table', 'In a separate measure catalogue', 'In the metadata repository'],
    a: 1, why: 'The fact table holds the foreign keys to each dimension plus the numeric measures, one row per business event. Dimension tables hold the descriptive attributes.' },

  { m: 1, t: 'Schemas', d: 'medium', q: 'A snowflake schema differs from a star schema because:',
    o: ['It has no fact table', 'Its dimension tables are normalised into multiple related tables', 'It stores fewer measures', 'It cannot be queried with SQL'],
    a: 1, why: 'Snowflaking normalises dimension hierarchies into separate tables, saving space and removing redundancy at the cost of more joins and slower queries.' },

  { m: 1, t: 'Slowly changing dimensions', d: 'hard', q: 'A customer moves from Mumbai to Delhi. You must keep both addresses and be able to report historical sales by the address at the time of sale. Which SCD type do you use?',
    o: ['Type 1 — overwrite', 'Type 2 — add a new row with validity dates', 'Type 3 — add a previous-value column', 'Type 0 — never change'],
    a: 1, why: 'Type 2 preserves full history by inserting a new dimension row with new surrogate key and effective dates, so past fact rows still point at the old address. Type 1 loses history; Type 3 keeps only one previous value.' },

  { m: 1, t: 'Architecture', d: 'medium', q: 'What is a dependent data mart?',
    o: ['A mart built directly from source systems', 'A mart fed from the central enterprise data warehouse', 'A mart that has no dimensions', 'A mart shared between two departments'],
    a: 1, why: 'Dependent marts draw from the central warehouse, so they stay consistent with it. Independent marts are built straight from sources and tend to drift.' },

  { m: 1, t: 'ETL', d: 'medium', q: 'Change data capture (CDC) is used primarily to:',
    o: ['Compress the warehouse', 'Identify only the rows that changed since the last load', 'Encrypt data in transit', 'Rebuild the schema automatically'],
    a: 1, why: 'CDC finds new and modified rows using logs, timestamps or sequence numbers, so incremental extraction avoids rescanning entire source tables.' },

  { m: 1, t: 'Metadata', d: 'medium', q: 'Which type of metadata answers the question "what does this column mean to the business"?',
    o: ['Technical metadata', 'Operational metadata', 'Business metadata', 'Structural metadata'],
    a: 2, why: 'Business metadata carries definitions, owners, business rules and allowed values. Technical metadata is about storage and layout; operational metadata is about load runs and row counts.' },

  { m: 1, t: 'OLAP operations', d: 'easy', q: 'Which OLAP operation moves from a summary to a finer level of detail?',
    o: ['Roll-up', 'Drill-down', 'Slice', 'Pivot'],
    a: 1, why: 'Drill-down navigates from a more general level to a more detailed one, for example from year to quarter to month. Roll-up is the reverse.' },

  { m: 1, t: 'OLAP operations', d: 'medium', q: 'Selecting a single value of one dimension, producing a sub-cube, is called:',
    o: ['Dice', 'Pivot', 'Slice', 'Roll-up'],
    a: 2, why: 'A slice fixes one dimension to a single value. Dice fixes two or more dimensions to sets of values, producing a smaller sub-cube.' },

  { m: 1, t: 'OLAP storage', d: 'hard', q: 'Which OLAP storage model pre-computes cubes and typically offers the fastest query response?',
    o: ['ROLAP', 'MOLAP', 'HOLAP', 'DOLAP'],
    a: 1, why: 'MOLAP stores pre-aggregated multidimensional arrays, giving the fastest reads but limited scalability and longer load times. ROLAP queries the relational store directly.' },

  { m: 1, t: 'Cuboids', d: 'hard', q: 'How many cuboids can be computed from a cube with 4 dimensions?',
    o: ['4', '8', '16', '24'],
    a: 2, why: 'Each dimension is either present or aggregated away, giving 2^4 = 16 combinations including the base cuboid and the all-dimension apex.' },

  /* ---------------- Module 2 ---------------- */
  { m: 2, t: 'KDD', d: 'easy', q: 'In the KDD process, which step comes immediately before data mining?',
    o: ['Knowledge presentation', 'Data preprocessing and transformation', 'Pattern evaluation', 'Data selection from the warehouse'],
    a: 1, why: 'KDD runs: selection, preprocessing, transformation, data mining, pattern evaluation, knowledge presentation. Preprocessing and transformation prepare the data that the mining step consumes.' },

  { m: 2, t: 'Preprocessing', d: 'medium', q: 'Which data quality dimension refers to whether the same fact is recorded the same way across sources?',
    o: ['Accuracy', 'Completeness', 'Consistency', 'Timeliness'],
    a: 2, why: 'Consistency is about agreement between sources and over time. Accuracy is correctness against reality, completeness is absence of missing values, timeliness is freshness.' },

  { m: 2, t: 'Data cleaning', d: 'medium', q: 'Equal-frequency (equal-depth) binning differs from equal-width binning because:',
    o: ['It puts the same number of values in each bin', 'It uses the same value range for each bin', 'It removes outliers automatically', 'It works only on categorical data'],
    a: 0, why: 'Equal-frequency binning partitions the sorted values so each bin holds roughly the same count, which handles skewed data better. Equal-width uses equal ranges and can leave bins empty.' },

  { m: 2, t: 'Normalisation', d: 'medium', q: 'Min-max normalisation maps a value v to:',
    o: ['(v − mean) / standard deviation', '(v − min) / (max − min)', 'v / 10^j', '(v − median) / IQR'],
    a: 1, why: 'Min-max scales linearly onto [0,1] using the observed range. The second option is z-score, the third is decimal scaling.' },

  { m: 2, t: 'Normalisation', d: 'hard', q: 'A value of 60 is normalised by z-score to 1.5. What does this mean?',
    o: ['It is 1.5 times the maximum', 'It lies 1.5 standard deviations above the mean', 'It is the 1.5th percentile', 'It is 1.5 units above the minimum'],
    a: 1, why: 'The z-score is the number of standard deviations from the mean, so 1.5 means 1.5 standard deviations above it. The sign gives the direction.' },

  { m: 2, t: 'Data reduction', d: 'medium', q: 'Which of these is a numerosity reduction technique rather than a dimensionality reduction technique?',
    o: ['Principal component analysis', 'Attribute subset selection', 'Histograms and sampling', 'Wavelet transform'],
    a: 2, why: 'Numerosity reduction reduces the number of rows or data volume (histograms, sampling, clustering, regression). Dimensionality reduction reduces the number of columns.' },

  { m: 2, t: 'Discretisation', d: 'hard', q: 'Entropy-based discretisation chooses a split point by:',
    o: ['Dividing the range into equal widths', 'Selecting the cut that minimises the resulting weighted entropy', 'Taking the median of the attribute', 'Using the mean of the class labels'],
    a: 1, why: 'It evaluates candidate cut points and picks the one that gives the greatest information gain, which is equivalent to minimising the weighted entropy of the two resulting intervals.' },

  { m: 2, t: 'Association rules', d: 'easy', q: 'The support of a rule X → Y is:',
    o: ['The fraction of transactions containing X that also contain Y', 'The fraction of all transactions containing both X and Y', 'The ratio of confidence to the base rate of Y', 'The number of items in X plus the number in Y'],
    a: 1, why: 'Support of the rule is the support of the combined itemset X ∪ Y. The first option describes confidence.' },

  { m: 2, t: 'Association rules', d: 'medium', q: 'A rule has confidence 0.80 and lift 0.90. What should you conclude?',
    o: ['The rule is strong and useful', 'The rule is misleading because the consequent is already more frequent than the rule suggests', 'The rule has negative support', 'The rule cannot be generated by Apriori'],
    a: 1, why: 'Lift below 1 means the consequent occurs more often overall than it does when the antecedent is present, so X actually reduces the chance of Y. High confidence alone is not evidence of a useful rule.' },

  { m: 2, t: 'Apriori', d: 'medium', q: 'The Apriori property states that:',
    o: ['Every frequent itemset has frequent supersets', 'Every subset of a frequent itemset is frequent', 'Support always increases as itemsets grow', 'Confidence is always greater than support'],
    a: 1, why: 'If an itemset is frequent then all of its subsets must be at least as frequent. Equivalently, if a subset is infrequent then every superset is infrequent, which is what makes pruning valid.' },

  { m: 2, t: 'Apriori', d: 'hard', q: 'In Apriori, candidate 3-itemsets are pruned before counting when:',
    o: ['They contain more than three items', 'Any of their 2-item subsets is not frequent', 'Their support is zero', 'They contain a negative item'],
    a: 1, why: 'This is the Apriori property applied as a subset test: a 3-itemset whose 2-subset was already found infrequent cannot possibly be frequent, so it is discarded without scanning the database.' },

  { m: 2, t: 'FP-Growth', d: 'hard', q: 'The main advantage of FP-Growth over Apriori is that it:',
    o: ['Needs no minimum support threshold', 'Avoids candidate generation by compressing the database into an FP-tree', 'Always produces fewer rules', 'Works only on numeric data'],
    a: 1, why: 'FP-Growth builds a compressed FP-tree in two database scans and mines it recursively, so it avoids the repeated candidate-generation-and-test cycles that make Apriori expensive.' },

  { m: 2, t: 'Itemset types', d: 'hard', q: 'A closed frequent itemset is one that:',
    o: ['Has no frequent superset with the same support', 'Has no frequent superset at all', 'Appears in every transaction', 'Contains only one item'],
    a: 0, why: 'Closed means no proper superset has the same support. Maximal is the stronger condition: no frequent superset at all. Every maximal itemset is closed, not the reverse.' },

  { m: 2, t: 'Correlation', d: 'hard', q: 'For a 2x2 contingency table with one degree of freedom, the chi-square value is compared against which critical value at the 5% significance level?',
    o: ['1.645', '3.841', '5.991', '9.488'],
    a: 1, why: 'With df = 1 the 5% critical value is 3.841. A computed chi-square above it indicates the two variables are not independent, so the itemsets are correlated.' },

  /* ---------------- Module 3 ---------------- */
  { m: 3, t: 'Classification basics', d: 'easy', q: 'Classification differs from prediction because classification:',
    o: ['Uses unsupervised learning', 'Predicts a categorical label rather than a continuous value', 'Never needs training data', 'Always has two classes'],
    a: 1, why: 'Classification assigns a discrete label; prediction in this syllabus means estimating a continuous numeric value, which is regression.' },

  { m: 3, t: 'Overfitting', d: 'medium', q: 'A model has 99% training accuracy and 61% test accuracy. This is:',
    o: ['Underfitting', 'Overfitting', 'A well-fitted model', 'A data quality problem'],
    a: 1, why: 'The large gap between training and test performance is the signature of overfitting: the model has memorised the training data including its noise.' },

  { m: 3, t: 'Decision trees', d: 'easy', q: 'The entropy of a node containing 6 positives and 6 negatives, for a two-class problem, is:',
    o: ['0 bits', '0.5 bits', '1 bit', '2 bits'],
    a: 2, why: 'H = −(0.5 log2 0.5 + 0.5 log2 0.5) = 1 bit. For two classes entropy is maximised at an even split and is 0 for a pure node.' },

  { m: 3, t: 'Decision trees', d: 'medium', q: 'Information gain is computed as:',
    o: ['Entropy of the parent plus the weighted entropy of the children', 'Entropy of the parent minus the weighted entropy of the children', 'The average of the children entropies', 'The maximum child entropy'],
    a: 1, why: 'Gain = H(parent) − Σ (|Sv|/|S|) H(Sv). The subtracted term is the information taken — the entropy that remains after the split.' },

  { m: 3, t: 'Decision trees', d: 'hard', q: 'Gain ratio was introduced in C4.5 because information gain is biased toward:',
    o: ['Attributes with many distinct values', 'Attributes with only two values', 'Numeric attributes only', 'Attributes with missing values'],
    a: 0, why: 'An attribute with many values splits the data into many small pure branches and scores a high gain. Gain ratio divides by split information to penalise this.' },

  { m: 3, t: 'Naive Bayes', d: 'medium', q: 'The "naive" in naive Bayes refers to:',
    o: ['The assumption that all features are conditionally independent given the class', 'The assumption that all classes are equally likely', 'The use of a simplified training algorithm', 'The absence of a prior probability'],
    a: 0, why: 'It assumes features are independent within each class, which lets the joint likelihood factorise into a product of one-dimensional terms. The assumption is usually false but often works in practice.' },

  { m: 3, t: 'Naive Bayes', d: 'hard', q: 'A feature value never occurs with a class in the training data. Without smoothing, what happens to the posterior?',
    o: ['It becomes 1', 'The whole product becomes zero for that class', 'It is ignored', 'The prior is used instead'],
    a: 1, why: 'A zero likelihood makes the entire product zero regardless of all other evidence. Laplace smoothing adds a small count to every cell so no likelihood is exactly zero.' },

  { m: 3, t: 'Backpropagation', d: 'medium', q: 'In backpropagation, weights are updated:',
    o: ['In the direction of the gradient', 'In the direction opposite to the gradient', 'Randomly', 'Only at the output layer'],
    a: 1, why: 'Gradient descent steps against the gradient to reduce the loss: w := w − η ∂L/∂w. The learning rate η controls the step size.' },

  { m: 3, t: 'SVM', d: 'medium', q: 'A support vector is:',
    o: ['Any correctly classified point', 'A training point lying on or inside the margin', 'A misclassified point', 'The point closest to the origin'],
    a: 1, why: 'Support vectors lie on or within the margin and are the only points that determine the boundary; in the dual formulation only they have non-zero alpha.' },

  { m: 3, t: 'SVM', d: 'hard', q: 'Decreasing the soft-margin parameter C tends to:',
    o: ['Narrow the margin and fit the training data more closely', 'Widen the margin and tolerate more violations', 'Have no effect on the margin', 'Remove the need for a kernel'],
    a: 1, why: 'C is the penalty for margin violations. Small C makes violations cheap, so the model prefers a wide margin — more bias, less variance. Large C produces a narrow, tightly fitting margin.' },

  { m: 3, t: 'KNN', d: 'medium', q: 'With k = 1, KNN typically:',
    o: ['Underfits', 'Has zero training error but high variance', 'Predicts the majority class always', 'Requires a kernel'],
    a: 1, why: 'The single nearest neighbour of a training point is itself, so training error is zero. But the boundary follows every point including noise, giving high variance.' },

  { m: 3, t: 'KNN', d: 'hard', q: 'Before applying KNN with Euclidean distance, features should be:',
    o: ['Discretised into equal-width bins', 'Normalised to comparable scales', 'Sorted by variance', 'Converted to binary'],
    a: 1, why: 'Euclidean distance sums squared differences, so a feature measured in thousands dominates one measured in single digits. Scaling makes the distance meaningful.' },

  { m: 3, t: 'Metrics', d: 'medium', q: 'A model has TP = 40, FP = 10, FN = 15, TN = 35. Its recall is:',
    o: ['0.800', '0.727', '0.750', '0.762'],
    a: 1, why: 'Recall = TP / (TP + FN) = 40 / 55 = 0.727. Precision would be 40/50 = 0.800 and accuracy (40+35)/100 = 0.750.' },

  { m: 3, t: 'Metrics', d: 'hard', q: 'On a dataset with 1% positives, a model that always predicts negative achieves:',
    o: ['High accuracy and zero recall', 'High recall and low precision', 'High F1', 'Undefined accuracy'],
    a: 0, why: 'It is correct 99% of the time so accuracy is high, but it never identifies a positive so recall is zero. This is why accuracy alone is unsuitable for imbalanced data.' },

  { m: 3, t: 'Metrics', d: 'medium', q: 'F1 score is the:',
    o: ['Arithmetic mean of precision and recall', 'Harmonic mean of precision and recall', 'Geometric mean of precision and recall', 'Maximum of precision and recall'],
    a: 1, why: 'F1 = 2PR/(P+R), the harmonic mean. It is pulled toward the smaller of the two, so a model excellent on one and poor on the other scores badly.' },

  { m: 3, t: 'Evaluation', d: 'medium', q: 'In 10-fold cross-validation on 1000 records, each fold is trained on:',
    o: ['900 records and tested on 100', '100 records and tested on 900', '1000 records and tested on 1000', '500 records and tested on 500'],
    a: 0, why: 'The data is split into 10 equal parts; each part is the test set once while the other nine (900 records) form the training set. The ten results are averaged.' },

  { m: 3, t: 'Evaluation', d: 'hard', q: 'Stratified k-fold cross-validation differs from plain k-fold because it:',
    o: ['Uses a different random seed each time', 'Keeps the class proportions approximately equal in every fold', 'Trains on the test set', 'Requires more folds'],
    a: 1, why: 'Stratification preserves the class distribution in each fold, which matters greatly when classes are imbalanced — a plain fold could contain no positives at all.' },

  { m: 3, t: 'Ensembles', d: 'medium', q: 'Bagging primarily reduces:',
    o: ['Bias', 'Variance', 'The number of features', 'Training time'],
    a: 1, why: 'Bagging trains models on bootstrap samples and averages them. Averaging independent high-variance models cancels much of the variance. Boosting is the technique that mainly reduces bias.' },

  { m: 3, t: 'Ensembles', d: 'hard', q: 'In AdaBoost, after a weak learner makes errors, the weights of the misclassified examples are:',
    o: ['Decreased', 'Increased', 'Left unchanged', 'Set to zero'],
    a: 1, why: 'Misclassified examples get their weights increased so the next weak learner concentrates on the hard cases. Correctly classified examples have their weights decreased.' },

  { m: 3, t: 'Model selection', d: 'medium', q: 'Hyperparameters should be tuned on:',
    o: ['The training set', 'The validation set', 'The test set', 'The whole dataset'],
    a: 1, why: 'Tuning on the test set leaks information from it into the model and makes the reported score optimistic. The test set is used once, at the end, to report final performance.' },

  { m: 3, t: 'Model selection', d: 'hard', q: 'A model with the lowest training error is:',
    o: ['Always the best model', 'Not necessarily the best — it may have overfitted', 'Always underfitted', 'Always the simplest'],
    a: 1, why: 'Training error falls as model complexity rises, but generalisation error is U-shaped. The best model minimises validation or test error, not training error.' },

  { m: 3, t: 'Rule-based', d: 'medium', q: 'The coverage of a rule is:',
    o: ['The fraction of the antecedent matches that also match the consequent', 'The number of examples matching the antecedent', 'The number of rules in the ruleset', 'The fraction of the dataset covered by the tree'],
    a: 1, why: 'Coverage (support of the antecedent) is n_antecedent / |D|, the share of examples the rule applies to. Accuracy is n_both / n_antecedent — the fraction of those it gets right.' },

  { m: 3, t: 'Prediction', d: 'medium', q: 'In linear regression, a residual is:',
    o: ['The predicted value', 'The difference between the observed and predicted value', 'The slope coefficient', 'The variance of the features'],
    a: 1, why: 'The residual is the vertical distance from the observed point to the fitted line. Least squares chooses the coefficients that minimise the sum of squared residuals.' },

  { m: 3, t: 'Regression metrics', d: 'hard', q: 'R-squared can be negative on a test set. When does this happen?',
    o: ['Never — it is bounded in [0,1]', 'When the model performs worse than always predicting the mean', 'When the data is normally distributed', 'When there are more than two features'],
    a: 1, why: 'R² = 1 − SSres/SStot. If the model is worse than the mean predictor, SSres exceeds SStot and the ratio exceeds 1, so R² is negative. The [0,1] bound only holds on the data used for fitting.' }
];
