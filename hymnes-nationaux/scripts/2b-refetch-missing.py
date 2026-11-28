import json, sys, time, re, urllib.request, urllib.parse, urllib.error
S = sys.argv[1]
out = json.load(open(f"{S}/raw/articles.json"))
def raw(t):
    url = "https://fr.wikipedia.org/w/index.php?" + urllib.parse.urlencode({"title": t, "action": "raw"})
    req = urllib.request.Request(url, headers={"User-Agent": "AnthemAppBuilder/1.0 (educational build script)"})
    for attempt in range(8):
        try:
            return urllib.request.urlopen(req).read().decode()
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            if e.code != 429: raise
            time.sleep(int(e.headers.get("retry-after") or 6) + 2)
for t, v in out.items():
    if v["text"]: continue
    x = t
    for _ in range(3):
        tx = raw(x); time.sleep(1.5)
        m = tx and re.match(r"#(?:REDIRECTION|REDIRECT)\s*\[\[([^\]|#]+)", tx, re.I)
        if m: x = m.group(1).strip(); continue
        break
    out[t] = {"resolved": x, "text": tx}
    json.dump(out, open(f"{S}/raw/articles.json", "w"), ensure_ascii=False)
print("still missing", [k for k, v in out.items() if not v["text"]])
