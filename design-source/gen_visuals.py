"""Original illustrative scenes for the EEE website (vector art, brand palette).
Each scene is drawn in code -> SVG -> rendered to WebP with Chromium. Not photographs."""
import random, os, sys
from playwright.sync_api import sync_playwright
from PIL import Image

OUT = '/home/claude/work/vis3'
os.makedirs(OUT, exist_ok=True)
W, H = 1200, 800
RED, ORG, SIL, WARM, CH, GR = '#F04432', '#F28C28', '#D8DEE8', '#F5F5F2', '#0b1f3f', '#13305a'

def pipe(x1, y1, x2, y2, w=14, c=RED):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#5a1710" stroke-width="{w+4}" stroke-linecap="round"/>'
            f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
            f'<line x1="{x1}" y1="{y1-w*0.25}" x2="{x2}" y2="{y2-w*0.25}" stroke="#ff8a78" stroke-opacity=".55" stroke-width="{max(2,w*0.18)}" stroke-linecap="round"/>')

def rect(x, y, w, h, fill=GR, stroke=SIL, sw=1.5, op=1, rx=0):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-opacity=".55" stroke-width="{sw}"/>'

def circ(cx, cy, r, fill='none', stroke=SIL, sw=2, op=1):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-opacity=".6" stroke-width="{sw}"/>'

def line(x1, y1, x2, y2, c=SIL, sw=1.5, op=.6, dash=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-opacity="{op}" stroke-width="{sw}"{d}/>'

def poly(pts, fill=GR, stroke=SIL, op=1, sw=1.5):
    p = ' '.join(f'{x},{y}' for x, y in pts)
    return f'<polygon points="{p}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-opacity=".55" stroke-width="{sw}"/>'

def spray(x, y, spread=90, length=220):
    return (f'<polygon points="{x},{y} {x-spread},{y+length} {x+spread},{y+length}" fill="url(#mist)"/>'
            + ''.join(f'<line x1="{x}" y1="{y}" x2="{x+dx}" y2="{y+length}" stroke="{SIL}" stroke-opacity=".25" stroke-width="1"/>' for dx in range(-spread, spread + 1, spread // 3)))

def windows(x, y, w, h, cols, rows, lit=0.35, seed=1):
    r = random.Random(seed); s = ''
    cw, ch = w / cols, h / rows
    for i in range(cols):
        for j in range(rows):
            on = r.random() < lit
            s += f'<rect x="{x+i*cw+cw*.2:.1f}" y="{y+j*ch+ch*.2:.1f}" width="{cw*.6:.1f}" height="{ch*.55:.1f}" fill="{ORG if on else SIL}" fill-opacity="{.85 if on else .12}"/>'
    return s

def text(x, y, t, size=14, c=SIL, op=.7, anchor='start'):
    return f'<text x="{x}" y="{y}" font-family="Inter, Arial, sans-serif" font-size="{size}" fill="{c}" fill-opacity="{op}" text-anchor="{anchor}" letter-spacing="2">{t}</text>'

def grid():
    s = ''
    for x in range(0, W + 1, 50): s += f'<line x1="{x}" y1="0" x2="{x}" y2="{H}" stroke="{SIL}" stroke-opacity=".05"/>'
    for y in range(0, H + 1, 50): s += f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="{SIL}" stroke-opacity=".05"/>'
    return s

def wrap(body, glow=(900, 650), glow2=(150, 150), horizon=None):
    hz = ''
    if horizon: hz = f'<rect x="0" y="{horizon}" width="{W}" height="{H-horizon}" fill="#07142b"/><line x1="0" y1="{horizon}" x2="{W}" y2="{horizon}" stroke="{SIL}" stroke-opacity=".18"/>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14305c"/><stop offset="1" stop-color="#081833"/></linearGradient>
<radialGradient id="g1" cx="{glow[0]/W}" cy="{glow[1]/H}" r=".6"><stop offset="0" stop-color="{RED}" stop-opacity=".55"/><stop offset="1" stop-color="{RED}" stop-opacity="0"/></radialGradient>
<radialGradient id="g2" cx="{glow2[0]/W}" cy="{glow2[1]/H}" r=".5"><stop offset="0" stop-color="{ORG}" stop-opacity=".30"/><stop offset="1" stop-color="{ORG}" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{SIL}" stop-opacity=".55"/><stop offset="1" stop-color="{SIL}" stop-opacity="0"/></linearGradient>
<filter id="blur"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>{grid()}
<rect width="{W}" height="{H}" fill="url(#g1)"/><rect width="{W}" height="{H}" fill="url(#g2)"/>{hz}
{body}
<rect width="{W}" height="{H}" fill="url(#vig)"/>
</svg>'''

S = {}

# ---------- SERVICES ----------
def pump():
    b = pipe(120, 220, 1080, 220, 26) + pipe(300, 220, 300, 470, 22) + pipe(600, 220, 600, 470, 22) + pipe(900, 220, 900, 470, 22)
    for x in (300, 600, 900):
        b += rect(x-120, 520, 160, 90, '#1a3a6a') + circ(x-40, 565, 40, GR, SIL, 3) + rect(x-100, 500, 120, 40, '#234478') + circ(x, 530, 62, '#3a1f33', RED, 4) + circ(x, 530, 22, RED, WARM, 2, .5)
        b += pipe(x, 470, x, 480, 22) + rect(x-150, 610, 230, 22, '#0d2549')
    b += rect(80, 650, 1040, 10, '#07142b')
    return wrap(b, (600, 600))
S['svc-pump'] = pump

def hydrant():
    b = pipe(0, 640, 1200, 640, 34, '#a02e22')
    b += pipe(420, 640, 420, 470, 30)
    b += rect(360, 330, 120, 150, '#8b1d12', RED, 3, 1, 10) + rect(345, 320, 150, 28, RED, '#ffb4a8', 2, 1, 8)
    b += f'<path d="M370 330 Q420 240 470 330Z" fill="{RED}" stroke="#ffb4a8" stroke-opacity=".6" stroke-width="2"/>' + circ(420, 250, 18, '#c9301f', '#ffb4a8', 2)
    b += rect(300, 385, 62, 52, RED, '#ffb4a8', 2, 1, 6) + circ(300, 411, 26, '#c9301f', SIL, 3) + rect(480, 385, 62, 52, RED, '#ffb4a8', 2, 1, 6) + circ(542, 411, 26, '#c9301f', SIL, 3)
    for i, x in enumerate((700, 880, 1040)):
        b += pipe(x, 640, x, 560, 20) + rect(x-26, 500, 52, 70, '#8b1d12', RED, 2, 1, 6) + circ(x, 520, 14, '#c9301f', SIL, 2) + text(x, 700, f'HYDRANT {i+2}', 13, SIL, .35, 'middle')
    b += text(420, 700, 'HYDRANT 1', 13, SIL, .5, 'middle')
    b += line(0, 640, 1200, 640, SIL, 1, .1)
    return wrap(b, (420, 400), horizon=640)
S['svc-hydrant'] = hydrant

def sprinkler():
    b = ''
    for y in (150, 260):
        b += pipe(0, y, 1200, y, 22)
    for x in (200, 450, 700, 950):
        b += pipe(x, 150, x, 260, 12)
    for x in (200, 450, 700, 950):
        b += pipe(x, 260, x, 330, 10) + rect(x-12, 325, 24, 12, ORG, '#ffd9a8', 1, 1, 2) + circ(x, 346, 9, 'none', WARM, 2) + spray(x, 345, 130, 380)
    b += rect(0, 700, 1200, 100, '#07142b', SIL, 1, 1) + line(0, 700, 1200, 700, SIL, 1, .2)
    return wrap(b, (700, 100))
S['svc-sprinkler'] = sprinkler

def alarm():
    b = line(0, 130, 1200, 130, SIL, 2, .3)
    for x, c in ((260, ORG), (600, RED), (940, ORG)):
        b += circ(x, 160, 44, '#1a3a6a', SIL, 3) + circ(x, 160, 16, c, WARM, 2, .9) + line(x, 130, x, 110, SIL, 3)
        for r in (80, 125, 175, 230):
            b += f'<path d="M{x-r*0.8} {160+r*0.6} A{r} {r} 0 0 0 {x+r*0.8} {160+r*0.6}" fill="none" stroke="{c}" stroke-opacity="{0.55 - r/600:.2f}" stroke-width="2"/>'
    b += rect(430, 470, 340, 230, '#14305c', SIL, 3, 1, 8) + rect(455, 495, 290, 70, '#081833', SIL, 1, 1, 4)
    b += text(600, 540, 'ZONE 1   ZONE 2   ZONE 3', 14, ORG, .8, 'middle')
    for i in range(8):
        b += circ(480 + i*40, 620, 8, RED if i == 3 else '#2c5a2f', 'none', 0, 1)
    b += line(260, 205, 260, 470, SIL, 2, .35, '6 6') + line(940, 205, 940, 470, SIL, 2, .35, '6 6') + line(600, 205, 600, 470, SIL, 2, .35, '6 6')
    return wrap(b, (600, 160))
S['svc-alarm'] = alarm

def hvws():
    b = rect(380, 330, 440, 290, '#1a3a6a', SIL, 3, 1, 6)
    for i in range(5): b += rect(410 + i*82, 250, 40, 82, '#234478', SIL, 2, 1, 4) + line(430 + i*82, 250, 430 + i*82, 200, SIL, 4, .5)
    b += rect(380, 620, 440, 18, '#07142b')
    ring = pipe(320, 230, 880, 230, 14) + pipe(320, 230, 320, 640, 14) + pipe(880, 230, 880, 640, 14) + pipe(320, 440, 380, 440, 10) + pipe(880, 440, 820, 440, 10)
    b += ring
    for x, y in ((320, 330), (320, 540), (880, 330), (880, 540), (600, 230), (460, 230), (740, 230)):
        dx = 1 if x >= 880 else -1 if x <= 320 else 0
        b += circ(x, y, 9, ORG, WARM, 1.5) + ''.join(f'<line x1="{x}" y1="{y}" x2="{x+dx*(110+k*14)}" y2="{y+(70 if dx==0 else k*18-36)+ (0 if dx else k*6)}" stroke="{SIL}" stroke-opacity=".35"/>' for k in range(-3, 4))
    b += text(600, 740, 'HIGH / MEDIUM VELOCITY WATER SPRAY', 14, SIL, .4, 'middle')
    return wrap(b, (600, 420))
S['svc-hvws'] = hvws

def foam():
    b = rect(250, 320, 260, 310, '#1a3a6a', SIL, 3, 1, 6) + f'<ellipse cx="380" cy="320" rx="130" ry="26" fill="#234478" stroke="{SIL}" stroke-opacity=".6" stroke-width="3"/>'
    b += f'<path d="M250 420 Q280 405 310 420 T370 420 T430 420 T510 420 V620 H250Z" fill="{ORG}" fill-opacity=".35"/>'
    b += pipe(510, 560, 740, 560, 18) + circ(620, 560, 34, '#3a1f33', RED, 4) + text(620, 610, 'PROPORTIONER', 12, SIL, .5, 'middle')
    b += pipe(740, 560, 740, 300, 18) + pipe(740, 300, 1080, 300, 18)
    for x in (860, 980, 1080):
        b += pipe(x, 300, x, 340, 10) + rect(x-18, 340, 36, 18, ORG, '#ffd9a8', 1, 1, 3)
    b += rect(780, 520, 320, 120, '#0d2549', SIL, 1.5, 1, 4)
    for i in range(18):
        b += circ(800 + i*17 + (i % 3)*3, 585 - (i % 4)*10, 14 + (i % 3)*3, WARM, WARM, 1, .14)
    b += text(380, 700, 'FOAM CONCENTRATE TANK', 12, SIL, .4, 'middle')
    return wrap(b, (900, 560))
S['svc-foam'] = foam

def gas():
    b = ''
    for i in range(6):
        x = 150 + i*100
        b += rect(x, 380, 60, 270, '#3a1f33', RED, 3, 1, 28) + rect(x+14, 350, 32, 36, '#c9301f', '#ffb4a8', 2, 1, 4) + rect(x+8, 480, 44, 36, '#0d2549', SIL, 1, 1, 2)
    b += pipe(164, 340, 764, 340, 16) + pipe(764, 340, 764, 230, 16)
    b += rect(780, 150, 340, 450, '#0e2750', SIL, 2, 1, 4)
    b += pipe(764, 230, 920, 230, 12) + circ(920, 230, 11, ORG, WARM, 2)
    for k in range(7): b += f'<ellipse cx="{920+(k-3)*34}" cy="{300+abs(k-3)*20}" rx="{70-abs(k-3)*8}" ry="{44}" fill="{SIL}" fill-opacity=".07"/>'
    b += rect(940, 480, 110, 120, '#07142b', SIL, 1.5) + text(950, 640, 'PROTECTED ENCLOSURE', 11, SIL, .35)
    return wrap(b, (900, 300))
S['svc-gas'] = gas

def hydraulic():
    b = line(160, 640, 1100, 640, SIL, 2, .6) + line(160, 640, 160, 140, SIL, 2, .6)
    for x in range(260, 1100, 100): b += line(x, 140, x, 640, SIL, 1, .08)
    for y in range(240, 640, 100): b += line(160, y, 1100, y, SIL, 1, .08)
    b += f'<path d="M160 220 Q520 220 760 400 T1060 620" fill="none" stroke="{RED}" stroke-width="5"/>' + f'<path d="M160 640 Q500 600 700 430 T1100 180" fill="none" stroke="{ORG}" stroke-width="5"/>'
    b += circ(740, 405, 12, WARM, ORG, 3) + circ(740, 405, 34, 'none', WARM, 1.5, .8) + line(740, 405, 740, 640, WARM, 1.5, .5, '6 6') + line(160, 405, 740, 405, WARM, 1.5, .5, '6 6')
    b += text(175, 130, 'PRESSURE  (H)', 13, SIL, .6) + text(1100, 670, 'FLOW  (Q)', 13, SIL, .6, 'end') + text(800, 392, 'DUTY POINT', 13, WARM, .85)
    b += text(1050, 200, 'SYSTEM', 13, ORG, .9, 'end') + text(1060, 600, 'PUMP', 13, RED, .9, 'end')
    return wrap(b, (740, 420))
S['svc-hydraulic'] = hydraulic

def shopdrawing():
    b = rect(90, 90, 1020, 620, '#0a2145', SIL, 3, 1) + rect(105, 105, 990, 590, 'none', SIL, 1.2, 1)
    b += rect(780, 630, 315, 65, '#0d2549', SIL, 1.2) + line(780, 662, 1095, 662, SIL, 1, .5) + line(940, 630, 940, 695, SIL, 1, .5)
    for t in range(5): b += rect(790, 640 + t*0, 0, 0)
    b += rect(140, 150, 620, 430, 'none', SIL, 2, 1) + line(140, 340, 760, 340, SIL, 1.5, .4) + line(430, 150, 430, 580, SIL, 1.5, .4)
    b += pipe(170, 200, 730, 200, 9) + pipe(170, 450, 730, 450, 9) + pipe(300, 200, 300, 450, 9) + pipe(600, 200, 600, 450, 9)
    for x in (230, 360, 480, 540, 660): b += circ(x, 200, 6, 'none', WARM, 2) + circ(x, 450, 6, 'none', WARM, 2)
    b += line(140, 610, 760, 610, ORG, 1.5, .9) + line(140, 600, 140, 620, ORG, 1.5, .9) + line(760, 600, 760, 620, ORG, 1.5, .9) + text(450, 604, '24 000', 13, ORG, .9, 'middle')
    b += line(800, 150, 1060, 150, SIL, 1, .35) + ''.join(line(800, 190 + i*34, 1060, 190 + i*34, SIL, 1, .25) for i in range(9))
    b += rect(800, 140, 60, 30, 'none', RED, 2) + text(970, 650, 'SHOP DRAWING', 12, SIL, .55) + text(805, 650, 'REV 00', 12, SIL, .55)
    return wrap(b, (700, 400))
S['svc-shop'] = shopdrawing

# ---------- INDUSTRIES ----------
def skyline_base(extra, hz=620):
    return extra + rect(0, hz, W, H-hz, '#07142b', SIL, 0, 1) + line(0, hz, W, hz, SIL, 1, .2)

def manufacturing():
    b = ''
    for x, h in ((140, 330), (230, 410), (320, 290)):
        b += rect(x, 620-h, 46, h, '#1a3a6a', SIL, 2) + rect(x-6, 620-h-12, 58, 14, '#234478', SIL, 1.5) + f'<path d="M{x+23} {620-h-12} q30 -60 70 -70 q50 -10 80 -70" fill="none" stroke="{SIL}" stroke-opacity=".12" stroke-width="30" stroke-linecap="round"/>'
    pts = [(420, 620)] + [(420 + i*110, 620 - 130 - (0 if i % 2 else 70)) for i in range(7)]
    saw = '420,620 420,430 ' + ' '.join(f'{420+i*110},{430 if i%2==0 else 500} ' for i in range(1, 8)) + '1190,620'
    b += f'<polygon points="420,620 420,440 530,360 530,440 640,360 640,440 750,360 750,440 860,360 860,440 970,360 970,440 1080,360 1080,620" fill="#1a3a6a" stroke="{SIL}" stroke-opacity=".5" stroke-width="2"/>'
    b += windows(440, 460, 620, 70, 12, 2, .5, 3) + rect(740, 540, 150, 80, '#07142b', ORG, 2)
    b += pipe(420, 505, 1080, 505, 12)
    return wrap(skyline_base(b), (1000, 560))
S['ind-manufacturing'] = manufacturing

def warehouse():
    b = f'<polygon points="80,620 80,380 600,300 1120,380 1120,620" fill="#10294f" stroke="{SIL}" stroke-opacity=".4" stroke-width="2"/>'
    for r in range(4):
        x0 = 140 + r*260
        b += rect(x0, 400, 210, 220, 'none', SIL, 1.5)
        for lv in range(1, 4): b += line(x0, 400 + lv*55, x0+210, 400 + lv*55, ORG, 3, .7)
        for lv in range(4):
            for k in range(3):
                b += rect(x0 + 10 + k*66, 400 + lv*55 + 18, 54, 34, '#3a2a1c', ORG, 1, .9)
    b += pipe(80, 355, 1120, 355, 10) + ''.join(circ(x, 366, 5, ORG, WARM, 1) for x in range(140, 1100, 120))
    return wrap(skyline_base(b), (600, 560))
S['ind-warehouse'] = warehouse

def commercial():
    b = ''
    for x, w, h, sd in ((120, 150, 360, 5), (300, 190, 500, 6), (520, 220, 560, 7), (770, 170, 420, 8), (970, 130, 300, 9)):
        b += rect(x, 620-h, w, h, '#12305a', SIL, 2) + windows(x+8, 620-h+14, w-16, h-30, max(3, w//32), h//34, .3, sd)
    b += line(520, 60, 520, 120, SIL, 2, .5)
    return wrap(skyline_base(b), (640, 300))
S['ind-commercial'] = commercial

def residential():
    b = ''
    for i, (x, h) in enumerate(((100, 400), (400, 480), (700, 440))):
        b += rect(x, 620-h, 250, h, '#14305c', SIL, 2) + windows(x+10, 620-h+14, 230, h-30, 6, h//46, .38, i+11)
        b += line(x+125, 620-h, x+125, 620, SIL, 1, .12) + pipe(x+262, 620-h+20, x+262, 600, 8)
    b += rect(980, 460, 160, 160, '#14305c', SIL, 2) + windows(990, 474, 140, 130, 4, 3, .4, 21)
    return wrap(skyline_base(b), (400, 400))
S['ind-residential'] = residential

def healthcare():
    b = rect(260, 220, 680, 400, '#14305c', SIL, 2) + rect(110, 330, 160, 290, '#10294f', SIL, 2) + rect(930, 330, 160, 290, '#10294f', SIL, 2)
    b += windows(280, 250, 640, 340, 14, 7, .3, 31) + windows(120, 350, 140, 250, 4, 6, .3, 32) + windows(940, 350, 140, 250, 4, 6, .3, 33)
    b += rect(540, 90, 120, 120, '#3a1f33', RED, 3, 1, 10) + rect(582, 110, 36, 80, RED, 'none', 0) + rect(560, 132, 80, 36, RED, 'none', 0)
    b += rect(540, 520, 120, 100, '#07142b', ORG, 2)
    return wrap(skyline_base(b), (600, 150))
S['ind-healthcare'] = healthcare

def education():
    b = f'<polygon points="260,300 600,160 940,300" fill="#14305c" stroke="{SIL}" stroke-opacity=".5" stroke-width="2"/>' + rect(260, 300, 680, 320, '#12305a', SIL, 2)
    for i in range(7): b += rect(290 + i*92, 330, 22, 240, '#234478', SIL, 1.5)
    b += windows(280, 590, 640, 20, 20, 1, .5, 41) + rect(540, 470, 120, 150, '#07142b', ORG, 2)
    b += line(600, 160, 600, 70, SIL, 2, .6) + poly([(600, 70), (680, 90), (600, 112)], RED, RED, .95, 1)
    b += rect(70, 440, 180, 180, '#10294f', SIL, 2) + windows(80, 455, 160, 150, 5, 4, .3, 42) + rect(950, 440, 180, 180, '#10294f', SIL, 2) + windows(960, 455, 160, 150, 5, 4, .3, 43)
    return wrap(skyline_base(b), (600, 200))
S['ind-education'] = education

def datacenter():
    b = ''
    r = random.Random(7)
    for row in range(2):
        for i in range(7):
            x = 90 + i*155; y = 190 + row*20
            b += rect(x, y, 120, 410 - row*0, '#0d2549', SIL, 2) + rect(x+8, y+8, 104, 394, 'none', SIL, 1, .5)
            for k in range(14):
                on = r.random()
                b += rect(x+14, y+20+k*27, 92, 18, '#07142b', SIL, 1) + circ(x+26, y+29+k*27, 3, RED if on < .12 else ORG if on < .4 else '#2c8f4a', 'none', 0, .95)
    b += f'<polygon points="0,610 1200,610 1200,800 0,800" fill="#0b0d10"/>' + ''.join(line(0, 610 + k*28, 1200, 610 + k*28, SIL, 1, .07) for k in range(7))
    b += line(120, 130, 1080, 130, SIL, 3, .35) + ''.join(circ(x, 134, 10, 'none', WARM, 2, 1) for x in (300, 600, 900))
    return wrap(b, (600, 640))
S['ind-datacenter'] = datacenter

def hotel():
    b = rect(380, 90, 440, 530, '#14305c', SIL, 2) + rect(260, 330, 130, 290, '#10294f', SIL, 2) + rect(810, 330, 130, 290, '#10294f', SIL, 2)
    for i in range(11): b += line(380, 130 + i*44, 820, 130 + i*44, SIL, 2, .25) + windows(392, 108 + i*44, 416, 26, 12, 1, .45, 50+i)
    b += rect(520, 510, 160, 110, '#07142b', ORG, 2) + f'<path d="M500 510 h200 l-20 -24 h-160z" fill="{RED}" fill-opacity=".85"/>'
    b += windows(270, 350, 110, 250, 3, 6, .4, 61) + windows(820, 350, 110, 250, 3, 6, .4, 62)
    b += poly([(560, 50), (640, 50), (640, 80), (560, 80)], '#3a1f33', RED, 1, 2)
    return wrap(skyline_base(b), (600, 200))
S['ind-hotel'] = hotel

# ---------- PROCESS / TECH ----------
def survey():
    b = rect(140, 120, 920, 540, 'none', SIL, 3, 1) + line(140, 400, 600, 400, SIL, 3, .6) + line(600, 120, 600, 400, SIL, 3, .6) + line(600, 330, 1060, 330, SIL, 3, .6) + line(820, 330, 820, 660, SIL, 3, .6) + line(360, 400, 360, 660, SIL, 3, .6)
    for x, y in ((250, 250), (480, 250), (360, 520), (710, 220), (940, 480), (700, 520)):
        b += circ(x, y, 16, ORG, WARM, 2, .25) + circ(x, y, 5, ORG, 'none', 0, 1) + line(x, y, x+60, y-40, ORG, 1.5, .8) + rect(x+60, y-58, 62, 22, '#081833', ORG, 1.2)
    b += line(140, 700, 600, 700, WARM, 1.5, .8) + line(140, 690, 140, 710, WARM, 1.5, .8) + line(600, 690, 600, 710, WARM, 1.5, .8) + text(370, 692, 'SITE DIMENSIONS', 12, WARM, .8, 'middle')
    return wrap(b, (700, 400))
S['proc-survey'] = survey

def risk():
    cols = ['#2b5a34', '#3d6a2f', '#6c7a24', '#a07a1f', '#b4561e']
    b = ''
    for i in range(5):
        for j in range(5):
            lvl = min(4, (i + (4 - j)) // 2 + (1 if i + (4 - j) > 6 else 0))
            c = ['#1f4c2c', '#35662d', '#8c7a1f', '#c26a1c', '#b9301f'][min(4, (i + (4 - j)) * 5 // 8)]
            b += rect(300 + i*120, 140 + j*100, 112, 92, c, SIL, 1, .55)
    b += circ(660, 340, 24, 'none', WARM, 3) + circ(660, 340, 6, WARM, 'none', 0)
    b += line(300, 650, 900, 650, SIL, 2, .6) + line(280, 140, 280, 640, SIL, 2, .6)
    b += text(600, 690, 'LIKELIHOOD', 14, SIL, .6, 'middle') + f'<text transform="translate(250 390) rotate(-90)" font-family="Inter" font-size="14" fill="{SIL}" fill-opacity=".6" letter-spacing="2" text-anchor="middle">CONSEQUENCE</text>'
    return wrap(b, (800, 200))
S['proc-risk'] = risk

def cad():
    b = rect(70, 70, 1060, 660, '#0b0d11', SIL, 3, 1)
    b += ''.join(line(x, 70, x, 730, SIL, 1, .06) for x in range(110, 1130, 40)) + ''.join(line(70, y, 1130, y, SIL, 1, .06) for y in range(110, 730, 40))
    b += rect(150, 160, 560, 400, 'none', WARM, 2, 1) + line(150, 360, 710, 360, WARM, 2, .7) + line(430, 160, 430, 560, WARM, 2, .7)
    b += pipe(190, 220, 670, 220, 8, '#ff6a58') + pipe(190, 480, 670, 480, 8, '#ff6a58') + pipe(300, 220, 300, 480, 8, '#ff6a58') + pipe(560, 220, 560, 480, 8, '#ff6a58')
    b += line(160, 610, 700, 610, ORG, 1.5, .9) + text(430, 602, '18 400', 13, ORG, .95, 'middle')
    b += line(560, 120, 560, 620, RED, 1, .0)
    b += line(840, 100, 840, 700, SIL, 1, .2) + ''.join(rect(870, 130 + i*70, 230, 48, 'none', SIL, 1.2) + text(885, 160 + i*70, f'LAYER {i+1:02d}', 12, SIL, .5) for i in range(7))
    b += line(430, 100, 430, 700, ORG, 1, .5, '5 5') + line(70, 360, 810, 360, ORG, 1, .5, '5 5') + circ(430, 360, 20, 'none', ORG, 1.5) + text(445, 345, 'CMD: PIPE', 12, ORG, .9)
    return wrap(b, (430, 360))
S['tech-cad'] = cad

def bim():
    def iso(x, y, z, a=1):
        return (600 + (x - y) * 38 * a, 330 + (x + y) * 22 * a - z * 40 * a)
    b = ''
    for gx in range(0, 7):
        a, c = iso(gx, 0, 0), iso(gx, 6, 0); b += line(*a, *c, SIL, 1, .25)
        a, c = iso(0, gx, 0), iso(6, gx, 0); b += line(*a, *c, SIL, 1, .25)
    for z in (0, 1.6, 3.2, 4.8):
        pts = [iso(0, 0, z), iso(6, 0, z), iso(6, 6, z), iso(0, 6, z)]
        b += poly(pts, 'none', SIL, 1, 1.4)
    for gx, gy in ((0, 0), (6, 0), (6, 6), (0, 6), (3, 3)):
        a, c = iso(gx, gy, 0), iso(gx, gy, 4.8); b += line(*a, *c, SIL, 2, .6)
    for z in (1.6, 3.2, 4.8):
        for k in (1.5, 3, 4.5):
            a, c = iso(0.5, k, z - 0.3), iso(5.5, k, z - 0.3); b += pipe(*a, *c, 7, RED)
        a, c = iso(5.5, 0.5, z - 0.3), iso(5.5, 5.5, z - 0.3); b += pipe(*a, *c, 9, '#ff6a58')
    a, c = iso(5.5, 0.5, 0), iso(5.5, 0.5, 4.5); b += pipe(*a, *c, 10, '#ff6a58')
    a, c = iso(3, 3, 3.1), iso(3, 3, 3.5); b += circ(*a, 18, 'none', ORG, 2, 1)
    b += text(80, 740, 'COORDINATED 3D MODEL  ·  CLASH CHECK', 13, SIL, .5)
    return wrap(b, (600, 400))
S['tech-bim'] = bim

def team():
    b = ''
    for i, (x, sc) in enumerate(((300, 1), (600, 1.25), (900, 1))):
        y = 430
        b += f'<circle cx="{x}" cy="{y-110*sc}" r="{58*sc}" fill="#1a3a6a" stroke="{SIL}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="8 6"/>'
        b += f'<path d="M{x-120*sc} {y+170} Q{x-100*sc} {y-20*sc} {x} {y-30*sc} Q{x+100*sc} {y-20*sc} {x+120*sc} {y+170}Z" fill="#1a3a6a" stroke="{SIL}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="8 6"/>'
        b += f'<path d="M{x-62*sc} {y-135*sc} Q{x} {y-210*sc} {x+62*sc} {y-135*sc}Z" fill="{ORG}" fill-opacity=".9"/><rect x="{x-70*sc}" y="{y-140*sc}" width="{140*sc}" height="{10*sc}" fill="{ORG}"/>'
    b += text(600, 700, 'PLACEHOLDER — REAL TEAM PHOTOGRAPHS TO BE ADDED', 14, SIL, .5, 'middle')
    return wrap(b, (600, 300))
S['team'] = team

def contact():
    r = random.Random(3); b = ''
    for _ in range(26):
        x1, y1 = r.randint(0, W), r.randint(0, H); b += line(x1, y1, x1 + r.randint(-260, 260), y1 + r.randint(-120, 120), SIL, 1.2, .1)
    for (x, y, n) in ((420, 420, 'PUNE'), (500, 560, 'SANGLI')):
        b += circ(x, y, 60, 'none', RED, 1.5, .4) + circ(x, y, 34, 'none', RED, 1.5, .6) + circ(x, y, 9, RED, WARM, 2, 1) + line(x, y, x+80, y-70, ORG, 1.5, .8) + text(x+90, y-76, n, 18, WARM, .95)
    b += f'<path d="M420 420 Q440 500 500 560" fill="none" stroke="{ORG}" stroke-width="2" stroke-dasharray="6 6"/>'
    return wrap(b, (460, 480))
S['contact-bg'] = contact

def story():
    b = ''
    b += rect(430, 200, 340, 420, '#12305a', SIL, 2) + windows(442, 214, 316, 390, 8, 9, .3, 77)
    for x in (520, 680): b += pipe(x, 150, x, 200, 10) + circ(x, 140, 12, ORG, WARM, 2) + spray(x, 150, 150, 460)
    b += pipe(300, 150, 900, 150, 14)
    for x, w, h in ((80, 160, 300), (260, 130, 240), (800, 140, 260), (960, 190, 340)):
        b += rect(x, 620-h, w, h, '#0e2750', SIL, 1.5) + windows(x+8, 620-h+10, w-16, h-20, max(3, w//30), h//36, .25, x)
    return wrap(skyline_base(b), (600, 300))
S['story-fire-safety'] = story

# ---------- render ----------
SIZES = {k: (1200, 800) for k in S}
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': W, 'height': H})
    for name, fn in S.items():
        svg = fn(); open(f'{OUT}/{name}.svg', 'w').write(svg)
        pg.set_content(f'<body style="margin:0;background:#000">{svg}</body>'); pg.screenshot(path=f'{OUT}/{name}.png')
        Image.open(f'{OUT}/{name}.png').convert('RGB').save(f'{OUT}/{name}.webp', 'WEBP', quality=82, method=6)
    br.close()
print(len(S), 'scenes')
