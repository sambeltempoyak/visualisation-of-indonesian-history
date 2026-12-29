// Builds data/peoples/adat-law-areas.geojson: Van Vollenhoven's nineteen adat law areas on today's regencies.
// Run: npm i --prefix /tmp/tj topojson-client topojson-simplify ; node build.mjs /tmp/tj
//
// Source of the list: Van Vollenhoven on Indonesian Adat Law, ed. J. F. Holleman, p. 44. Delimitations used:
// Aceh pp. 55-56, Minangkabau p. 123, Central and East Java p. 146, annex islands pp. 266-267.
// Regencies did not exist then. "named" = the place, or the old region it lies in, is named in those passages.
// "reading" = the edition does not place it, so the regency is put with the nearest named area.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const req = createRequire(process.argv[2].replace(/\/?$/, '/x.js'));
const { mergeArcs, feature } = req('topojson-client'), { presimplify, simplify, quantile } = req('topojson-simplify');
const root = new URL('../../../', import.meta.url);
let topo = JSON.parse(fs.readFileSync(new URL('data/admin/kabkota.topo.json', root)));
const key = Object.keys(topo.objects)[0];

const AREAS = ['', 'Aceh', 'Gayo, Alas and Batak lands', 'Minangkabau', 'South Sumatra', 'Malay territory (east coast of Sumatra, Riau-Lingga)', 'Bangka and Belitung', 'Borneo',
  'Minahasa', 'Gorontalo', 'South Celebes', 'Toraja territory', 'Ternate archipelago', 'Ambon and the Moluccas', 'New Guinea', 'Timor and its archipelago', 'Bali and Lombok',
  'Central and East Java, with Madura', 'Central Javanese Principalities', 'West Java (Pasundan)'];
const DEFAULT = { // province: [area, basis]
  'Aceh': [1, 'named'], 'Sumatera Utara': [2, 'named'], 'Sumatera Barat': [3, 'named'], 'Sumatera Selatan': [4, 'named'], 'Lampung': [4, 'named'], 'Bengkulu': [4, 'named'], 'Jambi': [4, 'reading'],
  'Riau': [5, 'named'], 'Kepulauan Riau': [5, 'named'], 'Kepulauan Bangka Belitung': [6, 'named'],
  'Kalimantan Barat': [7, 'named'], 'Kalimantan Tengah': [7, 'named'], 'Kalimantan Selatan': [7, 'named'], 'Kalimantan Timur': [7, 'named'], 'Kalimantan Utara': [7, 'named'],
  'Sulawesi Utara': [8, 'named'], 'Gorontalo': [9, 'named'], 'Sulawesi Selatan': [10, 'named'], 'Sulawesi Barat': [10, 'reading'], 'Sulawesi Tenggara': [10, 'reading'], 'Sulawesi Tengah': [11, 'named'],
  'Maluku Utara': [12, 'named'], 'Maluku': [13, 'named'],
  'Papua': [14, 'named'], 'Papua Barat': [14, 'named'], 'Papua Barat Daya': [14, 'named'], 'Papua Tengah': [14, 'named'], 'Papua Selatan': [14, 'named'], 'Papua Pegunungan': [14, 'named'],
  'Nusa Tenggara Timur': [15, 'named'], 'Nusa Tenggara Barat': [16, 'named'], 'Bali': [16, 'named'],
  'Jawa Tengah': [17, 'named'], 'Jawa Timur': [17, 'named'], 'Daerah Istimewa Yogyakarta': [18, 'named'], 'Jawa Barat': [19, 'named'], 'Banten': [19, 'named'], 'Daerah Khusus Ibukota Jakarta': [19, 'named'] };
const EXCEPT = {}; const set = (area, basis, prov, names) => names.forEach(n => { EXCEPT[prov + '|' + n] = [area, basis]; });
set(2, 'named', 'Aceh', ['Aceh Tengah', 'Bener Meriah', 'Gayo Lues', 'Aceh Tenggara', 'Aceh Singkil', 'Kota Subulussalam']);
set(5, 'named', 'Sumatera Utara', ['Langkat', 'Kota Binjai', 'Deli Serdang', 'Kota Medan', 'Serdang Bedagai', 'Kota Tebing Tinggi', 'Batu Bara', 'Asahan', 'Kota Tanjungbalai', 'Labuhanbatu', 'Labuhanbatu Utara', 'Labuhanbatu Selatan']);
set(2, 'annex', 'Sumatera Utara', ['Nias', 'Nias Selatan', 'Nias Utara', 'Nias Barat', 'Kota Gunungsitoli']);
set(3, 'annex', 'Sumatera Barat', ['Kepulauan Mentawai']);
set(3, 'named', 'Riau', ['Kampar', 'Kuantan Singingi']);
set(3, 'reading', 'Riau', ['Rokan Hulu', 'Kota Pekanbaru']);
set(4, 'named', 'Jambi', ['Kerinci', 'Kota Sungai Penuh', 'Merangin', 'Sarolangun', 'Bungo', 'Tebo']);
set(8, 'annex', 'Sulawesi Utara', ['Kepulauan Sangihe', 'Kepulauan Talaud', 'Kep. Siau Tagulandang Biaro']);
set(9, 'reading', 'Sulawesi Utara', ['Bolaang Mongondow', 'Bolaang Mongondow Selatan', 'Bolaang Mongondow Utara', 'Bolaang Mongondow Timur', 'Kota Kotamobagu', 'Minahasa Selatan/Bolaang Mongondow Timur']);
set(11, 'reading', 'Sulawesi Tengah', ['Buol', 'Toli-Toli', 'Banggai', 'Banggai Kepulauan', 'Banggai Laut', 'Donggala', 'Parigi Moutong']);
set(11, 'named', 'Sulawesi Selatan', ['Tana Toraja', 'Toraja Utara']);
set(11, 'reading', 'Sulawesi Barat', ['Mamasa']);
set(12, 'reading', 'Maluku Utara', ['Kepulauan Sula', 'Pulau Taliabu']);
set(13, 'annex', 'Maluku', ['Maluku Barat Daya']);
set(13, 'reading', 'Maluku', ['Kepulauan Tanimbar', 'Kepulauan Aru']);
set(15, 'reading', 'Nusa Tenggara Barat', ['Bima', 'Kota Bima', 'Dompu', 'Sumbawa', 'Sumbawa Barat']);
set(18, 'named', 'Jawa Tengah', ['Kota Surakarta', 'Karanganyar', 'Sukoharjo', 'Klaten', 'Boyolali', 'Sragen', 'Wonogiri']);
const BASIS = { named: 'Named in the text, or part of a region named there', reading: 'Not placed by the edition; put with the nearest area for this map', annex: 'An annex to this area in Van Vollenhoven’s own contents list' };

const used = new Set(), groups = new Map();
for (const g of topo.objects[key].geometries) {
  const { prov, kab } = g.properties, k = `${prov}|${kab}`;
  if (!DEFAULT[prov]) throw new Error('No area for ' + prov);
  if (EXCEPT[k]) used.add(k);
  const [area, basis] = EXCEPT[k] || DEFAULT[prov], id = area + '|' + basis;
  if (!groups.has(id)) groups.set(id, []);
  groups.get(id).push(g);
}
const unused = Object.keys(EXCEPT).filter(k => !used.has(k)); if (unused.length) throw new Error('Not in the regency file: ' + unused);
const pre = presimplify(topo), light = simplify(pre, quantile(pre, 0.72));
const byGeom = new Map(topo.objects[key].geometries.map((g, i) => [g, light.objects[key].geometries[i]]));
const round = c => Array.isArray(c[0]) ? c.map(round) : c.map(x => +x.toFixed(3));
const features = [...groups].map(([id, gs]) => { const [area, basis] = id.split('|'); const geometry = mergeArcs(light, gs.map(g => byGeom.get(g)));
  const g = feature(light, geometry).geometry; return { type: 'Feature', properties: { name: `${area}. ${AREAS[area]}`, area: AREAS[area], basis: BASIS[basis], regencies: gs.length }, geometry: { type: g.type, coordinates: round(g.coordinates) } }; })
  .sort((a, b) => parseInt(a.properties.name) - parseInt(b.properties.name));
fs.writeFileSync(new URL('data/peoples/adat-law-areas.geojson', root), JSON.stringify({ type: 'FeatureCollection', features }));
console.log(features.length, 'features,', new Set(features.map(f => f.properties.area)).size, 'areas,', topo.objects[key].geometries.length, 'regencies');
