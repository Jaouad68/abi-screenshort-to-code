import urllib.error, json, sys, time, urllib.request, urllib.parse
S = sys.argv[1]
rows = json.load(open(f"{S}/raw/rows.json"))
titles = sorted({r["article"] for r in rows if r["article"] and r["code"]})
out = {}
for i in range(0, len(titles), 40):
    batch = titles[i:i+40]
    q = urllib.parse.urlencode({"action": "query", "prop": "revisions", "rvprop": "content", "rvslots": "main",
        "redirects": 1, "format": "json", "formatversion": 2, "titles": "|".join(batch)})
    req = urllib.request.Request("https://fr.wikipedia.org/w/api.php?" + q, headers={"User-Agent": "AnthemAppBuilder/1.0 (educational build script)"})
    for attempt in range(6):
        try:
            d = json.load(urllib.request.urlopen(req))["query"]; break
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(10 * (attempt + 1))
    alias = {}
    for n in d.get("normalized", []): alias[n["from"]] = n["to"]
    for n in d.get("redirects", []): alias[n["from"]] = n["to"]
    pages = {p["title"]: p for p in d["pages"]}
    for t in batch:
        x = t
        for _ in range(3): x = alias.get(x, x)
        p = pages.get(x)
        out[t] = {"resolved": x, "text": p["revisions"][0]["slots"]["main"]["content"] if p and "revisions" in p else None}
    time.sleep(4)
json.dump(out, open(f"{S}/raw/articles.json", "w"), ensure_ascii=False)
print(len(out), sum(1 for v in out.values() if not v["text"]), [k for k, v in out.items() if not v["text"]])
