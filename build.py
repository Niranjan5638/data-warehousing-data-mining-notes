#!/usr/bin/env python3
"""Build the Data Warehousing & Data Mining learning platform."""
import os, re, json, html

ROOT = os.path.dirname(os.path.abspath(__file__))
CONTENT = os.path.join(ROOT, 'content')
TOPICS_DIR = os.path.join(ROOT, 'topics')
os.makedirs(TOPICS_DIR, exist_ok=True)

MODULES = [
    ("module-1", "M1", "Module 1", "Data Warehousing and Business Analysis",
     "Warehouse concepts, architecture, schemas, ETL, metadata, OLAP."),
    ("module-2", "M2", "Module 2", "Data Mining and Preprocessing",
     "KDD, cleaning, transformation, reduction, discretisation, association rules."),
    ("module-3", "M3", "Module 3", "Classification and Prediction",
     "Decision trees, Bayes, rules, backpropagation, SVM, KNN, evaluation, ensembles."),
]

TOOLS = [
    ("labs",     "Interactive Labs",        "Architecture explorer, OLAP cube, Apriori, decision tree, Bayes, SVM, KNN."),
    ("sql",      "SQL Playground",          "Run real SQL against a sample warehouse in the browser."),
    ("practice", "Question Bank",           "Short, long, conceptual and numerical questions with model answers."),
    ("mock",     "Mock Tests",              "Timed module-wise and mixed mock examinations."),
    ("revision", "Revision Center",         "Formula sheet, cheat sheets, comparison tables, common mistakes."),
    ("glossary", "Glossary",                "Every term in the syllabus, defined."),
]

SEARCH = []


def parse_fragments():
    frags = {}
    if not os.path.isdir(CONTENT):
        return frags
    for fn in sorted(os.listdir(CONTENT)):
        if not fn.endswith('.html'):
            continue
        src = open(os.path.join(CONTENT, fn), encoding='utf-8').read()
        parts = re.split(r'<!--(TOPIC|PAGE):([^>]+?)-->', src)
        i = 1
        while i < len(parts) - 2:
            slug = parts[i + 1].split('|')[0].strip()
            frags[slug] = parts[i + 2].strip()
            i += 3
    return frags


def sections_of(body):
    """[(id, title)] for every h2 with an id."""
    out = []
    for m in re.finditer(r'<h2[^>]*id="([^"]+)"[^>]*>(.*?)</h2>', body, re.S):
        out.append((m.group(1), re.sub(r'<[^>]+>', '', m.group(2)).strip()))
    return out


def head(title, rel, page_id, description=""):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{html.escape(title)} · DWM</title>
<meta name="description" content="{html.escape(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&family=Public+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{rel}assets/style.css">
<script>
  window.MathJax = {{
    tex: {{ inlineMath: [['\\\\(', '\\\\)']], displayMath: [['\\\\[', '\\\\]']] }},
    options: {{ skipHtmlTags: ['script','noscript','style','textarea','pre','code'] }}
  }};
</script>
<script defer src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
</head>
<body data-page="{page_id}">
<header class="topbar">
  <div class="topbar-in">
    <a class="brand" href="{rel}index.html">DWM<span>.</span>Notes</a>
    <nav class="topnav">
      <a href="{rel}index.html">Home</a>
      <a href="{rel}topics/module-1.html">Module 1</a>
      <a href="{rel}topics/module-2.html">Module 2</a>
      <a href="{rel}topics/module-3.html">Module 3</a>
      <a href="{rel}labs.html">Labs</a>
      <a href="{rel}sql.html">SQL</a>
      <a href="{rel}practice.html">Questions</a>
      <a href="{rel}revision.html">Revision</a>
    </nav>
    <div class="searchbox">
      <input id="search-input" type="search" placeholder="Search…  ( / )" autocomplete="off" aria-label="Search">
      <div class="searchresults" id="search-results"></div>
    </div>
  </div>
</header>
"""


def sidebar(rel, current, module_sections):
    out = ['<nav class="sidebar" aria-label="Contents">']
    out.append('<div class="side-group">Start</div>')
    out.append(f'<a href="{rel}index.html"{ " class=\"active\"" if current=="home" else ""}>Dashboard</a>')
    for slug, code, label, name, _d in MODULES:
        out.append(f'<div class="side-group">{html.escape(label)} — {html.escape(name)}</div>')
        cls = ' class="active"' if current == slug else ''
        out.append(f'<a href="{rel}topics/{slug}.html"{cls}><strong>{code} overview</strong></a>')
        for sid, stitle in module_sections.get(slug, []):
            out.append(f'<a href="{rel}topics/{slug}.html#{sid}">{html.escape(stitle)}</a>')
    out.append('<div class="side-group">Practice &amp; Tools</div>')
    for slug, title, _d in TOOLS:
        cls = ' class="active"' if current == slug else ''
        out.append(f'<a href="{rel}{slug}.html"{cls}>{html.escape(title)}</a>')
    out.append('</nav>')
    return '\n'.join(out)


def pager(rel, current):
    order = [("index", "Dashboard")] + [(m[0], f"{m[1]} · {m[3]}") for m in MODULES] + \
            [(t[0], t[1]) for t in TOOLS]
    idx = next((i for i, (s, _) in enumerate(order) if s == current), None)
    if idx is None:
        return ''
    prev_t = order[idx - 1] if idx > 0 else None
    next_t = order[idx + 1] if idx < len(order) - 1 else None

    def href(slug):
        return f'{rel}index.html' if slug == 'index' else (f'{rel}topics/{slug}.html' if slug.startswith('module') else f'{rel}{slug}.html')

    out = ['<nav class="pager" aria-label="Page navigation">']
    out.append(f'<a href="{href(prev_t[0])}"><span class="dir">← Previous</span><span class="ttl">{html.escape(prev_t[1])}</span></a>' if prev_t else '<span style="flex:1"></span>')
    out.append(f'<a class="next" href="{href(next_t[0])}"><span class="dir">Next →</span><span class="ttl">{html.escape(next_t[1])}</span></a>' if next_t else '<span style="flex:1"></span>')
    out.append('</nav>')
    return '\n'.join(out)


def tail(rel, current, search_json):
    return f"""{pager(rel, current)}
<footer style="margin-top:56px;padding-top:22px;border-top:1px solid var(--rule);font-size:13px;color:var(--ink-3)">
  <p style="margin:0 0 6px"><strong style="color:var(--ink-2)">Data Warehousing and Data Mining</strong> — complete class notes and examination platform, built from the course syllabus, the lecture decks, and Han &amp; Kamber with Berson &amp; Smith as references.</p>
  <p style="margin:0">Progress is stored in this browser only. <a href="{rel}revision.html">Revision</a> · <a href="{rel}practice.html">Questions</a> · <a href="{rel}glossary.html">Glossary</a></p>
</footer>
</main>
</div>
<script>window.DWM_SEARCH = {search_json};</script>
<script src="{rel}assets/app.js"></script>
</body>
</html>
"""


def build():
    frags = parse_fragments()
    module_sections = {}
    for slug, *_ in MODULES:
        module_sections[slug] = sections_of(frags.get(slug, ''))

    # search index
    SEARCH.append({"title": "Learning Dashboard", "topic": "Home", "url": "index.html", "keywords": "progress dashboard overview"})
    for slug, code, label, name, desc in MODULES:
        SEARCH.append({"title": f"{code} · {name}", "topic": label, "url": f"topics/{slug}.html", "keywords": desc})
        for sid, stitle in module_sections[slug]:
            SEARCH.append({"title": stitle, "topic": f"{code}", "url": f"topics/{slug}.html#{sid}", "keywords": stitle})
    for slug, title, desc in TOOLS:
        SEARCH.append({"title": title, "topic": "Tools", "url": f"{slug}.html", "keywords": desc})
    search_json = json.dumps(SEARCH, ensure_ascii=False)
    written = []

    # module pages
    for slug, code, label, name, desc in MODULES:
        body = frags.get(slug)
        if body is None:
            print(f"  !! missing fragment: {slug}")
            continue
        doc = head(name, "../", slug, desc)
        doc += '<div class="shell">\n' + sidebar("../", slug, module_sections) + '\n<main>\n'
        doc += f'<div class="kicker">{label}</div>\n<h1>{html.escape(name)}</h1>\n'
        doc += f'<p class="lede">{html.escape(desc)}</p>\n'
        doc += ('<label class="chapter-check">'
                f'<input type="checkbox" data-complete="topic-{slug}" aria-label="Mark this module complete">'
                '<span class="cc-text">Mark this module complete</span></label>\n')
        doc += body + '\n'
        doc += tail("../", slug, search_json)
        p = os.path.join(TOPICS_DIR, f"{slug}.html")
        open(p, 'w', encoding='utf-8').write(doc)
        written.append(p)

    # tool pages
    for slug, title, desc in TOOLS:
        body = frags.get(slug)
        if body is None:
            print(f"  !! missing fragment: {slug}")
            continue
        doc = head(title, "", slug, desc)
        doc += '<div class="shell">\n' + sidebar("", slug, module_sections) + '\n<main>\n'
        doc += f'<div class="kicker">Practice &amp; Tools</div>\n<h1>{html.escape(title)}</h1>\n'
        doc += f'<p class="lede">{html.escape(desc)}</p>\n'
        doc += body + '\n'
        doc += tail("", slug, search_json)
        p = os.path.join(ROOT, f"{slug}.html")
        open(p, 'w', encoding='utf-8').write(doc)
        written.append(p)

    # home
    doc = head("Learning Dashboard", "", "home", "Data Warehousing and Data Mining — complete class notes.")
    doc += '<div class="shell">\n' + sidebar("", "home", module_sections) + '\n<main style="max-width:1040px">\n'
    doc += frags.get('home', '<p>Home content missing.</p>') + '\n'
    doc += f"""<footer style="margin-top:56px;padding-top:22px;border-top:1px solid var(--rule);font-size:13px;color:var(--ink-3)">
  <p style="margin:0">Built from the course syllabus and lecture decks, supplemented from Han &amp; Kamber and Berson &amp; Smith. Supplemented material is marked.</p>
</footer>
</main>
</div>
<script>window.DWM_SEARCH = {search_json};</script>
<script src="assets/app.js"></script>
</body>
</html>
"""
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(doc)
    written.append(os.path.join(ROOT, 'index.html'))

    print(f"built {len(written)} pages, {len(SEARCH)} search entries")
    for slug, *_ in MODULES:
        print(f"  {slug}: {len(module_sections[slug])} sections")


if __name__ == '__main__':
    build()
