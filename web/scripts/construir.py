"""Arma web/datos.js con los datos reales del relevamiento (sin imágenes).
Uso: python3 web/scripts/construir.py  (desde la raíz del repo)"""
import json, re, os

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = os.path.join(RAIZ, 'relevamiento', 'datos')
productos = json.load(open(os.path.join(D, 'api_productos.json')))
primeras = json.load(open(os.path.join(D, 'api_salidas.json')))
todas = json.load(open(os.path.join(D, 'api_todas_las_salidas.json')))

def _limpiar(t):
    t = t.replace('\r', '').replace('\u200b', '').replace('\ufffd', '')
    t = re.sub(r'\[\]\([^)]*\)', '', t)
    t = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', t)  # enlaces de markdown: queda el texto, app.js los hace tocables
    t = re.sub(r'(?<=\b[A-ZÁÉÍÓÚ])_(?=[a-záéíóú])', '', t)
    t = re.sub(r'\*\*|__', '', t)
    t = re.sub(r'(?m)^_(.*)_$', r'\1', t)
    t = re.sub(r'\\([.\-_*])', r'\1', t)
    return t.strip()

MENORES = {'de', 'del', 'la', 'el', 'y', 'a', 'en', 'por', 'las', 'los', 'con', 'o', 'al'}
def limpiar(*a, **k):
    # restos de negrita de la API: «4 _*_-», «4_ son» son estrellas; el resto se saca
    t = _limpiar(*a, **k)
    if not t: return t
    t = re.sub(r'(?<=[345])[ ]*[*_]*_[*_]*(?=[\s\-,/.]|son\b|$)', '* ', t)
    t = re.sub(r'(?<!\w)_+|_+(?!\w)', '', t)
    return re.sub(r'\* +(?=[,.]|$)', '*', re.sub(r'[ ]{2,}', ' ', t))

def titulo_dia(t):
    t = re.sub(r'\s*:\s*', ': ', t.strip(' *:'))
    pal = t.lower().split(' ')
    return ' '.join(w if (i and w in MENORES) else w[:1].upper() + w[1:] for i, w in enumerate(pal))

def items(bloque):
    out = []
    for l in bloque.split('\n'):
        l = l.strip()
        l = re.sub(r'^[-*•]\s*', '', l).strip('_ ').strip()
        if not l or re.match(r'^[✅❌⚠️📋💰📌💵]*\s*(SERVICIOS )?(NO )?(INCLUYE|INCLUIDOS|INFORMACI[ÓO]N IMPORTANTE|ITINERARIO)[\s:.*_]*$', l, re.I):
            continue
        out.append(l)
    return out

# un título de sección empieza el renglón y no lleva viñeta: «-Bebidas no incluidas» o «-Traslados según itinerario» son contenido
CABECERAS = [
    ('no_incluye', r'(SERVICIOS )?NO INCLU(YE|IDOS)$'), ('incluye', r'((EL PROGRAMA|EL PAQUETE) )?INCLUYE$|SERVICIOS INCLUIDOS$'), ('itinerario', r'ITINERARIO$'),
    ('hoteles', r'HOTELES PREVISTOS'), ('pagos', r'(CONDICIONES DE )?FINANCIACI|PROMOCIONES Y FINANCIACI|MODALIDAD DE PAGO|ESQUEMA DE PAGO'),
    ('importante', r'(INFORMACI[ÓO]N |NOTA )?IMPORTANTE$|REQUISITOS (A TENER EN CUENTA|PARA VIAJAR)|INFORMACI[ÓO]N ADICIONAL$|INFORMACI[ÓO]N SOBRE EQUIPAJE'), ('opcionales', r'EXCURSIONES OPCIONALES CON COSTO'),
]
def cabecera(linea, actual=''):
    t = re.sub(r'[^A-ZÁÉÍÓÚÑ ]', '', limpiar(linea).upper()).strip()
    if not t or len(t) > 45: return None
    vineta = re.match(r'[\s*_]*[-•]|\s*\*\s', linea)
    for k, rx in CABECERAS:
        if re.match(rx, t) and (k == 'pagos' or not vineta):
            if actual == 'itinerario' and k == 'incluye' and '✅' not in linea: return None  # «INCLUYE:» de un día
            return k
    return None

def secciones(desc):
    if not desc:
        return {}
    res = {}
    actual = 'intro'; buf = {}
    for linea in desc.replace('\r', '').split('\n'):
        if re.match(r'\s*\* \* \*\s*$', linea):
            continue
        k = cabecera(linea, actual)
        if k:
            actual = k; continue
        buf.setdefault(actual, []).append(linea)
    for k, lineas in buf.items():
        texto = '\n'.join(lineas)
        if k == 'itinerario':
            texto = re.sub(r'(?<=\. )(?=D[IÍ]A \d+ [–-] \d+ DE [A-Z]+)', '\n', texto)  # un día pegado al final del anterior
            dias = re.split(r'\n[\s*#_\-]*(?=D[ÍIíi][Aa]\s*\d+)', '\n' + texto)
            it = []
            for d in dias:
                m = re.match(r'D[ÍIíi][Aa]\s*(\d+)(?:, \w+ \d+, \w+)?\s*[:.\-–]?\s*(.*)', re.sub(r'^([^\n|]*) \| ', r'\1\n', limpiar(d)), re.S)  # «DÍA 1, MARZO 16, MARTES: título | texto»
                if not m: continue
                primera, _, resto = m.group(2).partition('\n')
                it.append({'dia': int(m.group(1)), 'titulo': titulo_dia(primera), 'texto': limpiar(resto)})
            if it: res['itinerario'] = it
        else:
            x = [l for l in items(limpiar(texto)) if not l.startswith('#')]
            if x: res[k] = x
    return res

def num(s):
    if s is None: return None
    s = str(s).replace('$', '').strip()
    if not s: return None
    if ',' in s and '.' in s and s.rfind(',') > s.rfind('.'):  # 1.556.362,08
        s = s.replace('.', '').replace(',', '.')
    elif re.fullmatch(r'\d{1,3}(\.\d{3})+', s):  # 337.264 (miles con punto)
        s = s.replace('.', '')
    else:  # 1,200.01
        s = s.replace(',', '')
    try: return round(float(s))
    except ValueError: return None

def salida(x):
    d = x['datos']
    if not d or not d.get('prices'): return None
    seg = d.get('segments') or []
    fecha = next((s['departure_date'][:10] for s in seg if s.get('type') == 'Ida'), None)
    vuelta = next((s['arrival_date'][:10] for s in seg if s.get('type') == 'Vuelta'), None)
    opciones = []
    for pr in d['prices']:
        montos = {}
        for a in pr.get('amounts') or []:
            montos[a['room_type']] = {
                'ars': num(a.get('value')), 'usd': num(a.get('usd_cash')),
                'cuotas': a.get('num_of_payments'), 'cuota': num(a.get('ars_installment_amount')),
                'sena': num(a.get('deposit_amount')), 'max': a.get('max_pax')}
        hoteles = [{'nombre': h.get('name'), 'destino': h.get('destination'), 'estrellas': h.get('stars'),
                    'regimen': h.get('meal_plan_label'), 'noches': h.get('nights'),
                    'texto': (limpiar(h.get('description') or '')[:420])} for h in pr.get('hotels') or []]
        opciones.append({'montos': montos, 'hoteles': hoteles})
    return {'id': int(x['salida']), 'fecha': fecha, 'vuelta': vuelta, 'lugares': d.get('has_allotment'),
            'equipaje': d.get('luggage'), 'menores': d.get('kids_age'),
            'vuelos': [{'tipo': s.get('type'), 'de': s.get('city_from'), 'a': s.get('city_to'), 'ap1': s.get('airport_from'),
                        'ap2': s.get('airport_to'), 'sale': s.get('departure_date'), 'llega': s.get('arrival_date'),
                        'aerolinea': s.get('airline_name'), 'vuelo': s.get('flight_number')} for s in seg],
            'opciones': opciones}

por_paquete = {}
for x in todas:
    s = salida(x)
    if s: por_paquete.setdefault(int(x['paquete']), []).append(s)

TIPOS = {1: 'Paquete',  # el tipo 1 no es «Argentina» (son 11 del Caribe y 5 de Sudamérica): falta confirmar su nombre con la API
         2: 'Solo vuelo', 3: 'Evento', 4: 'Paquete', 5: 'Salida grupal'}
out = []
for p in productos:
    pid = p['id']
    desc = (primeras.get(str(pid)) or {}).get('product_description')
    sal = sorted(por_paquete.get(pid, []), key=lambda s: s['fecha'] or '9999')
    cats = [c['name'] for c in p['categories'] if not c['name'].startswith('Salidas Desde')]
    desde = [c['name'].replace('Salidas Desde - ', '') for c in p['categories'] if c['name'].startswith('Salidas Desde')]
    out.append({
        'id': pid, 'titulo': p['title'], 'subtitulo': p.get('subtitle') or p.get('summary') or '',
        'region': 'Argentina' if p.get('is_argentina') else p['group'], 'tipo': TIPOS.get(p['id_product_type'], 'Paquete'),
        'noches': p.get('nights'), 'destinos': [d['name'] for d in p['destinations']],
        'desde_ars': num(p.get('price_from_int')), 'desde_usd': num(p.get('price_from_usd_cash_int')) or None,
        'cuotas': p.get('num_of_payments'), 'se_compra': bool(p.get('can_buy')), 'sena': bool(p.get('can_deposit')),
        'family': bool(p.get('family_plan')), 'categorias': cats, 'ciudades_salida': desde or ['Buenos Aires'],
        'incluye_hotel': bool(p.get('has_hotel')), 'incluye_traslado': bool(p.get('has_transfer')),
        'incluye_asistencia': bool(p.get('has_assistance')), 'incluye_excursiones': bool(p.get('has_tour')),
        'vuelo': p.get('id_transport') == 2 or bool(p.get('is_flight')),
        'descripcion': secciones(desc), 'salidas': sal,
    })

js = 'window.DATOS = ' + json.dumps({'paquetes': out}, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(RAIZ, 'web', 'datos.js'), 'w').write(js)
print(len(out), 'paquetes', sum(len(p['salidas']) for p in out), 'salidas', round(len(js) / 1e6, 2), 'MB',
      sum(1 for p in out if p['descripcion'].get('itinerario')), 'con itinerario')
