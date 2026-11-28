import json, re, sys, unicodedata

S = sys.argv[1]
wiki = open(f"{S}/raw/list.wiki").read()
fr = json.load(open(f"{S}/raw/frnames.json"))

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", s)

name2code = {}
for code, names in fr.items():
    for n in (names if isinstance(names, list) else [names]):
        name2code[norm(n)] = code
MANUAL = {
    "Birmanie": "MM", "Biélorussie": "BY", "Cap-Vert": "CV", "Corée du Nord": "KP", "Corée du Sud": "KR",
    "États-Unis": "US", "Eswatini": "SZ", "Iran": "IR", "Kosovo": "XK", "Laos": "LA", "Macédoine du Nord": "MK",
    "Micronésie": "FM", "Moldavie": "MD", "Palestine": "PS", "République centrafricaine": "CF",
    "République démocratique du Congo": "CD", "République du Congo": "CG", "Congo": "CG", "Russie": "RU",
    "Syrie": "SY", "Taïwan": "TW", "Tanzanie": "TZ", "Tchéquie": "CZ", "Timor oriental": "TL", "Vatican": "VA",
    "Venezuela": "VE", "Viêt Nam": "VN", "Vietnam": "VN", "Bolivie": "BO", "Brunei": "BN", "Royaume-Uni": "GB",
    "Côte d'Ivoire": "CI", "Îles Cook": "CK", "Niue": "NU", "Saint-Christophe-et-Niévès": "KN",
    "Sao Tomé-et-Principe": "ST", "Îles Marshall": "MH", "Îles Salomon": "SB", "Guinée-Bissau": "GW",
    "Bosnie-Herzégovine": "BA", "Émirats arabes unis": "AE", "Pays-Bas": "NL", "République dominicaine": "DO",
    "Saint-Vincent-et-les-Grenadines": "VC", "Sainte-Lucie": "LC", "Kirghizistan": "KG", "Libye": "LY",
    "Îles Vierges des États-Unis": "VI", "Îles Vierges britanniques": "VG", "Îles Caïmans": "KY",
    "Îles Féroé": "FO", "Hong Kong": "HK", "Macao": "MO", "Polynésie française": "PF",
    "Nouvelle-Calédonie": "NC", "Porto Rico": "PR", "Groenland": "GL", "Écosse": "GB-SCT",
    "Angleterre": "GB-ENG", "Pays de Galles": "GB-WLS", "Irlande du Nord": "GB-NIR", "Wallis-et-Futuna": "WF",
    "Îles Turques-et-Caïques": "TC", "Îles Falkland": "FK", "Îles Malouines": "FK", "Sahara occidental": "EH",
    "Catalogne": "ES-CT", "Pays basque": "ES-PV", "Galice": "ES-GA", "Île de Man": "IM",
    "Samoa américaines": "AS", "Guam": "GU", "Îles Mariannes du Nord": "MP", "Tokelau": "TK", "Aruba": "AW",
    "Curaçao": "CW", "Sint Maarten": "SX", "Saint-Martin": "MF", "Bermudes": "BM", "Gibraltar": "GI",
    "Anguilla": "AI", "Montserrat": "MS", "Sainte-Hélène": "SH", "Jersey": "JE", "Guernesey": "GG",
    "Åland": "AX", "Îles Åland": "AX", "Pitcairn": "PN", "Îles Pitcairn": "PN", "Norfolk": "NF",
    "Île Norfolk": "NF", "Île Christmas": "CX", "Îles Cocos": "CC", "Somaliland": "XS", "Salvador": "SV", "Marshall": "MH", "îles Caïmans": "KY", "îles Malouines": "FK", "îles Turques et Caïques": "TC", "Sainte-Hélène, Ascension et Tristan da Cunha": "SH", "Saint-Vincent-et-les Grenadines": "VC",
    "Chypre du Nord": "XC", "Abkhazie": "XA", "Ossétie du Sud": "XO", "Transnistrie": "XT",
}

def strip_refs(s):
    s = re.sub(r"<ref[^>]*/>", "", s)
    s = re.sub(r"<ref[^>]*>.*?</ref>", "", s, flags=re.S)
    return s

def clean(s):
    s = strip_refs(s)
    s = re.sub(r"\{\{Tri1\|.*?\}\}\}?", "", s)
    s = re.sub(r"\{\{lang\|[^|]*\|([^}]*)\}\}", r"\1", s)
    s = re.sub(r"\{\{(?:grec moderne|langue)\|([^}]*)\}\}", r"\1", s)
    s = re.sub(r"\{\{Lien\|[^}]*?fr=([^}|]*)[^}]*\}\}", r"\1", s)
    s = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", s)
    s = re.sub(r"\{\{[^}]*\}\}", "", s)
    s = s.replace("''", "").replace("<br />", " ; ").replace("<br/>", " ; ")
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", s).strip(" ;")

def first_link(s):
    s = strip_refs(s)
    s = re.sub(r"\{\{Tri1\|.*?\}\}\}?", "", s)
    m = re.search(r"\[\[([^\]|]+)", s)
    return m.group(1).strip() if m else None

tables = wiki.split("{|")[1:]
rows = []
for ti, table in enumerate(tables):
    kind = "etat" if ti == 0 else "territoire"
    table = table.split("|}")[0]
    last_country = None
    pending = 0
    for raw in re.split(r"\n\|-+", table)[1:]:
        raw = raw.strip()
        if not raw.startswith("|"):
            continue
        line = raw.lstrip("|").replace("\n|", " || ")
        cells = [c.strip() for c in line.split("||")]
        cm = re.match(r'(?:rowspan="?(\d)"?\s*\|\s*)?\{\{([^}|]+)\}\}', cells[0])
        if pending > 0:
            pending -= 1
            country = last_country
        elif cm:
            pending = int(cm.group(1)) - 1 if cm.group(1) else 0
            country = cm.group(2).strip()
            cells = cells[1:]
            last_country = country
        else:
            country = clean(cells[0])
            cells = cells[1:]
            last_country = country
        cells += [""] * (4 - len(cells))
        title_raw, title_fr, year, audio = cells[:4]
        link = first_link(title_raw)
        url = re.search(r"\[(https?://\S+?)[\s\]]", audio + " ")
        rows.append({
            "kind": kind, "countryFr": country, "title": clean(title_raw), "article": link,
            "titleFr": clean(title_fr), "year": clean(year), "navy": url.group(1) if url else None,
        })

miss = set()
for r in rows:
    c = MANUAL.get(r["countryFr"]) or name2code.get(norm(r["countryFr"]))
    r["code"] = c
    if not c:
        miss.add(r["countryFr"])
print("rows", len(rows), "etats", sum(r["kind"] == "etat" for r in rows), file=sys.stderr)
print("missing", sorted(miss), file=sys.stderr)
json.dump(rows, open(f"{S}/raw/rows.json", "w"), ensure_ascii=False, indent=1)
