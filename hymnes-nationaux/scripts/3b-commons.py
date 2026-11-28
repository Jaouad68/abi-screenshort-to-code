import json, sys, time, urllib.request, urllib.parse, urllib.error
S = sys.argv[1]
ex = json.load(open(f"{S}/raw/extracted.json"))
try: res = json.load(open(f"{S}/raw/commons.json"))
except FileNotFoundError: res = {}
files = sorted({x["audioFile"].replace("_", " ") for x in ex if x["audioFile"]} - set(res))
def get(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "AnthemAppBuilder/1.0 (educational build script)"})
    for a in range(10):
        try: return json.load(urllib.request.urlopen(req))
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(int(e.headers.get("retry-after") or 6) + 2)
for i in range(0, len(files), 25):
    b = files[i:i+25]
    d = get({"action": "query", "prop": "imageinfo", "iiprop": "url|mime|size|extmetadata", "iiextmetadatafilter": "LicenseShortName|Artist",
             "format": "json", "formatversion": 2, "titles": "|".join("File:" + f for f in b)})["query"]
    norm = {n["to"]: n["from"] for n in d.get("normalized", [])}
    for p in d["pages"]:
        name = norm.get(p["title"], p["title"])[5:]
        if p.get("missing") or "imageinfo" not in p:
            res[name] = None; continue
        ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
        res[name] = {"url": ii["url"], "page": ii["descriptionurl"], "mime": ii["mime"], "size": ii["size"],
                     "license": md.get("LicenseShortName", {}).get("value"), "artist": md.get("Artist", {}).get("value")}
    json.dump(res, open(f"{S}/raw/commons.json", "w"), ensure_ascii=False, indent=1)
    time.sleep(3)
print(len(res), "missing:", [k for k, v in res.items() if not v])
