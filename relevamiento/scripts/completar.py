"""Desde diciembre de 2026 el catálogo público (get_all) ya no trae región, destinos, categorías, seña ni si se compra online.
Esto los completa con lo que publica la propia web: la página de cada paquete, las páginas de categorías y el detalle de sus salidas.
Los paquetes que ya estaban conservan destinos y región de la bajada anterior; los nuevos se cargan en NUEVOS («Visitando» de su descripción).
Uso: python3 relevamiento/scripts/completar.py <carpeta nueva> <carpeta anterior>"""
import json, re, sys, html
N, V = sys.argv[1:3]
leer = lambda d, n: json.load(open(f'{d}/{n}.json'))
nuevos, viejos = leer(N, 'api_productos'), {p['id']: p for p in leer(V, 'api_productos')}
cats, todas = leer(N, 'categorias_paquetes'), leer(N, 'api_todas_las_salidas')
NUEVOS = {
 836: ('Brasil', ['Salvador']), 1085: ('Caribe', ['Cancún']), 1601: ('Brasil', ['Porto Seguro']), 1987: ('Caribe', ['Miches']),
 1990: ('Exóticos', ['El Cairo', 'Luxor', 'Aswan', 'Amman', 'Petra', 'Wadi Rum', 'Mar Muerto']), 1992: ('Europa', ['Madrid']), 2010: ('Exóticos', ['Dubai', 'Abu Dhabi']),
 2077: ('Brasil', ['Maceió']), 2138: ('Europa', ['Copenhague', 'Aarhus', 'Stavanger', 'Bergen', 'Oslo', 'Estocolmo', 'Helsinki']),
 2151: ('Europa', ['Venecia', 'Ljubliana', 'Zagreb', 'Sarajevo', 'Dubrovnik', 'Split', 'Opatija']), 2154: ('Exóticos', ['Kuala Lumpur', 'Malaca', 'Singapur', 'Ubud', 'Nusa Dua']),
 2155: ('Exóticos', ['Nairobi', 'Lago Nakuru', 'Masai Mara', 'Serengueti', 'Ngorongoro', 'Zanzíbar']), 2201: ('Caribe', ['San José de Costa Rica', 'Arenal', 'Monteverde', 'Manuel Antonio']),
 2325: ('Europa', ['Madrid', 'Granada', 'Sevilla', 'Lisboa', 'Oporto', 'Santiago de Compostela', 'Oviedo', 'Santander', 'Zaragoza', 'Barcelona']),
 2327: ('Europa', ['Madrid', 'San Sebastián', 'Santander', 'Oviedo', 'La Coruña', 'Santiago de Compostela', 'Sevilla', 'Torremolinos', 'Granada', 'Valencia', 'Barcelona']),
 2333: ('Exóticos', ['Kathmandú', 'Everest']), 2337: ('Argentina', ['Mendoza', 'Bariloche', 'Salta', 'Ushuaia', 'San Martin de los Andes']), 2358: ('Caribe', ['Aruba', 'Curacao']),
 2359: ('Caribe', ['Isla Margarita']), 2361: ('Norteamérica', ['Miami']), 2362: ('Norteamérica', ['Nueva York', 'Miami']),
 2376: ('Brasil', ['Río de Janeiro', 'Angra dos Reis', 'Ilhabela', 'Camboriú', 'Montevideo']), 2377: ('Brasil', ['Río de Janeiro', 'Ilha Grande', 'Ilhabela', 'Camboriú', 'Montevideo']),
 2379: ('Brasil', ['Río de Janeiro', 'Ilhabela', 'Ilha Grande', 'Camboriú', 'Punta del Este', 'Montevideo']),
 2381: ('Argentina', ['Mendoza', 'Valle de Uco']), 2384: ('Norteamérica', ['Nueva York', 'Filadelfia', 'Washington', 'Niágara', 'Las Vegas', 'Los Angeles', 'San Luis Obispo', 'San Francisco']),
 2385: ('Exóticos', ['Osaka', 'Kyoto', 'Tokio', 'Estambul']), 2387: ('Argentina', ['Mendoza', 'Valle de Uco']), 2388: ('Argentina', ['Mendoza']),
 2393: ('Brasil', ['Porto de Galinhas', 'Maragogi', 'Búzios', 'Maceió', 'Natal', 'Touros', 'Porto Seguro', 'Río de Janeiro']), 2394: ('Brasil', ["Arraial d'Ajuda"]),
 2397: ('Exóticos', ['Tokio', 'Kawaguchiko', 'Kyoto', 'Osaka', 'Beijing', 'Qufu', 'Xuzhou', 'Nankín', 'Shanghai']), 2398: ('Brasil', ['São Miguel dos Milagres']),
 2399: ('Brasil', ['Maceió', 'Maragogi']), 2400: ('Brasil', ['Río de Janeiro', 'Arraial do Cabo']), 2401: ('Brasil', ['Arraial do Cabo']),
 2402: ('Europa', ['Palma de Mallorca', 'Ibiza', 'Barcelona']), 2407: ('Exóticos', ['Marrakech', 'Fez', 'Merzouga', 'Chefchaouen']),
 2412: ('Argentina', ['Mendoza', 'Bariloche', 'Salta']), 2413: ('Brasil', ['Natal', 'Pipa'])}
LINDO = {'Cordoba': 'Córdoba'}
salen = {}
for x in todas:
    s = sorted((x['datos'] or {}).get('segments') or [], key=lambda q: q.get('departure_date') or '')
    if s: salen.setdefault(x['paquete'], []).append(LINDO.get(s[0]['city_from'], s[0]['city_from']))
miles = lambda n: '$' + f'{round(n):,}'.replace(',', '.')
pesos = lambda t: miles(float(t.strip('$').replace('.', '').replace(',', '.')))
out = []
for p in nuevos:
    i = p['id']; h = open(f'{N}/pag/{i}.html').read()
    if i not in salen and not any(x['paquete'] == i for x in todas): print('afuera, sin página ni salidas:', i, p['title']); continue
    a = viejos.get(i); arriba = h[:h.find('departure-wrapper')]
    serv = [html.unescape(x) for x in re.findall(r'<span><i class="fa fa-[\w-]+"></i> ([^<]+)</span>', arriba)]
    sub = re.search(r'class="subtitle"><span>(.*?)</span>', h, re.S)
    q = {**p, 'subtitle': ' '.join(html.unescape(sub.group(1)).split()) if sub else '', 'price_from_int': pesos(p['price_from_FMT']), 'price_from_usd_cash_int': miles(p['price_from_usd_cash']),
         'nights': p['nights'], 'is_argentina': int(a['is_argentina'] if a else NUEVOS[i][0] == 'Argentina'), 'group': a['group'] if a else NUEVOS[i][0],
         'destinations': [{'name': d['name']} for d in a['destinations']] if a else [{'name': d} for d in NUEVOS[i][1]],
         'can_buy': int('button-reservation' in h), 'can_deposit': int(bool(p.get('deposit_usd_cash'))), 'family_plan': int(any(re.sub(r'<[^>]+>|\s', '', x) for x in re.findall(r'family-plan-col">(.*?)</div>', h, re.S))),
         'has_hotel': int(any(x in ('Hotel', 'Barco', 'All Inclusive') or 'Desayuno' in x or 'Pensión' in x for x in serv)), 'has_transfer': int('Traslados' in serv), 'has_assistance': int('Asistencia' in serv), 'has_tour': int('Tour' in serv), 'id_transport': 2 if 'Aéreos' in serv else None,
         'categories': [{'id': c['id'], 'name': c['nombre']} for c in cats if i in c['paquetes']] + [{'name': 'Salidas Desde - ' + d} for d in dict.fromkeys(sorted(salen.get(i, []), key=lambda d: d != 'Buenos Aires'))]}
    out.append(q)
json.dump(out, open(f'{N}/api_productos_completo.json', 'w'), ensure_ascii=False, indent=1)
print(len(out), 'paquetes;', sum(p['can_buy'] for p in out), 'se compran online;', sum(p['family_plan'] for p in out), 'family;', sum(p['can_deposit'] for p in out), 'con seña')
for p in out:
    a = viejos.get(p['id'])
    if a: 
        d = {k: (a[k], p[k]) for k in ('id_product_type', 'has_hotel', 'has_transfer', 'has_assistance', 'has_tour', 'family_plan', 'id_transport') if (a[k] or 0) != (p[k] or 0)}
        if d: print(p['id'], d)
