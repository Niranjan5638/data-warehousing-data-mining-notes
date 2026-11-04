# Data Warehousing and Data Mining — Complete Class Notes

An interactive study platform covering the full three-module Data Warehousing and Data Mining syllabus: a semester-long textbook, an examination preparation system, and a set of working interactive labs.

## Contents

| Page | What it is |
|---|---|
| `index.html` | Learning dashboard, progress, module overview |
| `topics/module-1.html` | Module 1 — Data Warehousing and Business Analysis (9 topics) |
| `topics/module-2.html` | Module 2 — Data Mining and Preprocessing (9 topics) |
| `topics/module-3.html` | Module 3 — Classification and Prediction (15 topics) |
| `labs.html` | Seven interactive simulations |
| `sql.html` | SQL playground running SQLite in the browser |
| `practice.html` | 45-question bank plus long-form questions with model answers |
| `mock.html` | Timed mock tests |
| `revision.html` | Formula sheet, comparison tables, common mistakes |
| `glossary.html` | ~100 terms defined |

## Syllabus coverage

All 33 syllabus sections are present, none left as a heading:

- **Module 1 (9)** — introduction, components, building, architecture, schemas, ETL, metadata, reporting, OLAP
- **Module 2 (9)** — introduction and functionalities, preprocessing, cleaning, integration and transformation, reduction, discretisation, system architecture, classification of systems, association rule mining
- **Module 3 (15)** — introduction, issues, decision trees, Bayesian classification, rule-based, backpropagation, SVM, associative classification, lazy learners, other methods, prediction, accuracy measures, evaluation, ensembles, model selection

## Interactive labs

All seven run the real algorithm in the browser — nothing is a screenshot.

1. **Architecture explorer** — click any component of a warehouse architecture
2. **OLAP cube simulator** — roll-up, drill-down, slice, dice, pivot on live sales data
3. **Apriori visualizer** — change support and confidence, watch candidate generation and pruning, see lift for every rule
4. **Decision tree lab** — entropy and information gain computed live for all four attributes
5. **Naive Bayes calculator** — every conditional probability and the normalised posterior
6. **SVM visualizer** — add points, watch the maximum-margin boundary and support vectors
7. **KNN explorer** — move the query point, change k, see the vote

## Architecture

```
.
├── index.html            dashboard
├── topics/               three module pages
├── labs.html  sql.html  practice.html  mock.html  revision.html  glossary.html
├── assets/
│   ├── style.css         design system, light and dark, print
│   ├── app.js            core + six visualizers
│   ├── quiz.js           question bank renderer + mock engine
│   ├── questions.js      45-question bank
│   └── sql.js            SQL playground (sql.js / SQLite WASM)
├── content/              source fragments the pages are built from
└── build.py              generator
```

Rebuild after editing content:

```bash
python3 build.py
```

## Dependencies

| Library | Used for | If unreachable |
|---|---|---|
| Google Fonts | Typography | System fonts |
| MathJax 3 | LaTeX equations | Readable plain notation |
| sql.js 1.10 (SQL page only) | SQLite in the browser | Sample queries are printed on the page |

No framework, no bundler, no build step required to serve.

## Honest limitations

- The SQL playground fetches the SQLite engine from a CDN on first load. Everything else works offline once cached.
- The SVM lab trains a linear classifier by gradient descent on hinge loss. It is a genuine maximum-margin demonstration, but not a quadratic-programming solver, so it will not reproduce an exact hand-computed dual solution.
- SQLite does not support `GROUP BY ROLLUP`; the roll-up sample uses `UNION ALL` with a grand-total row and the page explains the difference.
- Progress is stored in `localStorage`, per browser and per device. There is no account and no server.

## Sources

The course syllabus and lecture decks defined the scope. Where the lecture material was thin — star and snowflake schemas, Apriori and FP-Growth, and Module 3 beyond KNN — content was written from Han & Kamber, *Data Mining: Concepts and Techniques* (3rd ed.) and Berson & Smith, *Data Warehousing, Data Mining and OLAP*. No citations are fabricated; the two textbooks above are the only external references relied on.

## Licence

No licence file is included. The study text is the author's own work; the reference textbooks named above remain under their publishers' copyright and are not reproduced here.
