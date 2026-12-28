"""Baja de nuevo solo lo que usa la maqueta: catálogo, descripciones y todas las salidas con sus precios.
Uso: python3 relevamiento/scripts/actualizar.py <carpeta>; revisar, copiar a relevamiento/datos y correr web/scripts/construir.py"""
import json, re, sys, os, concurrent.futures as cf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import relevar
from relevar import bajar, WEB
relevar.UA = {'User-Agent': 'Mozilla/5.0'}
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
guardar = lambda n, x, **k: json.dump(x, open(f'{OUT}/{n}.json', 'w'), ensure_ascii=False, **k)

productos = json.loads(bajar(WEB + '/model/public/products/get_all')[1])['data']['results']
guardar('api_productos', productos, indent=1); print(len(productos), 'paquetes', flush=True)

def precios(pid, dep):
    try: return json.loads(bajar(f'{WEB}/public/product/prices/{pid}?departure={dep}')[1])['data']
    except Exception: return None
def ids(p):
    st, h, *_ = bajar(f"{WEB}/paquete/{p['url']}"); r = []
    for c in h.split('class="departure-box')[1:]:
        m = re.search(r'show-info[^>]*data-id="(\d+)"', c) or re.search(r'departure-summary-(\d+)', c)
        if m and m.group(1) not in r: r.append(m.group(1))
    return p['id'], r, st
with cf.ThreadPoolExecutor(6) as ex:
    paginas = list(ex.map(ids, productos))
print('páginas con error', [(a, s) for a, _, s in paginas if s != 200], 'sin salidas', [a for a, r, _ in paginas if not r], flush=True)
pares = [(a, d) for a, r, _ in paginas for d in r]
with cf.ThreadPoolExecutor(6) as ex:
    datos = list(ex.map(lambda x: precios(*x), pares))
primeras = {}
for (a, _), d in zip(pares, datos):
    if d and a not in primeras: primeras[a] = dict(d)  # la descripción viene repetida en cada salida
for d in datos: d and d.pop('product_description', None)
guardar('api_salidas', primeras, indent=1)
guardar('api_todas_las_salidas', [{'paquete': a, 'salida': b, 'datos': c} for (a, b), c in zip(pares, datos)])
print('salidas', len(pares), 'sin datos', [p for p, d in zip(pares, datos) if not d], 'paquetes sin descripción', [k for k, v in primeras.items() if not v], flush=True)
