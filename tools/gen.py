"""Generate the Next.js app from the design files."""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(__file__))
from html2jsx import parse, emit, Node  # noqa: E402

D = "/home/claude/design"
OUT = "/home/claude/redesignforombd/app"


def strip_style(node, props, extra=""):
    attrs = []
    for k, v in node.attrs:
        if k == "style":
            decls = [d for d in v.split(";") if d.strip() and d.split(":")[0].strip() not in props]
            v = "; ".join(d.strip() for d in decls)
            if extra:
                v += "; " + extra
        attrs.append((k, v))
    node.attrs = attrs


def wrap(node, cls):
    """Return a div.cls wrapper around node (keeps node's own styles intact)."""
    w = Node("div", [("class", cls)], node.parent)
    w.children = [node]
    return w


def elements(n):
    return [c for c in n.children if not isinstance(c, str)]


def page_file(name, body, rel="../"):
    imports = ['import Link from "next/link";']
    if "<MobileHeader" in body:
        imports.append(f'import MobileHeader from "{rel}components/MobileHeader";')
    if "<MobileHome" in body:
        imports.append(f'import MobileHome from "{rel}components/MobileHome";')
    if "<SiteHeader" in body:
        imports.append(f'import SiteHeader from "{rel}components/SiteHeader";')
    if "<SiteFooter" in body:
        imports.append(f'import SiteFooter from "{rel}components/SiteFooter";')
    if "<HeroSlider" in body:
        imports.append(f'import HeroSlider from "{rel}components/HeroSlider";')
    if "<NewsTicker" in body:
        imports.append(f'import NewsTicker from "{rel}components/NewsTicker";')
    if "<MobileApply" in body:
        imports.append(f'import MobileApply from "{rel}components/MobileApply";')
    return "\n".join(imports) + f"\n\nexport default function {name}() {{\n  return (\n{body}\n  );\n}}\n"


def indent(s, n):
    return "\n".join(("  " * n + l) if l.strip() else l for l in s.split("\n"))


def site_chrome(root, active, mobile_header):
    """Swap the design's top bar, header and footer for the shared tourism-style ones."""
    kids = elements(root)
    footers = [k for k in kids if k.tag == "footer"]
    header = next(k for k in kids if k.tag == "header")
    i = kids.index(header)
    topbar = kids[i - 1] if i > 0 else None
    footer = footers[-1] if footers else None
    dwrap = Node("div", [("class", "d-only")], root)
    dwrap.children = [Node("SiteHeader", [("active", active)] if active else [], dwrap)]
    new = []
    if mobile_header:
        mwrap = Node("div", [("class", "m-only")], root)
        mwrap.children = [Node("MobileHeader", [], mwrap)]
        new.append(mwrap)
    for c in root.children:
        if c is header:
            new.append(dwrap)
        elif c is topbar:
            continue
        elif c is footer:
            new.append(Node("SiteFooter", [], root))
        else:
            new.append(c)
    if footer is None:
        new.append(Node("SiteFooter", [], root))
    root.children = new
    # page background follows the theme
    root.attrs = [(k, v.replace("background: #FFFFFF", "background: #F8FAFC") if k == "style" else v) for k, v in root.attrs]


def desktop_page(fname, comp, route_dir, mobile_comp=None, title=None, transform=None, active=None):
    root = parse(f"{D}/{fname}")
    if transform:
        transform(root)
    site_chrome(root, active, mobile_header=not mobile_comp)
    if mobile_comp:
        # full swap: desktop version on wide screens, dedicated mobile design below 768px
        body = (
            "    <>\n"
            '      <div className="d-only">\n'
            + indent(emit(root), 4)
            + "\n      </div>\n"
            '      <div className="m-only">\n'
            f"        <{mobile_comp} />\n"
            "      </div>\n"
            "    </>"
        )
    else:
        body = indent(emit(root), 2)
    path = f"{OUT}/{route_dir}" if route_dir else OUT
    os.makedirs(path, exist_ok=True)
    src = page_file(comp, body, "../" if route_dir else "./")
    if title:
        src = src.replace("\n\nexport default", f'\n\nexport const metadata = {{ title: "{title}" }};\n\nexport default', 1)
    open(f"{path}/page.jsx", "w").write(src)


def mobile_component(fname, comp, fill_screen=False, menu=False, transform=None):
    root = parse(f"{D}/{fname}")
    if transform:
        transform(root)
    strip_style(root, {"width", "height", "overflow"}, "min-height: 100vh" if fill_screen else "")
    jsx = emit(root, 2)
    head = ['import Link from "next/link";']
    if "<MenuButton" in jsx:
        head.append('import MenuButton from "./MenuButton";')
    if "<HeroSlider" in jsx:
        head.append('import HeroSlider from "./HeroSlider";')
    if "<NewsTicker" in jsx:
        head.append('import NewsTicker from "./NewsTicker";')
    src = "\n".join(head) + f"\n\nexport default function {comp}() {{\n  return (\n{jsx}\n  );\n}}\n"
    open(f"{OUT}/components/{comp}.jsx", "w").write(src)
    return root


os.makedirs(f"{OUT}/components", exist_ok=True)


def first(n, tag):
    return next(c for c in elements(n) if c.tag == tag)


def insert_after(parent, node, new):
    i = parent.children.index(node)
    new.parent = parent
    parent.children.insert(i + 1, new)


def home_slider(root):
    """ombudsman.az-style slider replaces the hero text column; news ticker under the hero."""
    hero = first(root, "section")
    inner = elements(hero)[0]
    left = elements(inner)[0]
    slider = Node("HeroSlider", [], inner)
    inner.children[inner.children.index(left)] = slider
    insert_after(root, hero, Node("NewsTicker", [], root))


def mobile_home_slider(root):
    hero = first(root, "section")
    kids = elements(hero)
    for k in kids[:3]:  # eyebrow, heading, intro
        hero.children.remove(k)
    hero.children.insert(0, Node("HeroSlider", [("compact", "__TRUE__")], hero))
    insert_after(root, hero, Node("NewsTicker", [], root))

# --- mobile pieces ---------------------------------------------------------
mobile_component("MobilMuraciet.html", "MobileApply", fill_screen=True)

# Mobile header = the header of the mobile home design
ana = parse(f"{D}/MobilAna.html")
hdr = elements(ana)[0]
strip_style(hdr, set(), "background: #FFFFFF")
jsx = emit(hdr, 2)
open(f"{OUT}/components/MobileHeader.jsx", "w").write(
    'import Link from "next/link";\nimport MenuButton from "./MenuButton";\n\n'
    "export default function MobileHeader() {\n  return (\n" + jsx + "\n  );\n}\n"
)

# Mobile menu overlay
menu = parse(f"{D}/MobilMenyu.html")
strip_style(menu, {"width", "height", "overflow"}, "min-height: 100%")
# menu links that are '#' in the design point at real pages where one exists
link_fix = {"Ombudsman": "Haqqinda.dc.html", "Xəbərlər və media": "Xeberler.dc.html", "Əlaqə": "Elaqe.dc.html"}


def fix_links(n):
    for c in elements(n):
        if c.tag == "a":
            label = "".join(x for x in c.children if isinstance(x, str)).strip()
            if label in link_fix:
                c.attrs = [(k, link_fix[label] if k == "href" else v) for k, v in c.attrs]
            if dict(c.attrs).get("aria-label") == "Menyunu bağla":
                c.attrs = [(k, "#close" if k == "href" else v) for k, v in c.attrs]
        fix_links(c)


fix_links(menu)
jsx = emit(menu, 3)
jsx = re.sub(r'<a href="#close"([^>]*)>', r'<a href="#" onClick={(e) => { e.preventDefault(); onClose(); }}\1>', jsx)
open(f"{OUT}/components/MobileMenu.jsx", "w").write(
    '"use client";\nimport Link from "next/link";\n\n'
    "export default function MobileMenu({ onClose }) {\n"
    "  return (\n"
    '    <div className="mm" role="dialog" aria-modal="true" aria-label="Menyu"\n'
    '      style={{ position: "fixed", inset: 0, zIndex: 1000, overflowY: "auto", background: "#0B2545" }}\n'
    "      onClick={(e) => { const a = e.target.closest(\"a\"); if (a && a.getAttribute(\"href\") !== \"#\") onClose(); }}>\n"
    + jsx + "\n    </div>\n  );\n}\n"
)

# --- desktop pages ---------------------------------------------------------
# home page (app/page.jsx) is hand-built in the tourism.gov.az layout
desktop_page("Muraciet.html", "ApplyPage", "muraciet", mobile_comp="MobileApply", title="Onlayn müraciət — Ombudsman")
desktop_page("Haqqinda.html", "AboutPage", "haqqinda", title="Ombudsman haqqında", active="haqqinda")
desktop_page("Xeberler.html", "NewsPage", "xeberler", title="Xəbərlər — Ombudsman", active="xeberler")
desktop_page("Xeber.html", "ArticlePage", "xeber", title="Xəbər — Ombudsman", active="xeberler")
desktop_page("Elaqe.html", "ContactPage", "elaqe", title="Əlaqə — Ombudsman", active="elaqe")
print("ok")
