"""Busca en el Catálogo Meta (el stock de fotos del Hub y del cotizador) las fotos
de cada destino de web/datos.js y arma web/fotos.js. Solo lee, con la clave pública.
Uso, desde la raíz: python3 web/scripts/fotos.py"""
import json, re, unicodedata, urllib.request, collections
from concurrent.futures import ThreadPoolExecutor
URL = 'https://fectyygtvvwwlguvvgvi.supabase.co/rest/v1/rpc/buscar_fotos'
CLAVE = 'sb_publishable_EyFcwpDYDVa8SzbZ_z9zwQ_YfMnQVDi'
# como figura en la web -> como se busca en el catálogo
ALIAS = {'Bayahibe - La Romana': 'Bayahibe', 'Xi´an': 'Xian', 'Cape Town': 'Ciudad del Cabo', 'MUMBAI': 'Bombay',
         'Ha-Long Bay': 'Bahía de Ha Long', 'Isla de Bali': 'Bali',
         'Ragusa (Sicilia)': 'Ragusa', 'Islas Maldivas': 'Maldivas', 'Male': 'Maldivas', 'Durhan': 'Durham', 'Ayers Rock': 'Uluru'}
# web/scripts/fotos-revision.json: las que se miraron una por una (diciembre 2026). Solo entran las aprobadas;
# las descartadas están mal ubicadas en el catálogo o no muestran el lugar.
OK = set(json.load(open('web/scripts/fotos-revision.json'))['revisadas'])
NO_SON_LUGAR = {'Cruceros', 'Eventos Deportivos', 'Eventos Musicales', 'Experiencias'}
def norm(t):
    t = unicodedata.normalize('NFD', t or '').encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()
def buscar(d):
    if d in NO_SON_LUGAR: return d, []
    q = ALIAS.get(d, d)
    req = urllib.request.Request(URL, json.dumps({'q': q, 'n': 24}).encode(), {'apikey': CLAVE, 'Content-Type': 'application/json'})
    for i in range(3):
        try: r = json.load(urllib.request.urlopen(req, timeout=20)); break
        except Exception as e:
            if i == 2: raise
    n = norm(q); buenas = []
    for f in r:
        if n not in (norm(f['ciudad']), norm(f['destino_key']), norm(f.get('lugar'))): continue  # solo si es ese lugar
        p = f['photo']; u = p['fullUrl'].split('?')[0]
        if f'{d}|{u}' in OK: buenas.append((bool(f.get('revisar')), {'u': u, 'a': p.get('author') or '', 'p': p['provider']}))
    buenas.sort(key=lambda x: x[0])  # las que falta revisar, al final
    return d, [b for _, b in buenas]
if __name__ == '__main__':
    datos = json.loads(open('web/datos.js').read()[len('window.DATOS = '):-2])
    ds = sorted({x for p in datos['paquetes'] for x in p['destinos']})
    with ThreadPoolExecutor(6) as ex: res = dict(ex.map(buscar, ds))
    con = {d: f for d, f in res.items() if f}
    open('web/fotos.js', 'w').write('window.FOTOS = ' + json.dumps(con, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(len(con), 'de', len(ds), 'destinos con foto;', sum(map(len, con.values())), 'fotos')
    print('sin foto:', [d for d in ds if d not in con])
    print('proveedores:', collections.Counter(f['p'] for l in con.values() for f in l))
    print('paquetes sin ninguna:', [p['titulo'] for p in datos['paquetes'] if not any(d in con for d in p['destinos'])])
