"""Write the page numbers in pages.tsv into data/events.json. Run after build.py; safe to re-run.

check: seen    = found in the text itself (library scan or open-access edition)
       index   = taken from the book's own index
       chapter = a chapter range from the contents list; the chapter fits, the exact page is still open
       cited   = the book could not be opened; another scholar gives this page for it, named in the via column
       query   = no pages: the source may not support this card, see the evidence column
Pages already in events.json without a row here keep their pages and get no check value.
"""
import csv, json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE.parents[2] / 'data'
CHECKS = {'seen', 'index', 'chapter', 'cited', 'query'}
PAGES = re.compile(r'^((vol\.|part) \d+, )?(\d+|[ivxl]+)(–(\d+|[ivxl]+))?(, (\d+|[ivxl]+)(–(\d+|[ivxl]+))?)*$')

events = json.loads((DATA / 'events.json').read_text(encoding='utf8'))
sources = {s['id'] for s in json.loads((DATA / 'sources.json').read_text(encoding='utf8'))}
refs = {(e['id'], r['id']): r for e in events for r in e['sources']}

errors, done = [], set()
with open(HERE / 'pages.tsv', encoding='utf8', newline='') as f:
    for row in csv.DictReader(f, delimiter='\t', quoting=csv.QUOTE_NONE):
        key = (row['event'], row['source'])
        where = ' / '.join(key)
        if key in done: errors.append(f'{where}: listed twice')
        done.add(key)
        if key not in refs: errors.append(f'{where}: this card does not cite this source'); continue
        if key[1] not in sources: errors.append(f'{where}: unknown source')
        if row['check'] not in CHECKS: errors.append(f'{where}: unknown check "{row["check"]}"')
        if row['check'] == 'query':
            if row['pages']: errors.append(f'{where}: a query row has no pages')
        elif not PAGES.match(row['pages']): errors.append(f'{where}: odd pages "{row["pages"]}"')
        if (row['check'] == 'cited') != bool(row['via']): errors.append(f'{where}: "via" goes with a cited row, and only there')
        ref = refs[key]
        for k in ('pages', 'check', 'via'): ref.pop(k, None)
        if row['pages']: ref['pages'] = row['pages']
        ref['check'] = row['check']
        if row['via']: ref['via'] = row['via']
if errors: sys.exit('\n'.join(errors))

(DATA / 'events.json').write_text(json.dumps(events, ensure_ascii=False, indent=1), encoding='utf8')
n = lambda c: sum(r.get('check') == c for r in refs.values())
print(f'{len(refs)} citations: {n("seen")} seen, {n("index")} from an index, {n("chapter")} chapter ranges, {n("cited")} as cited by others, {n("query")} queried,',
      f'{sum("pages" not in r for r in refs.values())} without a page')
