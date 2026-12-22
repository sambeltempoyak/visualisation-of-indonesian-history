# What each licence covers

## 1. Code: MIT
The project's own code (HTML, CSS, JavaScript and the scripts in `tools/`) is under the MIT License. See `LICENSE`.

## 2. Writing and curated content: CC BY 4.0
© 2026 Reza Arlianda. The project's own writing and curated content is under the
[Creative Commons Attribution 4.0 International licence](https://creativecommons.org/licenses/by/4.0/)
([legal text](https://creativecommons.org/licenses/by/4.0/legalcode)):

- the stories in `stories/` and `data/stories/`
- the event cards, routes, eras, peoples' summaries and notes in `data/`
- the documentation

You may share and adapt it, for any purpose, if you give credit, link to the licence and say what you changed.
Please credit it with the citation in `README.md` or `CITATION.cff`.

## 3. Other people's work: not covered by the licences above
These parts belong to their makers and keep their own terms. Please check those terms and credit the original source if you reuse them.

| Material | Where | Source and terms |
|---|---|---|
| Language locations and families | `data/languages.json` | Glottolog 5.4 (Hammarström, Forkel, Haspelmath & Bank), CC BY 4.0 |
| Countries and rivers | `data/geo/countries.topo.json`, `data/geo/rivers.topo.json` | Natural Earth, public domain |
| Indonesian administrative boundaries | `data/admin/`, `data/geo/lite/` | Badan Informasi Geospasial (BIG), generalised here; see BIG's terms at https://geoservices.big.go.id/ |
| Ethnolinguistic map and its labels | `data/wikimedia-suku-labels.json` and the map overlay | Gunawan Kartapranata, Wikimedia Commons, CC BY-SA; see the [Commons page](https://commons.wikimedia.org/wiki/File:Peta_Suku_Bangsa,_Bahasa,_dan_Aksara_di_Indonesia.svg) |
| List of ethnic groups | `data/ethnic-groups.json` | Ananta, Arifin, Hasbullah, Handayani & Pramono (2014), ISEAS. Some locations come from the Kartapranata map and Glottolog |
| Approximate homeland areas | `data/peoples/` | Derived from the ethnic group list, the Kartapranata map, Glottolog and BIG boundaries |
| Basemaps and online layers | loaded from their own servers | Esri, OpenStreetMap, GEBCO, NASA GIBS and others, as credited on the map |
| JavaScript libraries | `vendor/` | Each library's own open-source licence |
| Quotations and cited works | throughout | Their authors and publishers; see `data/sources.json` |
