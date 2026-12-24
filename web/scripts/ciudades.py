"""Arma web/ciudades.js: todas las localidades del país con su provincia y ubicación.
Uso: python3 -I ciudades.py localidades.json AR.txt salida.js
  localidades.json: https://apis.datos.gob.ar/georef/api/localidades?max=5000&campos=nombre,provincia.nombre,departamento.nombre,centroide,categoria (Georef, datos.gob.ar, CC BY 4.0)
  AR.txt: https://download.geonames.org/export/dump/AR.zip (GeoNames, CC BY 4.0). Solo para ordenar por población."""
import json, sys, re, math, unicodedata, collections
sin = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn').lower().strip()
PROV = {'Ciudad Autónoma de Buenos Aires': 'CABA', 'Tierra del Fuego, Antártida e Islas del Atlántico Sur': 'Tierra del Fuego'}
CAMBIA = [(r'\bVa\. ?', 'Villa '), (r'\bPque\. ?', 'Parque '), (r'\bGdor\. ?', 'Gobernador '), (r'\bIgr\. ?', 'Ingeniero '), (r'\bEst\. ?', 'Estación '), (r'\bNuñez\b', 'Núñez'), (r'(\d)° ', r'\1ª '), (r'S\.U\.P\.E\.', 'SUPE')]
NOMBRE = {('Ciudad de Las Heras', 'Mendoza'): 'Las Heras', ('Villa de Trancas', 'Tucumán'): 'Trancas', ('Yacimientos Río Turbio', 'Santa Cruz'): 'Río Turbio', ('Santa Magdalena', 'Córdoba'): 'Jovita', ('Boca', 'CABA'): 'La Boca', ('Paternal', 'CABA'): 'La Paternal', ('Ciudad de Buenos Aires', 'CABA'): 'Buenos Aires'}
lejos = lambda a, b: math.hypot(a[0] - b[0], (a[1] - b[1]) * math.cos(math.radians(a[0])))
geo = collections.defaultdict(list)
for l in open(sys.argv[2], encoding='utf8'):
    c = l.rstrip('\n').split('\t')
    if c[6] == 'P' and c[7] not in ('PPLX', 'PPLH', 'PPLQ'): geo[sin(c[1])].append((float(c[4]), float(c[5]), int(c[14] or 0), c[1], c[10]))
def pobl(n, p): return max((g[2] for g in geo.get(sin(n), []) if lejos(g, p) < .25), default=0)
todas = collections.defaultdict(list)
for x in json.load(open(sys.argv[1], encoding='utf8'))['localidades']:
    n = x['nombre']; prov = PROV.get(x['provincia']['nombre'], x['provincia']['nombre'])
    n = re.sub(r' ?\(.*?\)', '', NOMBRE.get((n, prov), n))
    for a, b in CAMBIA: n = re.sub(a, b, n)
    partes = [q for q in n.split(' - ') if not re.match(r'Kilómetro \d+$', q)] if ' - ' in n else [n]
    p = (x['centroide']['lat'], x['centroide']['lon'])
    for q in partes: todas[(q, prov)].append((p, x['departamento']['nombre'], x['categoria']))
# las que no están en la base oficial (Campana, Saladillo, Capilla del Señor…) se suman desde GeoNames, si no hay otra con nombre parecido al lado
ADM = {}
oficial = [(k, t[0]) for k, v in todas.items() for t in v]
clave = lambda s: re.sub(r'\b(villa|puerto|san|santa|general|gobernador|de|del|la|el|los|las|a)\b|\W', '', sin(s).replace('veinticinco', '25').replace('nueve', '9').replace('quebachal', 'quebrachal').replace('gobernador virasora', 'virasoro'))
votos = collections.defaultdict(collections.Counter)
for (n, prov), p in oficial:
    for g in geo.get(sin(n), []):
        if lejos(g, p) < .05: votos[g[4]][prov] += 1
ADM = {k: c.most_common(1)[0][0] for k, c in votos.items()}
suma = []
for v in geo.values():
    for g in v:
        if g[2] < 500 or g[4] not in ADM or ADM[g[4]] == 'CABA': continue
        k = clave(g[3]); cerca = [clave(n) for (n, _), p in oficial if lejos(g, p) < .12]
        if (g[3], ADM[g[4]]) in todas: continue
        if any(c and k and (c in k or k in c) for c in cerca) and g[3] != 'Don Torcuato': continue
        suma.append((g[2], g[3], ADM[g[4]])); todas[(g[3], ADM[g[4]])].append((g[:2], '', 'Localidad simple'))
print('sumadas', len(suma), sorted(suma, reverse=True))
sale = []
for (n, prov), v in todas.items():
    v.sort(key=lambda t: ['Entidad', 'Localidad simple', 'Componente de localidad compuesta'].index(t[2])); grupos = []
    for t in v:
        if not any(lejos(t[0], g[0]) < .15 or t[1] == g[1] for g in grupos): grupos.append(t)
    for t in grupos: sale.append((3000000 if (n, prov) == ('Buenos Aires', 'CABA') else pobl(n, t[0]), n, prov, t[0], t[1] if len(grupos) > 1 else ''))
sale.sort(key=lambda s: (-s[0], sin(s[1])))
provs = sorted({s[2] for s in sale}, key=sin)
cuerpo = '\n'.join(f"{n}|{provs.index(pr)}|{p[0]:.2f}|{p[1]:.2f}" + (f"|{d}" if d else '') for _, n, pr, p, d in sale)
assert '`' not in cuerpo
open(sys.argv[3], 'w', encoding='utf8').write('/* Localidades de Argentina, de la más poblada a la más chica: nombre|provincia|lat|lon|departamento (solo si se repite).\n   Datos: Georef (datos.gob.ar) y GeoNames, CC BY 4.0. Se arma con scripts/ciudades.py: no editar a mano. */\nwindow.LOCALIDADES = { provincias: ' + json.dumps(provs, ensure_ascii=False) + ', lista: `' + cuerpo + '` };\n')
print(len(sale), 'repetidas con departamento:', sum(1 for s in sale if s[4])); print([f'{s[1]}, {s[2]}' for s in sale[:25]])
print('raros', [s[1] for s in sale if re.search(r'[()/"]|\.\w{3}| - ', s[1])][:30])
hay = collections.defaultdict(list)
for s in sale: hay[sin(s[1])].append(s[3])
print('faltan', sorted([(g[2], g[3]) for k, v in geo.items() for g in v if g[2] > 4000 and not any(lejos(g, h) < .3 for h in hay.get(k, []))], reverse=True)[:70])
