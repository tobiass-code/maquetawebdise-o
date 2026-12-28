"""Arma web/mapa.js: la costa y las fronteras del mundo (Natural Earth 1:50m, dominio público, paquete npm world-atlas)
y el recorrido de cada paquete. El recorrido sale del itinerario día por día; si no hay, de los hoteles en orden;
si tampoco, se marcan los destinos sin línea (no sabemos en qué orden van).
Uso, desde la raíz: python3 web/scripts/mapa.py <countries-50m.json>"""
import json, re, sys, unicodedata
def norm(t):
    t = unicodedata.normalize('NFD', t or '').encode('ascii', 'ignore').decode().lower()
    return ' ' + re.sub(r'[^a-z0-9]+', ' ', t).strip() + ' '
L = json.load(open('web/scripts/lugares.json'))
# ciudades que aparecen en los itinerarios y no son «destino» del paquete
MAS = {'Samos': [37.75, 26.98], 'Izmir': [38.42, 27.14], 'Éfeso': [37.94, 27.34], 'Volendam': [52.5, 5.07], 'Lyon': [45.76, 4.84], 'Ginebra': [46.2, 6.14],
 'Siena': [43.32, 11.33], 'Sestri Levante': [44.27, 9.4], 'Costa Azul': [43.55, 7.02], 'Arles': [43.68, 4.63], 'San Sebastián': [43.32, -1.98], 'Dresden': [51.05, 13.74],
 'Blois': [47.59, 1.33], 'Chambord': [47.62, 1.52], 'Innsbruck': [47.27, 11.39], 'Verona': [45.44, 10.99], 'Salamanca': [40.97, -5.66], 'Oporto': [41.15, -8.61], 'Coimbra': [40.21, -8.43],
 'Mérida': [38.92, -6.34], 'Ronda': [36.74, -5.17], 'Costa del Sol': [36.6, -4.55], 'Chaouen': [35.17, -5.27], 'Bursa': [40.19, 29.06], 'Aosta': [45.74, 7.32], 'Ravena': [44.42, 12.2],
 'Canterbury': [51.28, 1.08], 'Gante': [51.05, 3.72], 'Rotterdam': [51.92, 4.48], 'Tours': [47.39, .69], 'Jeonju': [35.82, 127.15], 'Fukuoka': [33.59, 130.4], 'Hiroshima': [34.39, 132.46],
 'Matsuyama': [33.84, 132.77], 'Takamatsu': [34.34, 134.05], 'Kobe': [34.69, 135.2], 'Monte Koya': [34.21, 135.58], 'Aguas Calientes': [-13.15, -72.52], 'Kom Ombo': [24.47, 32.93],
 'Chengdu': [30.57, 104.07], 'Chongqing': [29.56, 106.55], 'Zhangjiajie': [29.12, 110.48], 'Fenghuang': [27.95, 109.6], 'Guilin': [25.27, 110.29], 'Cambridge': [52.21, .12], 'Edimburgo': [55.95, -3.19],
 'Glasgow': [55.86, -4.25], 'Limerick': [52.66, -8.63], 'Cork': [51.9, -8.47], 'Conwy': [53.28, -3.83], 'La Antigua': [14.56, -90.73], 'Petén': [16.93, -89.89], 'Pretoria': [-25.75, 28.19],
 'Pilanesberg': [-25.26, 27.1], 'Rothemburgo': [49.38, 10.18], 'Lindau': [47.55, 9.68], 'Zadar': [44.12, 15.23], 'Mostar': [43.34, 17.81], 'Amberes': [51.22, 4.4], 'Quito': [-.18, -78.47], 'Guayaquil': [-2.19, -79.89],
 'Santa Lucía': [13.91, -60.98], 'Barbados': [13.1, -59.62], 'Guadalupe': [16.24, -61.53], 'San Cristóbal': [17.3, -62.72], 'Tórtola': [18.42, -64.62], 'Kingstown': [13.16, -61.23],
 'Phi Phi': [7.74, 98.78], 'El Fayoum': [29.31, 30.84], 'Canakkale': [40.15, 26.41], 'Punta Arenas': [-53.16, -70.91], 'Islas Malvinas': [-51.69, -57.86], 'Lucerna': [47.05, 8.31],
 'Sidney': [-33.87, 151.21], 'Hue': [16.46, 107.6], 'Da Nang': [16.05, 108.21], 'Pompeya': [40.75, 14.5], 'Whistler': [50.12, -122.95], 'Whitehorse': [60.72, -135.06], 'Lecce': [40.35, 18.17],
 'Matera': [40.67, 16.6], 'Puerto Princesa': [9.74, 118.74], 'El Nido': [11.18, 119.39], 'Boracay': [11.97, 121.92], 'Nusa Dua': [-8.8, 115.23], 'Berna': [46.95, 7.45], 'Bolonia': [44.49, 11.34],
 'Mónaco': [43.74, 7.42], 'Córdoba (España)': [37.89, -4.78]}
ALIAS = {'Seul': 'Seúl', 'Cairo': 'El Cairo', 'Liubliana': 'Ljubliana', 'San José': 'San José de Costa Rica', 'San Jose': 'San José de Costa Rica', 'Pekín': 'Beijing', 'Nakuru': 'Lago Nakuru', 'Kioto': 'Kyoto', 'Efeso': 'Éfeso', 'Zona Taormina': 'Taormina', 'Xian': 'Xi´an', 'Xi an': 'Xi´an', 'Atitlan': 'Atitlan', 'Hanoi': 'Hanoi', 'Bahia de Ha Long': 'Ha-Long Bay', 'Ha Long': 'Ha-Long Bay',
 'Ljubljana': 'Ljubliana', 'Durham': 'Durhan', 'Katmandu': 'Kathmandú', 'Ragusa': 'Ragusa (Sicilia)', 'Basel': 'Basilea', 'Berlin': 'Berlin', 'Baseterre': 'San Cristóbal', 'Road Harbour': 'Tórtola',
 'la Romana': 'La Romana', 'Antartida': 'Antártida Argentina', 'Parque Nacional de Pilanesberg': 'Pilanesberg', 'Mumbai': 'MUMBAI', 'Mesina': 'Taormina', 'Iguazu': 'Iguazú', 'Bali': 'Isla de Bali'}
BIEN = {'Durhan': 'Durham', 'MUMBAI': 'Mumbai', 'Ljubliana': 'Liubliana', 'Xi´an': "Xi'an", 'Paris': 'París', 'Berlin': 'Berlín', 'Milan': 'Milán', 'Asis': 'Asís', 'Curacao': 'Curazao', 'Napoles': 'Nápoles',
 'Tanger': 'Tánger', 'Munich': 'Múnich', 'Joao Pessoa': 'João Pessoa', 'Sao Paulo': 'San Pablo', 'Aswan': 'Asuán', 'Hurgada': 'Hurghada', 'Atitlan': 'Lago Atitlán', 'Kusadasi': 'Kuşadası', 'Ha-Long Bay': 'Bahía de Ha Long',
 'Hoi an': 'Hoi An', 'Chiang rai': 'Chiang Rai', 'Bríndisi': 'Brindisi', 'Dubai': 'Dubái', 'Córdoba (España)': 'Córdoba', 'Tromsö': 'Tromsø', 'Kathmandú': 'Katmandú'}
TODO = {**L, **MAS}
CLAVES = sorted({**{norm(k): k for k in TODO}, **{norm(a): k for a, k in ALIAS.items()}}.items(), key=lambda x: -len(x[0]))
ESCALAS = {'Estambul', 'Madrid', 'Dubai', 'Sao Paulo', 'Frankfurt', 'Miami', 'Panamá'}
SALIDAS = {'Buenos Aires', 'Mendoza', 'Córdoba', 'Rosario'}
def lugares(t):
    t = re.sub(r'^\s*\([^)]*\)', '', t); t = re.split(r'de regreso', t, flags=re.I)[0]; t = re.split(r'\(|desayuno|v[ií]a ', t, flags=re.I)[0][:95]
    t = re.sub(r'\s*/?\s*\bo izmir', '', t, flags=re.I)
    n = norm(t); r = []
    for c, k in CLAVES:
        i = n.find(c)
        while i >= 0:
            r.append((i, k)); n = n[:i] + ' ' + '#' * (len(c) - 2) + ' ' + n[i + len(c):]; i = n.find(c)
    return [k for _, k in sorted(r)]
def recorrido(p):
    it = p['descripcion'].get('itinerario') or []; dias = []
    for d in it:
        if re.search(r'conexi[oó]n', d['titulo'], re.I): continue
        ls = lugares(d['titulo'])
        if p['id'] == 1924 or p['id'] == '1924': ls = ['Córdoba (España)' if x == 'Córdoba' else x for x in ls]
        dias.append((d['dia'], [x for x in ls if x not in SALIDAS or x in p['destinos'] and x != 'Buenos Aires']))
    fin = [l[-1] for _, l in dias if l]
    fuera = {e for e in ESCALAS if e not in p['destinos'] and fin.count(e) < 3}
    if p['id'] == 2154: fuera |= {'Estambul', 'Isla de Bali'}  # escala, y Bali es la isla de Ubud
    par = []  # {l, d1, d2, paso}
    for d, ls in dias:
        ls = [x for x in ls if x not in fuera]
        for i, x in enumerate(ls):
            noche = i == len(ls) - 1
            if par and par[-1]['l'] == x: par[-1]['b'] = d; par[-1]['paso'] &= not noche; continue
            par.append({'l': x, 'a': d, 'b': d, 'paso': not noche})
    if len({x['l'] for x in par}) >= 2: return {'t': 'dias', 'p': par}
    op = next((o for s in p['salidas'] for o in s['opciones']), None); h = []
    for x in (op or {}).get('hoteles', []):
        if x['destino'] in L:
            if h and h[-1]['l'] == x['destino']: h[-1]['n'] += x.get('noches') or 0
            else: h.append({'l': x['destino'], 'n': x.get('noches') or 0})
    if len({x['l'] for x in h}) >= 2: return {'t': 'hoteles', 'p': h}
    ds = [d for d in p['destinos'] if d in L and d not in p['ciudades_salida']] or [d for d in p['destinos'] if d in L]
    return {'t': 'puntos', 'p': [{'l': d} for d in ds]} if ds else None
def tierra(ruta):
    t = json.load(open(ruta)); sx, sy = t['transform']['scale']; tx, ty = t['transform']['translate']; arcos = []
    for a in t['arcs']:
        x = y = 0; r = []
        for dx, dy in a: x += dx; y += dy; r.append((round((x * sx + tx) * 100), round((y * sy + ty) * 100)))
        arcos.append(r)
    sal = []
    for g in t['objects']['countries']['geometries']:
        pais = []
        for pol in ([g['arcs']] if g['type'] == 'Polygon' else g.get('arcs', [])):
            for anillo in pol[:1]:
                q = []
                for i in anillo: q += (arcos[i] if i >= 0 else arcos[~i][::-1])[1 if q else 0:]
                r = [q[0]]
                for z in q[1:]:
                    if abs(z[0] - r[-1][0]) + abs(z[1] - r[-1][1]) >= 4: r.append(z)
                if len(r) < 4: r = q
                f = [r[0][0], r[0][1]]
                for u, v in zip(r, r[1:]): f += [v[0] - u[0], v[1] - u[1]]
                pais.append(f)
        sal.append(pais)
    return sal
if __name__ == '__main__':
    D = json.loads(open('web/datos.js').read()[len('window.DATOS = '):-2])['paquetes']
    R = {p['id']: recorrido(p) for p in D}; R = {k: v for k, v in R.items() if v}
    usados = {x['l'] for r in R.values() for x in r['p']}
    W = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    open('web/recorridos.js', 'w').write('window.RECORRIDOS = ' + W({'lugares': {k: TODO[k] + ([BIEN[k]] if k in BIEN else []) for k in sorted(usados)}, 'rutas': R}) + ';\n')
    open('web/mapa.js', 'w').write('window.TIERRA = ' + W(tierra(sys.argv[1])) + ';\n')
    for p in D:
        r = R.get(p['id'])
        if not r: print('SIN MAPA', p['id'], p['titulo'][:40], p['destinos'])
        elif r['t'] != 'puntos': print(p['id'], r['t'], ' > '.join((f"({x['l']})" if x.get('paso') else x['l']) + (f" {x['a']}-{x['b']}" if 'a' in x else f" {x['n']}n") for x in r['p']))
