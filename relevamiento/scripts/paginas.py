"""Baja la página de cada paquete y qué paquetes hay en cada categoría (solo lectura), para completar.py.
Uso: python3 relevamiento/scripts/paginas.py <carpeta>, después de actualizar.py"""
import json, re, sys, os, concurrent.futures as cf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import relevar
from relevar import bajar, WEB
relevar.UA = {'User-Agent': 'Mozilla/5.0'}
OUT = sys.argv[1]; os.makedirs(f'{OUT}/pag', exist_ok=True)
cats = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'datos', 'categorias.json')))
def pagina(p):
    open(f"{OUT}/pag/{p['id']}.html", 'w').write(bajar(f"{WEB}/paquete/{p['url']}")[1])
def categoria(c):
    h = bajar(WEB + c['url'])[1]
    return {'id': c['id'], 'nombre': c['nombre'], 'paquetes': sorted({int(x) for x in re.findall(r'href="(?:https://www\.deturista\.com)?/paquete/(\d+)/', h)})}
with cf.ThreadPoolExecutor(6) as ex:
    list(ex.map(pagina, json.load(open(f'{OUT}/api_productos.json'))))
    json.dump(list(ex.map(categoria, cats)), open(f'{OUT}/categorias_paquetes.json', 'w'), ensure_ascii=False)
