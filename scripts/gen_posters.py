# -*- coding: utf-8 -*-
"""Genere 8 affiches-posters stylees (mockups d applications) pour les cartes projets."""
import os

D = os.path.join("public", "images", "projects")
os.makedirs(D, exist_ok=True)

FONT = 'font-family="Arial, Helvetica, sans-serif"'


def ui_row(cx, y, color="#e2e8f0", w=110):
    return f'<circle cx="{cx}" cy="{y}" r="7" fill="{color}"/><rect x="{cx+14}" y="{y-6}" width="{w}" height="12" rx="6" fill="{color}"/>'


def ui_chart(x, y, bars, w=26, gap=12, color="#38bdf8"):
    s = ""
    for i, h in enumerate(bars):
        bx = x + i * (w + gap)
        s += f'<rect x="{bx}" y="{y - h}" width="{w}" height="{h}" rx="6" fill="{color}" fill-opacity="{0.55 + 0.45 * (i / max(1, len(bars)-1)):.2f}"/>'
    return s


def phone(x, y, header="#0f172a", screen="#ffffff", body=""):
    s = f'<g transform="translate({x} {y})">'
    s += '<rect width="206" height="420" rx="30" fill="#101014"/>'
    s += f'<rect x="9" y="9" width="188" height="402" rx="24" fill="{screen}"/>'
    s += f'<rect x="9" y="9" width="188" height="40" rx="24" fill="{header}"/>'
    s += f'<rect x="9" y="30" width="188" height="19" fill="{header}"/>'
    s += '<rect x="24" y="20" width="60" height="9" rx="4.5" fill="#ffffff" fill-opacity="0.9"/>'
    s += '<circle cx="182" cy="29" r="6" fill="#ffffff" fill-opacity="0.35"/>'
    s += body
    s += "</g>"
    return s


def browser(x, y, w=380, h=268, bar="#1c2028", screen="#f4f6fa", body=""):
    s = f'<g transform="translate({x} {y})">'
    s += f'<rect width="{w}" height="{h}" rx="16" fill="#101014"/>'
    s += f'<rect x="8" y="8" width="{w-16}" height="{h-16}" rx="11" fill="{screen}"/>'
    s += f'<rect x="8" y="8" width="{w-16}" height="30" rx="11" fill="{bar}"/>'
    s += f'<rect x="8" y="26" width="{w-16}" height="12" fill="{bar}"/>'
    for i, c in enumerate(("#f87171", "#fbbf24", "#34d399")):
        s += f'<circle cx="{24 + i*16}" cy="23" r="5" fill="{c}"/>'
    s += f'<rect x="{w/2-70:.0f}" y="17" width="140" height="13" rx="6.5" fill="#ffffff" fill-opacity="0.14"/>'
    s += body
    s += "</g>"
    return s


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def poster(fname, bg1, bg2, glow, deco, mock, title, sub, kicker, dark_title=False):
    title, sub, kicker = esc(title), esc(sub), esc(kicker)
    t_fill = "#ffffff" if not dark_title else "#101014"
    s = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{bg1}"/>
      <stop offset="1" stop-color="{bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.12" r="0.7">
      <stop offset="0" stop-color="{glow}" stop-opacity="0.5"/>
      <stop offset="1" stop-color="{glow}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="900" height="600" fill="url(#bg)"/>
  <rect width="900" height="600" fill="url(#glow)"/>
  {deco}
  {mock}
  <g {FONT}>
    <text x="64" y="104" font-size="16" letter-spacing="5" font-weight="700" fill="{glow}">{kicker}</text>
    <text x="60" y="505" font-size="58" letter-spacing="1" font-weight="800" fill="{t_fill}">{title}</text>
    <text x="64" y="548" font-size="18" letter-spacing="2.5" font-weight="600" fill="{t_fill}" fill-opacity="0.72">{sub}</text>
  </g>
</svg>'''
    with open(os.path.join(D, fname), "w", encoding="utf-8") as f:
        f.write(s)
    print("OK", fname)


# ---------- 1. NEXTOWNER : tel + cartes produits flottantes, bleu ----------
tiles = ""
cols = ["#f472b6", "#fbbf24", "#38bdf8", "#34d399", "#a78bfa", "#fb7185"]
for i in range(6):
    tx = 26 + (i % 2) * 88
    ty = 74 + (i // 2) * 86
    tiles += f'<rect x="{tx}" y="{ty}" width="78" height="76" rx="10" fill="{cols[i]}"/>'
    tiles += f'<rect x="{tx+8}" y="{ty+58}" width="62" height="8" rx="4" fill="#ffffff" fill-opacity="0.85"/>'
next_body = (
    f'<rect x="26" y="58" width="154" height="20" rx="10" fill="#f1f5f9"/>'
    f'<circle cx="40" cy="68" r="6" fill="#94a3b8"/>{tiles}'
    f'<rect x="26" y="344" width="70" height="50" rx="12" fill="#1553d6"/>'
    f'<rect x="106" y="344" width="70" height="50" rx="12" fill="#f1f5f9"/>'
)
float_cards = ""
fc = [(-130, 88, "#f472b6"), (10, -40, "#38bdf8"), (84, 210, "#fbbf24"), (-108, 296, "#34d399")]
for dx, dy, c in fc:
    float_cards += f'<g transform="translate({690+dx} {110+dy})" opacity="0.92"><rect width="112" height="88" rx="13" fill="#ffffff"/><rect x="9" y="9" width="94" height="42" rx="8" fill="{c}"/><rect x="9" y="58" width="66" height="8" rx="4" fill="#cbd5e1"/><rect x="9" y="71" width="44" height="7" rx="3.5" fill="#e2e8f0"/></g>'
poster(
    "nextowner.svg", "#1b62e8", "#0b2f8c", "#7dd3fc",
    float_cards,
    f'<g transform="translate(395 58) rotate(-4)"><rect x="-16" y="-16" width="238" height="452" rx="36" fill="#ffffff" fill-opacity="0.16"/>{phone(0, 0, header="#0b1220", body=next_body)}</g>',
    "NEXTOWNER", "MARKETPLACE DIGITALE", "VL / MARKETPLACE",
)

# ---------- 2. CHURCH ERP : navigateur dashboard, indigo ----------
dash = (
    '<rect x="24" y="56" width="120" height="196" rx="10" fill="#312e81"/>'
    '<rect x="38" y="76" width="84" height="10" rx="5" fill="#ffffff" fill-opacity="0.85"/>'
    '<rect x="38" y="96" width="66" height="10" rx="5" fill="#ffffff" fill-opacity="0.4"/>'
    '<rect x="38" y="116" width="74" height="10" rx="5" fill="#ffffff" fill-opacity="0.4"/>'
    '<rect x="38" y="136" width="58" height="10" rx="5" fill="#ffffff" fill-opacity="0.4"/>'
    f'<rect x="162" y="56" width="194" height="70" rx="10" fill="#ffffff"/>{ui_chart(178, 112, [30, 44, 38, 52], w=20, gap=10, color="#6366f1")}'
    '<rect x="162" y="140" width="194" height="112" rx="10" fill="#ffffff"/>'
    + ui_row(180, 162, "#c7d2fe", 120) + ui_row(180, 186, "#c7d2fe", 96) + ui_row(180, 210, "#c7d2fe", 108) + ui_row(180, 234, "#c7d2fe", 84)
)
poster(
    "church-erp.svg", "#3730a3", "#1e1b4b", "#a5b4fc",
    '<circle cx="700" cy="470" r="120" fill="#ffffff" fill-opacity="0.06"/><circle cx="170" cy="120" r="70" fill="#ffffff" fill-opacity="0.05"/>',
    browser(210, 140, w=420, h=290, body=dash),
    "CHURCH ERP", "GESTION D'EGLISE", "VL / ERP",
)

# ---------- 3. FULL-STACK : editeur code + dashboard, graphite/cyan ----------
code = ""
code_colors = ["#f472b6", "#38bdf8", "#a78bfa", "#34d399", "#facc15", "#94a3b8", "#38bdf8", "#f472b6", "#34d399", "#a78bfa"]
for i, c in enumerate(code_colors):
    code += f'<rect x="24" y="{52 + i*21}" width="{100 + (i*33) % 118}" height="9" rx="4.5" fill="{c}" fill-opacity="0.85"/>'
fs_browser = (
    '<rect x="20" y="46" width="220" height="208" rx="10" fill="#0d1420"/>'
    + code
    + f'<rect x="254" y="46" width="106" height="208" rx="10" fill="#ffffff"/>'
    + f'<rect x="264" y="58" width="86" height="12" rx="6" fill="#0f172a"/>'
    + ui_row(272, 92, "#e2e8f0", 70) + ui_row(272, 118, "#e2e8f0", 58) + ui_row(272, 144, "#e2e8f0", 66)
    + f'<rect x="264" y="164" width="86" height="30" rx="8" fill="#22d3ee"/>'
    + f'<rect x="264" y="202" width="86" height="30" rx="8" fill="#e2e8f0"/>'
)
poster(
    "fullstack.svg", "#1f2937", "#0f172a", "#22d3ee",
    '<circle cx="730" cy="130" r="150" fill="#22d3ee" fill-opacity="0.12"/>',
    browser(180, 130, w=420, h=290, bar="#0d1420", body=fs_browser),
    "FULL-STACK", "APPLICATIONS WEB", "VL / WEB APPS",
)

# ---------- 4. DATING : tel profils + coeurs, rose ----------
prof = (
    f'<rect x="24" y="60" width="158" height="210" rx="14" fill="#fecdd3"/>'
    f'<circle cx="103" cy="130" r="42" fill="#fda4af"/>'
    f'<rect x="40" y="196" width="126" height="12" rx="6" fill="#ffffff"/>'
    f'<rect x="60" y="216" width="86" height="10" rx="5" fill="#ffffff" fill-opacity="0.75"/>'
    f'<rect x="24" y="286" width="158" height="44" rx="22" fill="#e11d48"/>'
    f'<text x="103" y="314" text-anchor="middle" {FONT} font-size="15" font-weight="700" fill="#ffffff">Match</text>'
    + ui_row(36, 352, "#f1f5f9", 130) + ui_row(36, 378, "#f1f5f9", 110)
)
hearts = ""
for hx, hy, hs in [(430, 130, 34), (560, 90, 24), (600, 300, 40), (470, 420, 26)]:
    hearts += f'<g transform="translate({hx} {hy}) scale({hs/34})" fill="#fda4af" fill-opacity="0.5"><path d="M17 30 C-10 12 2 -8 17 4 C32 -8 44 12 17 30 Z"/></g>'
poster(
    "dating.svg", "#fb7185", "#9f1239", "#fecdd3",
    hearts,
    f'<g transform="translate(560 90) rotate(5)"><rect x="-14" y="-14" width="234" height="448" rx="34" fill="#ffffff" fill-opacity="0.2"/>{phone(0, 0, header="#9f1239", screen="#fff1f2", body=prof)}</g>',
    "DATING", "PLATEFORMES INTERACTIVES", "VL / DATING",
)

# ---------- 5. MOTION IA : timeline video + play, noir/neon ----------
motion_body = (
    '<rect x="18" y="52" width="150" height="90" rx="10" fill="#1e293b"/>'
    '<path d="M85 84 L107 97 L85 110 Z" fill="#fb923c"/>'
    '<rect x="18" y="156" width="150" height="8" rx="4" fill="#334155"/>'
    '<rect x="18" y="156" width="92" height="8" rx="4" fill="#fb923c"/>'
    '<circle cx="110" cy="160" r="7" fill="#ffffff"/>'
    '<rect x="18" y="182" width="70" height="52" rx="8" fill="#f97316"/>'
    '<rect x="94" y="182" width="70" height="52" rx="8" fill="#38bdf8"/>'
    '<rect x="18" y="244" width="342" height="26" rx="8" fill="#1e293b"/>'
    '<rect x="26" y="250" width="90" height="14" rx="7" fill="#f97316"/>'
    '<rect x="124" y="250" width="70" height="14" rx="7" fill="#38bdf8"/>'
    '<rect x="202" y="250" width="110" height="14" rx="7" fill="#a78bfa"/>'
    '<rect x="320" y="250" width="32" height="14" rx="7" fill="#34d399"/>'
)
play_big = '<g transform="translate(660 190)"><circle r="58" fill="#fb923c"/><path d="M-16 -26 L34 0 L-16 26 Z" fill="#101014"/></g>'
poster(
    "motion-ia.svg", "#111114", "#1c1c22", "#fb923c",
    play_big + '<circle cx="720" cy="420" r="90" fill="#fb923c" fill-opacity="0.12"/>',
    browser(140, 120, w=420, h=290, bar="#0d0d10", screen="#17171c", body=motion_body),
    "MOTION IA", "VIDEO & STORYTELLING", "VL / MOTION",
)

# ---------- 6. BRANDING : formes + palette, creme/jaune ----------
shapes = (
    '<circle cx="640" cy="170" r="64" fill="#f59e0b"/><rect x="560" y="250" width="120" height="120" rx="20" fill="#0ea5e9"/><path d="M730 380 L800 250 L800 380 Z" fill="#1a1a1a"/>'
    '<circle cx="520" cy="240" r="26" fill="#ffffff" stroke="#1a1a1a" stroke-width="6"/>'
    '<rect x="620" y="420" width="60" height="42" rx="8" fill="#e11d48"/>'
    '<rect x="688" y="420" width="60" height="42" rx="8" fill="#facc15"/>'
    '<rect x="756" y="420" width="60" height="42" rx="8" fill="#0ea5e9"/>'
)
swatch = '<g transform="translate(150 130)"><rect width="190" height="240" rx="16" fill="#ffffff"/><rect x="16" y="16" width="158" height="130" rx="10" fill="#f59e0b"/><rect x="16" y="158" width="100" height="14" rx="7" fill="#1a1a1a"/><rect x="16" y="182" width="70" height="12" rx="6" fill="#d4d4d8"/><rect x="16" y="206" width="54" height="14" rx="7" fill="#f59e0b"/></g>'
poster(
    "branding.svg", "#fef3c7", "#fcd34d", "#fb923c",
    shapes,
    swatch,
    "BRANDING", "IDENTITE VISUELLE", "VL / BRANDING", dark_title=True,
)

# ---------- 7. INFRA : serveurs + statuts, navy/vert ----------
infra = (
    '<rect x="24" y="46" width="170" height="86" rx="12" fill="#ffffff"/>'
    '<rect x="24" y="146" width="170" height="86" rx="12" fill="#ffffff"/>'
    '<rect x="40" y="66" width="80" height="10" rx="5" fill="#0f172a"/>'
    '<rect x="40" y="88" width="120" height="9" rx="4.5" fill="#cbd5e1"/>'
    '<circle cx="176" cy="71" r="8" fill="#22c55e"/>'
    '<circle cx="176" cy="166" r="8" fill="#fbbf24"/>'
    '<rect x="40" y="166" width="80" height="10" rx="5" fill="#0f172a"/>'
    '<rect x="40" y="188" width="120" height="9" rx="4.5" fill="#cbd5e1"/>'
    '<g transform="translate(60 254)"><rect width="130" height="94" rx="12" fill="#ffffff"/><path d="M65 14 L112 44 L65 74 L18 44 Z" fill="#e2e8f0"/><path d="M65 30 L92 44 L65 58 L38 44 Z" fill="#22c55e"/></g>'
    + ui_row(206, 270, "#e2e8f0", 100) + ui_row(206, 296, "#e2e8f0", 120) + ui_row(206, 322, "#e2e8f0", 90)
)
rings = '<circle cx="742" cy="150" r="90" fill="none" stroke="#22c55e" stroke-opacity="0.4" stroke-width="2" stroke-dasharray="6 8"/><circle cx="742" cy="150" r="56" fill="none" stroke="#22c55e" stroke-opacity="0.6" stroke-width="2"/>'
poster(
    "infra.svg", "#0b1220", "#0f172a", "#22c55e",
    rings,
    browser(190, 130, w=420, h=290, body=infra),
    "INFRA WEB", "DNS - SMTP - EMAILS", "VL / INFRA",
)

# ---------- 8. FINTECH : carte paiement + tel, emerald ----------
fin_body = (
    f'<rect x="24" y="62" width="158" height="96" rx="14" fill="#059669"/>'
    f'<rect x="40" y="78" width="44" height="32" rx="6" fill="#fbbf24"/>'
    f'<rect x="40" y="124" width="110" height="12" rx="6" fill="#ffffff" fill-opacity="0.85"/>'
    f'<text x="40" y="150" {FONT} font-size="14" font-weight="700" fill="#ffffff">$ 2,450.00</text>'
    + f'<rect x="24" y="176" width="74" height="40" rx="10" fill="#ffffff"/><text x="61" y="201" text-anchor="middle" {FONT} font-size="12" font-weight="700" fill="#0f172a">Envoyer</text>'
    + f'<rect x="108" y="176" width="74" height="40" rx="10" fill="#ecfdf5"/><text x="145" y="201" text-anchor="middle" {FONT} font-size="12" font-weight="700" fill="#059669">Recevoir</text>'
    + ui_row(36, 236, "#f1f5f9", 120) + ui_row(36, 262, "#f1f5f9", 100) + ui_row(36, 288, "#f1f5f9", 130) + ui_row(36, 314, "#f1f5f9", 90)
)
fcard = '<g transform="translate(500 150) rotate(-6)"><rect width="260" height="160" rx="20" fill="#065f46"/><rect x="0" y="30" width="260" height="14" fill="#064e3b"/><rect x="22" y="24" width="46" height="34" rx="6" fill="#fbbf24"/><rect x="22" y="112" width="140" height="13" rx="6.5" fill="#ffffff" fill-opacity="0.9"/><circle cx="216" cy="112" r="18" fill="#fbbf24" fill-opacity="0.85"/><circle cx="234" cy="112" r="18" fill="#34d399" fill-opacity="0.8"/></g>'
poster(
    "fintech.svg", "#065f46", "#022c22", "#34d399",
    fcard + '<circle cx="750" cy="430" r="90" fill="#34d399" fill-opacity="0.14"/>',
    f'<g transform="translate(600 110) rotate(4)">{phone(0, 0, header="#064e3b", screen="#ffffff", body=fin_body)}</g>',
    "FINTECH", "PAIEMENTS DIGITAUX", "VL / FINTECH",
)

print("Terminé.")
