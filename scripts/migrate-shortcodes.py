#!/usr/bin/env python3
"""Wandelt Hugo-Inhalte von den deutschen auf die englischen StaticHub-Shortcodes um.

Aufruf: python3 migrate-shortcodes.py content"""
import re, sys, pathlib
N = dict(ebene='layer', kante='edge', spalten='columns', spalte='column', galerie='gallery', bild='image', kacheln='tiles',
         kachel='tile', karten='cards', karte='card', formular='form', feld='field', titel='heading')
P = {
 'slider': dict(hoehe='height', effekt='effect', sekunden='seconds'),
 'slide': dict(bild='image', titel='title', stil='align'),
 'layer': dict(groesse='size', von='from', dauer='duration', schrift='font', farbe='color'),
 'edge': dict(form='shape', groesse='size', spiegeln='flip', farbe='color'),
 'columns': dict(aufteilung='ratio', mittig='middle'), 'column': dict(zentriert='center'),
 'gallery': dict(bilder='images', hoehe='height', stil='layout'),
 'image': dict(titel='caption', stil='style', breite='width'),
 'tiles': dict(spalten='columns'), 'tile': dict(bild='image', titel='caption'),
 'card': dict(titel='title', untertitel='subtitle', bild='image', farbe='color'),
 'tab': dict(titel='title'), 'form': dict(datenschutz='privacy'),
 'field': dict(typ='type', optionen='options', pflicht='required', breit='wide'), 'button': dict(stil='style'),
}
V = {
 ('slider','height'): dict(voll='full', mittel='medium', klein='small'), ('slider','effect'): dict(blende='fade', schieben='slide'),
 ('slide','align'): dict(mitte='center', links='left'),
 ('layer','from'): dict(links='left', rechts='right', oben='top', unten='bottom', sanft='rise', wenden='flip', eindrehen='tumble', drehen='spin', blende='fade', keine='none'),
 ('layer','font'): dict(titel='heading', schmuck='script'),
 ('edge','shape'): dict(welle='wave', schraege='slant', bogen='arc', berge='mountains'),
 ('edge','size'): dict(klein='small', mittel='medium', gross='large'),
 ('image','style'): dict(rahmen='frame', schatten='shadow', rund='round'),
 ('gallery','layout'): dict(reihen='justified', raster='grid'),
 ('button','style'): dict(kontur='outline', gross='large'),
}
def tag(m):
    close, old, rest = m[1], m[2], m[3]
    new = N.get(old, old)
    def par(p):
        k = P.get(new, {}).get(p[1], p[1])
        return f'{k}="{V.get((new, k), {}).get(p[2], p[2])}"'
    rest = re.sub(r'(\w+)="([^"]*)"', par, rest)
    if old == 'galerie' and 'layout="grid"' not in rest:
        # Die alte Galerie brach Zeilen bei 80 % der Höhe um und füllte die letzte: so sieht sie genauso aus wie vorher
        h = re.search(r' height="(\d+)"', rest)
        rest = re.sub(r' (height|layout)="[^"]*"', '', rest).rstrip()
        rest += f' layout="justified" height="{int(h[1] if h else 230) * 8 // 10}" gap="4" lastRow="fill" '
    elif old == 'galerie':
        # Das alte Raster hatte quadratische Bilder und so viele Spalten, wie bei der Breite "hoehe" Platz fanden
        h = re.search(r' height="(\d+)"', rest)
        rest = re.sub(r' height="[^"]*"', '', rest).rstrip()
        rest += f' columns="{max(2, min(12, 1200 // int(h[1] if h else 230)))}" ratio="1:1" gap="4" '
    return '{{< ' + close + new + rest + '>}}'
def convert(t): return re.sub(r'\{\{<\s*(/?)\s*([\w-]+)([^>]*)>\}\}', tag, t)
if __name__ == '__main__':
    for d in sys.argv[1:]:
        for f in pathlib.Path(d).rglob('*.md'):
            t = f.read_text(); n = convert(t)
            if n != t: f.write_text(n); print('umgestellt', f)
