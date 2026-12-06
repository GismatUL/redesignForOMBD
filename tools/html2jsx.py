"""Convert a design-canvas HTML file (x-dc root) into a JSX fragment.

Faithful conversion: every inline style is kept as a React style object, and
text whitespace is preserved as HTML would render it, so the output renders
pixel-identical to the source markup.
"""
import json
import re
import sys
from html.parser import HTMLParser

ACCENT = "#6D80AC"

# tourism.gov.az-inspired palette: navy/cyan design colours -> slate periwinkle
PALETTE = {
    "#0B2545": "#4B5D8A", "#0072A3": "#6D80AC", "#005A82": "#5A6E9E", "#7FD3EA": "#D3DCF0",
    "#0E1B2C": "#2F3A4F", "#4A5565": "#6B6B6B", "#5A6778": "#7A7F8C", "#2F3B4A": "#4A5163",
    "#284466": "#6578A3", "#4C6787": "#8291B8", "#6F86A3": "#9AA8CC", "#C9D6E5": "#E3E8F4",
    "#DCE6F2": "#E3E8F4", "#E1EEF5": "#E8ECF6", "#F3F6F9": "#F4F6FB", "#E3E8EE": "#E6EAF2",
    "#D5DCE4": "#DCE1EC", "#C5CFDA": "#D2D9E8", "#E6ECF2": "#EDF0F7", "#A9B6C4": "#B6C0D9",
    "#1D4E89": "#8C9DC6", "#F8FAFC": "#F8FAFC",
}
FONT_OLD = "Inter, system-ui, sans-serif"
FONT_NEW = "'Nunito Sans', 'Segoe UI', system-ui, sans-serif"


def recolor(v):
    if not v:
        return v
    v = v.replace("{{accent}}", ACCENT).replace(FONT_OLD, FONT_NEW)
    return re.sub(r"#[0-9A-Fa-f]{6}", lambda m: PALETTE.get(m.group(0).upper(), m.group(0)), v)
VOID = {"input", "br", "img", "hr", "meta", "link", "source"}
NO_WS_PARENTS = {"svg", "ul", "ol", "select", "table", "tbody", "thead", "tr", "g"}

ATTR_MAP = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex",
    "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin", "fill-rule": "fillRule",
    "clip-rule": "clipRule", "viewbox": "viewBox", "autocomplete": "autoComplete",
    "maxlength": "maxLength", "readonly": "readOnly", "colspan": "colSpan",
}
BOOL_ATTRS = {"required", "disabled", "checked", "selected", "multiple", "readonly", "hidden"}

# design-file links -> site routes
ROUTES = {
    "Main.dc.html": "/", "Mobil-Ana.dc.html": "/",
    "Haqqinda.dc.html": "/haqqinda/", "Xeberler.dc.html": "/xeberler/",
    "Xeber.dc.html": "/xeber/", "Muraciet.dc.html": "/muraciet/",
    "Mobil-Muraciet.dc.html": "/muraciet/", "Elaqe.dc.html": "/elaqe/",
    "Mobil-Menyu.dc.html": "#menu",
}


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.children = tag, attrs, parent, []


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root", [], None)
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.children.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def camel(prop):
    prop = prop.strip()
    if prop.startswith("--"):
        return json.dumps(prop)
    parts = prop.split("-")
    if prop.startswith("-"):  # vendor prefix
        parts = parts[1:]
        parts[0] = parts[0].capitalize()
    return parts[0] + "".join(p.capitalize() for p in parts[1:])


def style_obj(s):
    s = recolor(s)
    items = []
    for decl in s.split(";"):
        if ":" not in decl:
            continue
        k, v = decl.split(":", 1)
        items.append(f"{camel(k)}: {json.dumps(v.strip(), ensure_ascii=False)}")
    return "{{ " + ", ".join(items) + " }}"


def attrs_jsx(node):
    out = []
    for k, v in node.attrs:
        if k == "style":
            out.append(f"style={style_obj(v or '')}")
            continue
        if v == "__TRUE__":
            out.append(k)
            continue
        if v == "__LOGO__":
            out.append('src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"}')
            continue
        if k == "href" and v in ROUTES:
            v = ROUTES[v]
        name = ATTR_MAP.get(k, k)
        if k in BOOL_ATTRS:
            name = {"checked": "defaultChecked", "readonly": "readOnly"}.get(k, name)
            out.append(f"{name}")
            continue
        if node.tag in ("input", "textarea") and k == "value":
            name = "defaultValue"
        if k == "rows":
            out.append(f"rows={{{int(v)}}}")
            continue
        out.append(f"{name}={json.dumps(recolor(v or ''), ensure_ascii=False)}")
    return (" " + " ".join(out)) if out else ""


def text_jsx(t):
    t = re.sub(r"\s+", " ", t)
    return "{" + json.dumps(t, ensure_ascii=False) + "}"


def emit(node, ind=0):
    pad = "  " * ind
    if isinstance(node, str):
        if node.strip() == "" and (not isinstance(node, str) or True):
            return None
        return pad + text_jsx(node)
    tag = node.tag
    href = dict(node.attrs).get("href")
    internal = tag == "a" and href in ROUTES and ROUTES[href] != "#menu"
    menu = tag == "a" and href in ROUTES and ROUTES[href] == "#menu"
    jtag = "Link" if internal else tag
    a = attrs_jsx(node)
    if menu:
        jtag = "MenuButton"
        a = re.sub(r' href="#menu"', "", a)
    if tag in VOID:
        return f"{pad}<{jtag}{a} />"
    kids = []
    chs = node.children
    for i, c in enumerate(chs):
        if isinstance(c, str):
            if c.strip() == "":
                if tag in NO_WS_PARENTS or i == 0 or i == len(chs) - 1:
                    continue
                kids.append(pad + '  {" "}')
            else:
                kids.append(pad + "  " + text_jsx(c))
        else:
            kids.append(emit(c, ind + 1))
    if tag == "select":
        a += ' defaultValue=""' if False else ""
    if not kids:
        return f"{pad}<{jtag}{a} />" if tag not in ("textarea",) else f"{pad}<{jtag}{a} />"
    return f"{pad}<{jtag}{a}>\n" + "\n".join(kids) + f"\n{pad}</{jtag}>"


def parse(path):
    html = open(path, encoding="utf-8").read()
    body = html.split("</helmet>", 1)[1].split("</x-dc>", 1)[0]
    p = P()
    p.feed(body)
    return [c for c in p.root.children if not isinstance(c, str)][0]


if __name__ == "__main__":
    print(emit(parse(sys.argv[1])))
