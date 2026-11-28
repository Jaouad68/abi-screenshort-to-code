import json, re, sys

S = sys.argv[1]
rows = json.load(open(f"{S}/raw/rows.json"))
arts = json.load(open(f"{S}/raw/articles.json"))

def infobox(tx):
    i = tx.find("{{Infobox Hymne")
    if i < 0:
        return {}
    depth, j = 0, i
    while j < len(tx):
        if tx.startswith("{{", j): depth += 1; j += 2; continue
        if tx.startswith("}}", j):
            depth -= 1; j += 2
            if depth == 0: break
            continue
        j += 1
    body = tx[i + 2:j - 2]
    # split on top-level pipes
    parts, depth, cur, k = [], 0, "", 0
    while k < len(body):
        two = body[k:k + 2]
        if two in ("{{", "[["): depth += 1; cur += two; k += 2; continue
        if two in ("}}", "]]"): depth -= 1; cur += two; k += 2; continue
        if body[k] == "|" and depth == 0: parts.append(cur); cur = ""; k += 1; continue
        cur += body[k]; k += 1
    parts.append(cur)
    out = {}
    for p in parts[1:]:
        if "=" in p:
            a, b = p.split("=", 1)
            out[a.strip()] = b.strip()
    return out

def clean(s):
    if not s: return ""
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    s = re.sub(r"<ref[^>]*/>", "", s)
    s = re.sub(r"<ref[^>]*>.*?</ref>", "", s, flags=re.S)
    for _ in range(4):
        s = re.sub(r"\{\{\s*(?:date|date-|Date)\s*\|([^{}]*)\}\}", lambda m: " ".join(x for x in m.group(1).split("|") if "=" not in x), s)
        s = re.sub(r"\{\{\s*(?:lang|langue)\s*\|[^|{}]*\|(?:texte=)?([^{}|]*)[^{}]*\}\}", r"\1", s)
        s = re.sub(r"\{\{\s*lang-\w+\s*\|([^{}|]*)[^{}]*\}\}", r"\1", s)
        s = re.sub(r"\{\{\s*Lien\s*\|[^{}]*?fr=([^{}|]*)[^{}]*\}\}", r"\1", s)
        s = re.sub(r"\{\{\s*Lien\s*\|(?:trad=[^|]*\|)?(?:langue=[^|]*\|)?(?:trad=[^|]*\|)?([^{}|=]*)[^{}]*\}\}", r"\1", s)
        s = re.sub(r"\{\{\s*(?:nobr|nowrap|japonais|grec moderne|arabe|siècle|s-)\s*\|([^{}|]*)[^{}]*\}\}", r"\1", s)
        s = re.sub(r"\{\{[^{}]*\}\}", "", s)
    s = re.sub(r"\[\[(?:Fichier|File|Image):[^\]]*\]\]", "", s)
    s = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", s)
    s = re.sub(r"\[https?://\S+\s*([^\]]*)\]", r"\1", s)
    s = re.sub(r"<br\s*/?>", ", ", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = s.replace("'''", "").replace("''", "").replace("&nbsp;", " ")
    s = re.sub(r"\s+", " ", s).strip(" ,;")
    s = re.sub(r"\s*,\s*,", ",", s)
    s = re.sub(r"\(\s*\)", "", s).strip(" ,;")
    return s

def year_num(*vals):
    for v in vals:
        m = re.search(r"(1[5-9]\d\d|20[0-2]\d)", v or "")
        if m: return int(m.group(1))
    return None

out = []
for r in rows:
    if not r["code"]:
        continue
    a = arts.get(r["article"]) if r["article"] else None
    ib = infobox(a["text"]) if a and a["text"] else {}
    audio = (ib.get("fichier audio") or "").strip()
    audio = re.sub(r"^(Fichier|File|Media|Média):", "", audio, flags=re.I).strip()
    audio = audio.split("|")[0].strip() if audio and not audio.startswith("{{") else ""
    langs = [x.strip() for x in re.split(r"[,;/ ]+", clean(ib.get("code de langue", ""))) if re.fullmatch(r"[a-z]{2,3}(-[A-Za-z]+)?", x.strip())]
    out.append({
        **r,
        "wiki": a["resolved"] if a else None,
        "paroles": clean(ib.get("auteur")),
        "musique": clean(ib.get("compositeur")),
        "adoptionIb": clean(ib.get("date d'adoption")),
        "anneeNum": year_num(r["year"], clean(ib.get("date d'adoption"))),
        "langCodes": langs,
        "audioFile": audio,
        "titreFrIb": clean(ib.get("titre en français")),
    })
json.dump(out, open(f"{S}/raw/extracted.json", "w"), ensure_ascii=False, indent=1)
for x in out:
    print(x["code"], "|", x["title"][:30], "|", x["paroles"][:40], "|", x["musique"][:40], "|", x["anneeNum"], "|", x["langCodes"], "|", x["audioFile"][:40])
