#!/usr/bin/env python3
"""
ZONE ELEVATORS - illustration generator
---------------------------------------
Builds the SVG artwork in ../images from shared engineering-drawing
primitives, so every illustration shares one light source, one line
weight and one palette. Re-run after editing GEOMETRY:

    python3 tools/make-images.py

Line art rather than stock photography: it stays crisp at any size,
weighs a few kB, and reads as a technical drawing - which is the
register an elevator engineering company should speak in.
"""

import os

W, H = 800, 600

# Palette mirrors the CSS tokens in style.css. Five values, nothing else:
# background, surface, primary, secondary, text.
GRAPHITE = "#0C1117"    # --bg
GRAPHITE_3 = "#1E2833"  # --surface-2
DEPTH = "#1B3A4E"       # --depth
STEEL = "#4A7591"       # --primary-deep
SILVER = "#BCD4E3"      # --secondary
PRIMARY = "#6F9FBC"     # --primary
LIFT = "#8FB6CE"        # --primary-lift


def defs(i):
    return f"""<defs>
  <linearGradient id="bg{i}" x1="0" y1="0" x2="0.6" y2="1">
    <stop offset="0%" stop-color="{GRAPHITE_3}"/>
    <stop offset="100%" stop-color="{GRAPHITE}"/>
  </linearGradient>
  <radialGradient id="glow{i}" cx="50%" cy="34%" r="62%">
    <stop offset="0%" stop-color="{DEPTH}" stop-opacity="0.9"/>
    <stop offset="52%" stop-color="{PRIMARY}" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="{GRAPHITE}" stop-opacity="0"/>
  </radialGradient>
  <!-- userSpaceOnUse, not the default objectBoundingBox: a perfectly
       vertical or horizontal <line> has a zero-area box, and an
       objectBoundingBox gradient on one resolves to nothing at all. -->
  <linearGradient id="line{i}" gradientUnits="userSpaceOnUse"
                  x1="90" y1="{H}" x2="{W - 60}" y2="40">
    <stop offset="0%" stop-color="{STEEL}"/>
    <stop offset="38%" stop-color="{PRIMARY}"/>
    <stop offset="72%" stop-color="{LIFT}"/>
    <stop offset="100%" stop-color="{SILVER}"/>
  </linearGradient>
  <linearGradient id="shaftlight{i}" gradientUnits="userSpaceOnUse"
                  x1="0" y1="{H}" x2="0" y2="0">
    <stop offset="0%" stop-color="{SILVER}" stop-opacity="0"/>
    <stop offset="55%" stop-color="{SILVER}" stop-opacity="0.13"/>
    <stop offset="100%" stop-color="{SILVER}" stop-opacity="0.02"/>
  </linearGradient>
  <filter id="bloom{i}" x="-20%" y="-20%" width="140%" height="140%">
    <feGaussianBlur stdDeviation="7"/>
  </filter>
  <filter id="haze{i}" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="46"/>
  </filter>
</defs>"""


def levels(i, step=60, opacity=0.07):
    """Faint horizontal rules - the floor levels every drawing sits between."""
    out = []
    y = step
    while y < H:
        out.append(
            f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="{SILVER}" '
            f'stroke-width="1" opacity="{opacity}"/>'
        )
        y += step
    return "\n".join(out)


def build(name, i, shaft, body, accents=""):
    """shaft = soft vertical light column; body = the linework."""
    art = "\n".join(body)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img">
{defs(i)}
<rect width="{W}" height="{H}" fill="url(#bg{i})"/>
<rect width="{W}" height="{H}" fill="url(#glow{i})"/>
{levels(i)}
{shaft}

<!-- bloom pass: the same linework, blurred, so edges catch light -->
<g stroke="url(#line{i})" fill="none" stroke-width="7" stroke-linejoin="round"
   stroke-linecap="round" filter="url(#bloom{i})" opacity="0.42">
{art}
</g>

<!-- drawn pass -->
<g stroke="url(#line{i})" fill="none" stroke-width="2.2" stroke-linejoin="round"
   stroke-linecap="round">
{art}
</g>
{accents}
</svg>
"""
    path = os.path.join(os.path.dirname(__file__), "..", "images", name)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(svg)
    print("wrote", name, len(svg), "bytes")


def column(x, w, op=1.0, i=1):
    """A soft shaft of light behind the subject. Blurred so the column
    has no edges of its own and reads as atmosphere, not a rectangle."""
    return (f'<g filter="url(#haze{i})" opacity="{op}">'
            f'<rect x="{x}" y="-40" width="{w}" height="{H + 80}" '
            f'fill="url(#shaftlight{i})"/></g>')


# ---------------------------------------------------------------------
# GEOMETRY - one entry per illustration
# ---------------------------------------------------------------------

def cabin_interior():
    b = [
        # cabin shell
        '<path d="M150 120 L650 120 L650 520 L150 520 Z"/>',
        '<path d="M210 168 L590 168 L590 470 L210 470 Z"/>',
        # rear wall panel joints
        '<line x1="330" y1="168" x2="330" y2="470"/>',
        '<line x1="470" y1="168" x2="470" y2="470"/>',
        # handrail
        '<path d="M232 372 L568 372"/>',
        '<path d="M232 372 L232 386"/>',
        '<path d="M568 372 L568 386"/>',
        # ceiling light coffer
        '<rect x="252" y="150" width="296" height="22" rx="6"/>',
        '<line x1="316" y1="150" x2="316" y2="172"/>',
        '<line x1="400" y1="150" x2="400" y2="172"/>',
        '<line x1="484" y1="150" x2="484" y2="172"/>',
        # floor reflection line
        '<path d="M210 470 L590 470"/>',
        '<path d="M150 520 L210 470"/>',
        '<path d="M650 520 L590 470"/>',
        '<path d="M150 120 L210 168"/>',
        '<path d="M650 120 L590 168"/>',
        # car operating panel
        '<rect x="600" y="230" width="34" height="196" rx="10"/>',
        '<line x1="608" y1="262" x2="626" y2="262"/>',
        '<circle cx="617" cy="300" r="6"/>',
        '<circle cx="617" cy="326" r="6"/>',
        '<circle cx="617" cy="352" r="6"/>',
        '<circle cx="617" cy="378" r="6"/>',
        # position indicator
        '<rect x="352" y="128" width="96" height="0.5"/>',
    ]
    return b


def landing_doors():
    b = [
        # architrave / jamb
        '<rect x="176" y="96" width="448" height="452" rx="4"/>',
        '<rect x="212" y="150" width="376" height="398"/>',
        # centre split
        '<line x1="400" y1="150" x2="400" y2="548"/>',
        # leaf ribs
        '<line x1="300" y1="150" x2="300" y2="548"/>',
        '<line x1="500" y1="150" x2="500" y2="548"/>',
        # sill
        '<path d="M212 548 L588 548"/>',
        '<path d="M176 548 L624 548"/>',
        # floor indicator above the doors
        '<rect x="330" y="106" width="140" height="34" rx="8"/>',
        '<path d="M362 130 L374 114 L386 130"/>',
        '<line x1="404" y1="130" x2="404" y2="114"/>',
        '<path d="M420 118 L436 118 L436 130 L420 130 L420 118"/>',
        # landing call station
        '<rect x="646" y="268" width="42" height="86" rx="10"/>',
        '<path d="M660 296 L667 286 L674 296"/>',
        '<path d="M660 328 L667 338 L674 328"/>',
    ]
    return b


def shaft_installation():
    b = [
        # hoistway walls
        '<line x1="120" y1="40" x2="120" y2="560"/>',
        '<line x1="680" y1="40" x2="680" y2="560"/>',
        # guide rails
        '<line x1="212" y1="40" x2="212" y2="560"/>',
        '<line x1="228" y1="40" x2="228" y2="560"/>',
        '<line x1="572" y1="40" x2="572" y2="560"/>',
        '<line x1="588" y1="40" x2="588" y2="560"/>',
        # rail brackets
        '<path d="M120 150 L212 150"/><path d="M588 150 L680 150"/>',
        '<path d="M120 320 L212 320"/><path d="M588 320 L680 320"/>',
        '<path d="M120 490 L212 490"/><path d="M588 490 L680 490"/>',
        # car sling + car
        '<rect x="244" y="252" width="312" height="228" rx="6"/>',
        '<rect x="272" y="282" width="256" height="170"/>',
        '<line x1="400" y1="282" x2="400" y2="452"/>',
        # sling uprights and crosshead
        '<path d="M244 252 L244 200 L556 200 L556 252"/>',
        '<line x1="400" y1="200" x2="400" y2="252"/>',
        # ropes to the top
        '<line x1="376" y1="200" x2="376" y2="40"/>',
        '<line x1="400" y1="200" x2="400" y2="40"/>',
        '<line x1="424" y1="200" x2="424" y2="40"/>',
        # counterweight
        '<rect x="614" y="330" width="46" height="132" rx="4"/>',
        '<line x1="614" y1="366" x2="660" y2="366"/>',
        '<line x1="614" y1="398" x2="660" y2="398"/>',
        '<line x1="614" y1="430" x2="660" y2="430"/>',
        '<line x1="637" y1="330" x2="637" y2="40"/>',
        # buffer at pit
        '<path d="M382 480 L382 528 L418 528 L418 480"/>',
        '<path d="M360 528 L440 528"/>',
    ]
    return b


def machine_room():
    b = [
        # traction machine bedplate
        '<rect x="150" y="360" width="330" height="42" rx="6"/>',
        '<path d="M186 402 L186 452"/><path d="M444 402 L444 452"/>',
        '<path d="M150 452 L480 452"/>',
        # motor body
        '<rect x="176" y="250" width="180" height="110" rx="16"/>',
        '<line x1="212" y1="250" x2="212" y2="360"/>',
        '<line x1="248" y1="250" x2="248" y2="360"/>',
        '<line x1="284" y1="250" x2="284" y2="360"/>',
        '<line x1="320" y1="250" x2="320" y2="360"/>',
        # sheave
        '<circle cx="418" cy="298" r="62"/>',
        '<circle cx="418" cy="298" r="42"/>',
        '<circle cx="418" cy="298" r="9"/>',
        '<line x1="356" y1="284" x2="480" y2="284"/>',
        '<line x1="356" y1="312" x2="480" y2="312"/>',
        # ropes leaving the sheave
        '<path d="M418 236 L418 120"/>',
        '<path d="M480 298 L560 298 L560 120"/>',
        # controller cabinet
        '<rect x="556" y="188" width="128" height="264" rx="8"/>',
        '<rect x="578" y="214" width="84" height="52" rx="4"/>',
        '<line x1="578" y1="300" x2="662" y2="300"/>',
        '<line x1="578" y1="322" x2="662" y2="322"/>',
        '<line x1="578" y1="344" x2="662" y2="344"/>',
        '<line x1="578" y1="366" x2="662" y2="366"/>',
        '<circle cx="600" cy="410" r="8"/>',
        '<circle cx="630" cy="410" r="8"/>',
    ]
    return b


def control_panel():
    b = [
        # faceplate
        '<rect x="268" y="70" width="264" height="470" rx="26"/>',
        '<rect x="296" y="100" width="208" height="410" rx="14"/>',
        # display
        '<rect x="322" y="128" width="156" height="62" rx="8"/>',
        '<path d="M366 174 L380 150 L394 174"/>',
        '<line x1="418" y1="174" x2="418" y2="150"/>',
        '<path d="M432 150 L448 150 L448 174 L432 174"/>',
        # button grid
        '<circle cx="352" cy="242" r="19"/><circle cx="448" cy="242" r="19"/>',
        '<circle cx="352" cy="300" r="19"/><circle cx="448" cy="300" r="19"/>',
        '<circle cx="352" cy="358" r="19"/><circle cx="448" cy="358" r="19"/>',
        # door open / close
        '<circle cx="352" cy="430" r="19"/>',
        '<path d="M346 424 L340 430 L346 436"/><path d="M358 424 L364 430 L358 436"/>',
        '<circle cx="448" cy="430" r="19"/>',
        '<path d="M440 424 L446 430 L440 436"/><path d="M456 424 L450 430 L456 436"/>',
        # alarm
        '<circle cx="400" cy="486" r="16"/>',
        '<path d="M392 486 q8 -12 16 0"/>',
    ]
    return b


def modern_building():
    b = [
        # tower
        '<path d="M180 540 L180 128 L470 92 L470 540"/>',
        # glazed shaft on the facade
        '<rect x="500" y="128" width="120" height="412"/>',
        '<line x1="560" y1="128" x2="560" y2="540"/>',
        # cabin inside the glazed shaft
        '<rect x="516" y="252" width="88" height="80" rx="4"/>',
        '<line x1="560" y1="252" x2="560" y2="332"/>',
        # floor plates
        '<path d="M180 196 L470 168"/>',
        '<path d="M180 264 L470 244"/>',
        '<path d="M180 332 L470 320"/>',
        '<path d="M180 400 L470 396"/>',
        '<path d="M180 468 L470 472"/>',
        '<line x1="500" y1="196" x2="620" y2="196"/>',
        '<line x1="500" y1="264" x2="620" y2="264"/>',
        '<line x1="500" y1="332" x2="620" y2="332"/>',
        '<line x1="500" y1="400" x2="620" y2="400"/>',
        '<line x1="500" y1="468" x2="620" y2="468"/>',
        # mullions
        '<line x1="252" y1="540" x2="252" y2="119"/>',
        '<line x1="325" y1="540" x2="325" y2="110"/>',
        '<line x1="398" y1="540" x2="398" y2="101"/>',
        # ground
        '<path d="M120 540 L700 540"/>',
        '<path d="M300 540 L300 500 L352 500 L352 540"/>',
    ]
    return b


def modernisation():
    b = [
        # existing car, left: single swing door, tiny vision panel,
        # a lone push button - the things a retrofit replaces
        '<rect x="104" y="196" width="216" height="284" rx="2"/>',
        '<rect x="126" y="220" width="172" height="236" rx="1"/>',
        '<rect x="150" y="244" width="60" height="44" rx="1"/>',
        '<circle cx="278" cy="338" r="10"/>',
        '<path d="M104 480 L320 480"/>',
        '<path d="M104 196 L320 196"/>',
        # the upgrade itself: one rising arrow between the two cars
        '<path d="M400 452 L400 268"/>',
        '<path d="M376 296 L400 268 L424 296"/>',
        '<path d="M372 468 L428 468"/>',
        # upgraded car, right
        '<rect x="460" y="150" width="228" height="330" rx="14"/>',
        '<line x1="574" y1="188" x2="574" y2="480"/>',
        '<rect x="486" y="188" width="176" height="266" rx="6"/>',
        '<rect x="512" y="116" width="124" height="28" rx="8"/>',
        '<path d="M546 138 L558 122 L570 138"/>',
        '<line x1="590" y1="138" x2="590" y2="122"/>',
        '<path d="M460 480 L688 480"/>',
        # new operating panel
        '<rect x="646" y="242" width="30" height="150" rx="9"/>',
        '<circle cx="661" cy="278" r="6"/>',
        '<circle cx="661" cy="304" r="6"/>',
        '<circle cx="661" cy="330" r="6"/>',
        '<circle cx="661" cy="356" r="6"/>',
    ]
    return b


def maintenance():
    """A controller opened for a periodic inspection. No figures: a
    drawn technician competes with the equipment and dates badly."""
    b = [
        # cabinet carcass, door swung open toward the viewer
        '<rect x="120" y="124" width="250" height="384" rx="8"/>',
        '<path d="M370 124 L470 166 L470 466 L370 508"/>',
        '<line x1="470" y1="166" x2="470" y2="466"/>',
        # door louvres
        '<line x1="392" y1="212" x2="452" y2="238"/>',
        '<line x1="392" y1="244" x2="452" y2="270"/>',
        '<line x1="392" y1="276" x2="452" y2="302"/>',
        # backplane: relays in a row
        '<rect x="152" y="160" width="186" height="58" rx="4"/>',
        '<line x1="183" y1="160" x2="183" y2="218"/>',
        '<line x1="214" y1="160" x2="214" y2="218"/>',
        '<line x1="245" y1="160" x2="245" y2="218"/>',
        '<line x1="276" y1="160" x2="276" y2="218"/>',
        '<line x1="307" y1="160" x2="307" y2="218"/>',
        # terminal rails
        '<line x1="152" y1="262" x2="338" y2="262"/>',
        '<line x1="152" y1="292" x2="338" y2="292"/>',
        '<line x1="152" y1="322" x2="338" y2="322"/>',
        # drive module with heatsink fins
        '<rect x="152" y="352" width="112" height="118" rx="5"/>',
        '<line x1="172" y1="352" x2="172" y2="470"/>',
        '<line x1="192" y1="352" x2="192" y2="470"/>',
        '<line x1="212" y1="352" x2="212" y2="470"/>',
        '<line x1="232" y1="352" x2="232" y2="470"/>',
        # status lamps
        '<circle cx="298" cy="378" r="10"/>',
        '<circle cx="298" cy="412" r="10"/>',
        '<circle cx="298" cy="446" r="10"/>',
        # diagnostic handset on the bench, cable plugged into the rail
        '<rect x="560" y="286" width="118" height="182" rx="14"/>',
        '<rect x="580" y="308" width="78" height="62" rx="4"/>',
        '<line x1="594" y1="330" x2="644" y2="330"/>',
        '<line x1="594" y1="350" x2="628" y2="350"/>',
        '<circle cx="600" cy="404" r="9"/>',
        '<circle cx="638" cy="404" r="9"/>',
        '<circle cx="600" cy="438" r="9"/>',
        '<circle cx="638" cy="438" r="9"/>',
        # lead running from the handset down across the bench and
        # back into the terminal rail
        '<path d="M560 420 q-52 34 -108 30 T 338 330"/>',
        # signed-off inspection card, propped against the cabinet
        '<rect x="486" y="356" width="60" height="112" rx="5"/>',
        '<line x1="500" y1="384" x2="532" y2="384"/>',
        '<line x1="500" y1="404" x2="532" y2="404"/>',
        '<line x1="500" y1="424" x2="522" y2="424"/>',
        '<path d="M500 446 L508 454 L532 436"/>',
        # bench
        '<path d="M498 468 L716 468"/>',
        '<path d="M576 468 L576 508"/>',
        '<path d="M662 468 L662 508"/>',
    ]
    return b


IMAGES = [
    ("kabina-premium.svg", 1, column(300, 200, 0.55, 1), cabin_interior()),
    ("dyert-automatike.svg", 2, column(240, 320, 0.5, 2), landing_doors()),
    ("instalim-i-ri.svg", 3, column(250, 300, 0.62, 3), shaft_installation()),
    ("dhoma-teknike.svg", 4, column(150, 340, 0.42, 4), machine_room()),
    ("paneli-kontrollit.svg", 5, column(280, 240, 0.55, 5), control_panel()),
    ("ndertesa-moderne.svg", 6, column(490, 140, 0.6, 6), modern_building()),
    ("modernizim.svg", 7, column(452, 250, 0.5, 7), modernisation()),
    ("mirembajtje.svg", 8, column(120, 340, 0.4, 8), maintenance()),
]

if __name__ == "__main__":
    for name, idx, shaft, body in IMAGES:
        build(name, idx, shaft, body)
