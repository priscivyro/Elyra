"""Photos des recettes ELYRA, sous licence libre (Openverse, Wikimedia Commons en secours).
Étape « cands » : 4 candidates par recette + une planche contact à vérifier.
Étape « final »  : télécharge la photo choisie (choix.json) en 720 px webp + crédits."""
import json, sys, io, os, urllib.request, urllib.parse
from PIL import Image, ImageDraw
ICI = os.path.dirname(os.path.abspath(__file__))
UA = {'User-Agent': 'ELYRA-app-perso/1.0 (github.com/priscivyro/Elyra)'}
Q = json.load(open(os.path.join(ICI, 'requetes.json')))
LIC = {'cc0', 'by', 'by-sa', 'pdm'}

def get(url, binaire=False):
    r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()
    return r if binaire else json.loads(r)

def openverse(q):
    u = 'https://api.openverse.org/v1/images/?' + urllib.parse.urlencode({'q': q, 'license': ','.join(LIC), 'category': 'photograph', 'page_size': 12, 'mature': 'false'})
    out = []
    for x in get(u).get('results', []):
        if (x.get('width') or 0) < 600: continue
        out.append({'url': x['url'], 'auteur': x.get('creator') or '', 'licence': (x.get('license') or '').upper() + ' ' + (x.get('license_version') or ''), 'source': x.get('foreign_landing_url') or ''})
    return out

def commons(q):
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrnamespace': 6, 'gsrsearch': q + ' filetype:bitmap', 'gsrlimit': 10, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 900})
    out = []
    for p in (get(u).get('query') or {}).get('pages', {}).values():
        ii = (p.get('imageinfo') or [{}])[0]; m = ii.get('extmetadata') or {}
        lic = (m.get('LicenseShortName') or {}).get('value', '')
        if not lic or 'NC' in lic or 'ND' in lic: continue
        import re
        aut = re.sub('<[^>]+>', '', (m.get('Artist') or {}).get('value', ''))[:80]
        out.append({'url': ii.get('thumburl') or ii.get('url'), 'auteur': aut, 'licence': lic, 'source': ii.get('descriptionurl', '')})
    return out

def image(url):
    im = Image.open(io.BytesIO(get(url, True))).convert('RGB')
    return im

def cadre(im, w, h):
    r = max(w / im.width, h / im.height); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))

def cands():
    C, planches = {}, []
    for rid, q in Q.items():
        L, vus = [], set()
        for qq in q.split('|'):
            for src in (openverse, commons):
                try: L += [c for c in src(qq) if c['url'] not in vus and not vus.add(c['url'])][:3]
                except Exception as e: print(rid, src.__name__, e)
        L = L[:8]
        ok = []
        for c in L:
            if len(ok) >= 8: break
            try: c['_im'] = cadre(image(c['url']), 240, 160); ok.append(c)
            except Exception as e: print(rid, 'image', e)
        C[rid] = [{k: v for k, v in c.items() if k != '_im'} for c in ok]
        row = Image.new('RGB', (8 * 244 + 150, 164), 'white'); d = ImageDraw.Draw(row); d.text((4, 70), rid, fill='black')
        for i, c in enumerate(ok): row.paste(c['_im'], (150 + i * 244, 2)); d.text((154 + i * 244, 4), str(i), fill='yellow')
        planches.append(row); print(rid, len(ok))
    f = os.path.join(ICI, 'candidates.json'); C = {**(json.load(open(f)) if os.path.exists(f) else {}), **C}
    json.dump(C, open(f, 'w'), ensure_ascii=False, indent=1)
    for k in range(0, len(planches), 7):
        P = planches[k:k + 7]; s = Image.new('RGB', (P[0].width, 164 * len(P)), 'white'); [os.remove(os.path.join(ICI, x)) for x in os.listdir(ICI) if x.startswith('planche') and k == 0]
        for i, p in enumerate(P): s.paste(p, (0, i * 164))
        s.save(os.path.join(ICI, f'planche{k // 7}.jpg'), quality=80)

def final():
    C = json.load(open(os.path.join(ICI, 'candidates.json'))); CH = json.load(open(os.path.join(ICI, 'choix.json')))
    dest = os.path.join(ICI, '..', '..', '..', 'www', 'photos', 'recettes'); os.makedirs(dest, exist_ok=True); cred = {}
    for rid, i in CH.items():
        if i is None or i >= len(C.get(rid, [])): continue
        c = C[rid][i]
        try: cadre(image(c['url']), 720, 480).save(os.path.join(dest, rid + '.webp'), quality=72)
        except Exception as e: print(rid, e); continue
        cred[rid] = {'a': c['auteur'], 'l': c['licence'].strip(), 's': c['source']}
    open(os.path.join(dest, 'index.js'), 'w').write('window.ELYRA_RECPHOTOS=' + json.dumps(cred, ensure_ascii=False) + ';\n')
    print(len(cred), 'photos')

(final if sys.argv[1:] == ['final'] else cands)()
