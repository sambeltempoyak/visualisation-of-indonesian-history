"""Place island-level ethnic groups whose name matches a Glottolog language in the same region.

Run from anywhere after final.py; safe to re-run. Only names that match are listed. The rest stay island-level.
The group-areas layer (data/peoples/ethnic-areas.*) is built separately and does not use these yet.
"""
import collections, json, re
from pathlib import Path

DATA = Path(__file__).resolve().parents[3] / 'data'
# Same name, same region.
SAME = {'Bati': 'bati1253', 'Dawera': 'dawe1237', 'Dawelor': 'dawe1237', 'Sepa': 'sepa1242', 'Bipim/Biplim': 'wark1247',
        'Dera': 'dera1245', 'Nisa': 'nisa1239', 'Sota': 'sota1242', 'Tamnim': 'tamn1235', 'Wanam': 'wana1273'}
# Different spelling or scope, or a point across the border: approximate.
NEAR = {'Abau': 'abau1245', 'Karon': 'karo1303', 'Kaureh': 'kaur1271', 'Tabati': 'toba1266', 'Seka/Seko/Sko': 'nucl1634',
        'Kamberau/Kambrau/Lambrau': 'kamb1302', 'Warkai': 'wark1247'}

path = DATA / 'ethnic-groups.json'
text = path.read_text(encoding='utf8')
data = json.loads(text)
table = json.loads((DATA / 'languages.json').read_text(encoding='utf8'))
langs = {r['glottocode']: r for r in (dict(zip(table['cols'], row)) for row in table['rows'])}
dump = lambda o, sep: json.dumps(o, ensure_ascii=False, separators=sep)

done = 0
for g in data['groups']:
    code = SAME.get(g['name']) or NEAR.get(g['name'])
    if not code or g['precision'] != 'island': continue
    sep = next(s for s in ((', ', ': '), (',', ':')) if text.count(dump(g, s)) == 1)
    old, lang = dump(g, sep), langs[code]
    g.update(lat=round(lang['lat'], 3), lon=round(lang['lon'], 3), glottocode=code, method='glottolog')
    if g['name'] in SAME: g['precision'], why = 'point', 'same name, same region.'
    else: g['precision'], why = 'district', 'the spelling, scope or country differs, so the place is approximate.'
    g['note'] = f'Matched by name to Glottolog "{lang["name"]}": {why}'
    text = text.replace(old, dump(g, sep)); done += 1
for key, field in (('by_method', 'method'), ('by_precision', 'precision')):
    for value, n in collections.Counter(g[field] for g in data['groups']).items():
        text, hits = re.subn(rf'("{key}"\s*:\s*\{{[^}}]*?"{value}"\s*:\s*)\d+', lambda m: m[1] + str(n), text, count=1)
        assert hits, (key, value)
assert json.loads(text)['groups'] == data['groups']
path.write_text(text, encoding='utf8')
print(done, 'groups placed;', json.loads(text)['meta']['by_precision'])
