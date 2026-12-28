"""Arma web/img/relieve-4096.webp y relieve-2048.webp: el mapa del globo, con relieve y mar celeste.
Elevación: Terrain Tiles (Mapzen / AWS Open Data; fuentes: ETOPO1 de la NOAA, GMTED2010 y SRTM del USGS, entre otras), zoom 4.
Uso: python3 web/scripts/relieve.py <carpeta con x-y.png> <máscara de tierra 8192x4096.png>  (pide numpy y Pillow)"""
import sys, numpy as np
from PIL import Image, ImageFilter
W, H = 4096, 2048; tiles, masc = sys.argv[1:3]
M = np.zeros((4096, 4096), np.float32)
for x in range(16):
    for y in range(16):
        a = np.asarray(Image.open(f'{tiles}/{x}-{y}.png').convert('RGB')).astype(np.float32); M[y*256:y*256+256, x*256:x*256+256] = a[..., 0]*256 + a[..., 1] + a[..., 2]/256 - 32768
la = 90 - (np.arange(H) + .5) * 180 / H; lo = (np.arange(W) + .5) * 360 / W - 180; r = np.radians(np.clip(la, -85, 85))
fy = np.clip((1 - np.log(np.tan(r) + 1/np.cos(r)) / np.pi) / 2 * 4096 - .5, 0, 4094); i = fy.astype(int); f = (fy - i)[:, None]; E = M[i]*(1-f) + M[i+1]*f
def blur(a, s):
    n = int(s*3); k = np.exp(-np.arange(-n, n+1)**2 / (2*s*s)); k /= k.sum()
    a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, n, 'wrap'), k, 'valid'), 1, a); return np.apply_along_axis(lambda v: np.convolve(np.pad(v, n, 'edge'), k, 'valid'), 0, a)
T = np.asarray(Image.open(masc).convert('L').resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
T[la < -60] = np.maximum(T, E > 0)[la < -60]; n = int((la > 84).sum()); E[:n] = E[:n].mean()  # la Antártida entera; el casquete norte, liso
# luz desde el noroeste; el relieve se marca más en la tierra que en el fondo del mar
def sombra(z, fuerza):
    dx = (np.roll(z, -1, 1) - np.roll(z, 1, 1)) / np.maximum(np.cos(np.radians(la)), .3)[:, None]; dy = np.gradient(z, axis=0) * 2
    nx, ny = -dx*fuerza, -dy*fuerza; n = np.sqrt(nx*nx + ny*ny + 1); return (nx*-.5 + ny*-.5 + .7071) / n / .7071
tierra = np.maximum(E, 0); s = .55*sombra(blur(tierra, 1.1), .0013) + .45*sombra(blur(tierra, 5), .0036)
hexa = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], np.float32)
def rampa(z, ps): xs = [p[0] for p in ps]; cs = np.array([hexa(p[1]) for p in ps]); return np.stack([np.interp(z, xs, cs[:, c]) for c in range(3)], -1)
verde = rampa(tierra, [(0, '#9CC08A'), (250, '#A9C68F'), (700, '#C5CE9B'), (1500, '#D9C79A'), (2800, '#C2A27D'), (4200, '#D8CDBF'), (5400, '#FFFFFF')])
arena = rampa(tierra, [(0, '#E9D9AE'), (400, '#E8D2A0'), (1200, '#D9BB87'), (2500, '#C09A70'), (4200, '#D8CDBF'), (5400, '#FFFFFF')])
seco = np.zeros((H, W)); LO, LA = np.meshgrid(lo, la)
for a, b, c, d in [(-17, 60, 15, 33), (44, 72, 22, 40), (54, 110, 37, 46), (114, 144, -31, -18), (-71, -66, -50, -24), (12, 24, -30, -17), (-118, -103, 25, 39), (-79, -73, -17, -6)]: seco[(LO > a) & (LO < b) & (LA > c) & (LA < d)] = 1
seco = blur(seco, 38)[..., None]; col = verde*(1-seco) + arena*seco
hielo = np.clip((np.abs(LA) - 62) / 12, 0, 1) * np.where(LA < 0, 1, .55); hielo = np.maximum(hielo, blur(((LO > -57) & (LO < -22) & (LA > 60)).astype(float), 14)); hielo = np.maximum(hielo, (LA < -62)*1.)[..., None]
col = (col*(1-hielo) + hexa('#F6FAFC')*hielo) * np.clip(.42 + .58*s, .5, 1.22)[..., None]
mar = rampa(blur(np.minimum(E, 0), 2.5), [(-7000, '#2E93BE'), (-4500, '#3FA6CD'), (-2500, '#55B6D8'), (-800, '#74C9E2'), (-150, '#97DBEA'), (0, '#B4E8EF')]) * np.clip(.8 + .2*sombra(blur(np.minimum(E, 0), 2.2), .0011), .9, 1.08)[..., None]
o = np.clip(mar*(1-T[..., None]) + col*T[..., None], 0, 255).astype(np.uint8); o = Image.fromarray(o)
o.save('web/img/relieve-4096.webp', quality=80, method=6); o.resize((2048, 1024), Image.LANCZOS).save('web/img/relieve-2048.webp', quality=80, method=6)
