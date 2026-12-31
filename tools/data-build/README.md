# Data build scripts
- `core/` — events, routes, peoples, sources (`python3 build.py` validates ids and writes data/*.json). Needs Glottolog `languages.csv` at the path in build.py.
- `core/pages.tsv` and `core/apply_pages.py` — page numbers for the event citations. Run `apply_pages.py` after `build.py`, or a rebuild drops them.
- `story/` — builds data/stories/sumba.json from the History Timeline Canvas events (`chapters.py` holds the prose; `validate.py` checks it).
- `ethnic/` — parses Ananta et al. 2014 appendices and geolocates the groups → data/ethnic-groups.json.
Paths inside the scripts point at Claude's workspace; adjust before re-running.

## Adat law areas

`node tools/data-build/adat-law/build.mjs <folder with topojson-client and topojson-simplify>` writes `data/peoples/adat-law-areas.geojson`: Van Vollenhoven's nineteen areas (ed. Holleman, p. 44) drawn on today's regencies. `basis` says whether the edition names a part, treats it as an annex, or does not place it, in which case it was put with the nearest area for this map. The groupings are at the top of the script; change them there and run it again.
