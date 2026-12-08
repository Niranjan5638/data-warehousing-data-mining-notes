# Data Warehousing and Data Mining — Interactive Study Portal

A syllabus-mapped learning platform for **DS-F-1003, Data Warehousing and Mining** (M.Tech in Data Science, Semester I, Department of Information Technology, IIIT Bhopal).

**Live site:** https://niranjan5638.github.io/data-warehousing-data-mining-notes/

**Repository:** https://github.com/Niranjan5638/data-warehousing-data-mining-notes (served from the `main` branch root by GitHub Pages). The previous version of that site is preserved on the branch `backup-before-dwdm-portal-2026-12-09`.

Everything is static: plain HTML, CSS and JavaScript with no build step, no framework and no external CDN. Open `index.html` in any modern browser, or serve the folder with any static file server.

---

## What is inside

| Section | Contents |
|---|---|
| **Home** | Course facts, learning objectives and outcomes, module cards with live progress, recently opened topics, quick access |
| **Syllabus map** | All five modules with the syllabus wording, every topic and subtopic, and a per-topic completion indicator |
| **Unit pages** | Topic cards for each module with status dots and summaries |
| **Topic pages (48)** | Why-it-matters, definitions, worked explanations, inline SVG diagrams, tables, formulas, industry notes, common mistakes, summary; per-topic status, bookmark, private notes, print view, on-page table of contents, previous/next navigation |
| **Solved examples (55)** | Filter by unit, topic, numerical/conceptual and difficulty; problem → numbered solution → answer → verification |
| **Question bank (336)** | 192 MCQs with explanations and difficulty, 96 short-answer and 48 long-answer questions with model answers; filterable by unit, type and topic; MCQ practice mode |
| **Practice quiz** | Randomised MCQ sets (5–20 questions) by unit and difficulty, instant feedback, score, full review, retry, attempt history |
| **Formula sheet (42)** | Formula, symbol meanings, validity conditions and a worked number for each |
| **Glossary (73)** | Alphabetical, searchable, tagged by unit |
| **Revision centre** | Per-unit definitions to reproduce exactly, comparison tables, formula lists, common mistakes, priority questions |
| **Interactive labs (10)** | Apriori, k-NN, k-means, DBSCAN, entropy/information gain, naive Bayes, least-squares regression, confusion-matrix metrics, proximity measures, OLAP cube operations |
| **My progress** | Overall and unit-wise completion, bookmarks, notes, quiz history, JSON export, reset |

### Interactive labs

All ten labs compute live from user input — nothing is pre-recorded.

1. **OLAP cube** — roll-up, drill-down, slice, dice, pivot on a 3-D sales cube with balance checks.
2. **Apriori** — paste transactions, set support/confidence, get level-by-level candidates, frequent itemsets and rules with support, confidence and lift.
3. **Entropy / information gain** — editable `buys_computer` table; entropy, weighted entropy and gain per attribute, best split.
4. **Naive Bayes** — choose a record, see priors, conditional probabilities, products and normalised posteriors (Laplace smoothing toggle).
5. **k-NN** — click to add points, move the query, change k, see the neighbours that vote.
6. **Confusion matrix metrics** — accuracy, precision, recall, specificity, F1, FPR, NPV, balanced accuracy, MCC.
7. **Linear regression** — least squares from sums, R², prediction.
8. **Proximity measures** — Euclidean, Manhattan, Minkowski, cosine, Pearson, Jaccard with the contingency table.
9. **k-means** — Lloyd iterations one step at a time with centroid table and SSE.
10. **DBSCAN** — core/border/noise classification with ε and MinPts controls.

---

## Content sources and scope

The academic scope is the official course syllabus (five modules). Content is written against the prescribed textbooks:

1. J. Han, M. Kamber, J. Pei — *Data Mining: Concepts and Techniques*, 3rd ed., Elsevier, 2011.
2. A. Berson, S. J. Smith — *Data Warehousing, Data Mining, and OLAP*, McGraw-Hill.
3. K. P. Soman, S. Diwakar, V. Ajay — *Insight into Data Mining: Theory and Practice*, PHI, 2006.
4. G. K. Gupta — *Introduction to Data Mining with Case Studies*, PHI, 2006 (reference).
5. P.-N. Tan, M. Steinbach, V. Kumar — *Introduction to Data Mining*, Pearson, 2007 (reference).

Technical claims, SQL syntax and algorithm descriptions were cross-checked against official documentation (PostgreSQL, Microsoft Learn, Apache Spark/Hadoop/Kafka) and library documentation (scikit-learn). The full reference list, with links, is on the site's **References** page.

Two discrepancies in the uploaded material are documented rather than silently resolved:

- Course outcomes **CO1** (programming-language interpretation/compilation) and **CO3** (computational learning theory) do not correspond to any module of the course content. They are reproduced verbatim on the References page with a coverage note.
- No previous question paper was supplied, so every question in the bank is **newly written practice**, clearly labelled as such. Nothing is presented as an actual examination question.

---

## Project structure

```
.
├── index.html              single-page shell (sidebar, top bar, view container, search palette)
├── assets/
│   ├── style.css           design system: palette, layout, components, responsive rules, print styles
│   ├── app.js              hash router, views, search index, progress/bookmarks/notes, quiz engine
│   └── labs.js             the ten interactive labs (canvas drawing + algorithms)
└── data/
    ├── meta.js             course facts, syllabus text, books, references, formulas, glossary, revision
    ├── m1.js … m5.js       the 48 topics, grouped by module
```

### Data model

Each topic is an object pushed onto `window.DWDM.topics`:

```js
{
  id: 'u3-decision-tree',   // route: #/topic/u3-decision-tree
  unit: 3, num: '3.2',
  title: 'Classification by Decision Tree Induction',
  subtopics: ['Entropy and information gain', 'ID3, C4.5 and gain ratio', ...],
  summary: 'One-line description shown on cards.',
  body: `<h2 id="...">…</h2> …`,          // the notes, as HTML with h2/h3 sections
  examples: [{ title, type:'numerical'|'conceptual', difficulty, problem, solution }],
  mcq:      [{ q, options:[4], a:0..3, exp, level }],
  short:    [{ q, a }],
  long:     [{ q, a }],
  lab: 'apriori'                            // optional key into assets/labs.js
}
```

Routes: `#/`, `#/syllabus`, `#/unit/<n>`, `#/topic/<id>`, `#/examples`, `#/questions`, `#/quiz`, `#/formulas`, `#/glossary`, `#/references`, `#/revision[/<n>]`, `#/labs`, `#/progress`. Filters travel in the query string, e.g. `#/examples?unit=3&type=numerical`.

---

## Running locally

No dependencies, no build. Either:

```bash
# open directly
xdg-open index.html        # or: open index.html on macOS

# or serve (recommended, so that localStorage and relative paths behave exactly as in production)
python3 -m http.server 8000
# then visit http://localhost:8000/
```

## Editing and extending

- **Add or change content** — edit the topic object in `data/m*.js`. Keep `id`, `unit` and `num` consistent: `num` must start with the unit number (the validator enforces this).
- **Add a lab** — write a function in `assets/labs.js`, export it in the `window.LABS` map, register it in `DWDM.labs` in `data/meta.js`, and reference its key as `lab:` on a topic.
- **Change the theme** — all colours, radii, shadows and type stacks are CSS custom properties at the top of `assets/style.css`.
- **Add a unit** — push an entry to `DWDM.units`, add `DWDM.syllabusText[n]`, add a `DWDM.revision` entry, and set `unit: n` on its topics.

### Validation

A structural check (run with Node) verifies that every topic has all required fields, that MCQ options and answer indices are valid, that unit and topic numbers agree, that lab keys resolve, that glossary terms are unique and that no `[cite:…]` markers leaked into the files:

```bash
node tools/validate.js      # prints topic counts, question counts and any errors
```

The repository also ships `tools/render-check.js`, which drives the page through every route in headless Chromium and reports console errors and empty views.

---

## Deployment

The site is deployed with **GitHub Pages** from the `main` branch root of `data-warehousing-data-mining-notes`. Because it is fully static, any static host works (Netlify, Cloudflare Pages, Vercel, an S3 bucket, an nginx directory).

```bash
git clone https://github.com/Niranjan5638/data-warehousing-data-mining-notes.git
cd data-warehousing-data-mining-notes
# edit, then
git add -A && git commit -m "content: …" && git push
```

The empty `.nojekyll` file stops GitHub Pages from running Jekyll, so files are served exactly as committed.

Pages rebuilds automatically within about a minute. No secrets, tokens or environment variables are required — there is no build step and no backend.

To verify a deployment: open the public URL, check that the home page renders, that `#/syllabus` lists all five modules, that a topic page shows its notes and lab, and that `#/quiz` starts and scores a set.

---

## Accessibility and browser support

- Semantic landmarks, skip link, visible focus rings, `aria-*` on the navigation toggle, quiz buttons and search dialog.
- Colour contrast checked against WCAG AA for body text and UI labels.
- Keyboard: `Ctrl`/`Cmd`+`K` or `/` opens search, arrows move, `Enter` opens, `Esc` closes.
- Respects `prefers-reduced-motion`; print stylesheet strips navigation and chrome so a topic prints as a clean handout.
- Tested in current Chromium (headless render of all 48 topic routes plus every section, at 1440 px and 390 px widths). No console errors.

## Known limitations

- Progress, bookmarks, notes and quiz history are stored in the browser's `localStorage` only — they do not sync across devices, and clearing site data clears them. Use the JSON export on the My progress page to keep a copy.
- Formulas are typeset as styled HTML rather than with a math renderer, so complex expressions are approximated with Unicode and sub/superscripts.
- The site is a study aid, not an official course document. Where it simplifies, the simplification is stated in the topic itself.

## Attribution

Course syllabus and lecture material: Department of Information Technology, IIIT Bhopal (course DS-F-1003). Textbook content is paraphrased and reorganised for teaching; all figures are original SVG drawings. Third-party references are listed with links on the References page.
