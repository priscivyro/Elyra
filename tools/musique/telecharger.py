"""Télécharge les musiques apaisantes : méditation et ambient. Sources gratuites : Mixkit (licence Mixkit)
et Kevin MacLeod / incompetech.com (licence CC BY 4.0, crédit dans Mon espace).
Volume homogène, fondus doux, MP3 léger. Résultat : www/musique/<clé>.mp3 + www/musique/index.js."""
import json, os, re, subprocess, sys, urllib.request, urllib.parse
CH = json.load(open('tools/musique/choix.json', encoding='utf-8'))
OUT = 'www/musique'; os.makedirs(OUT, exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (ELYRA, appli personnelle)'}
PAGES = ['https://mixkit.co/free-stock-music/mood/meditative/', 'https://mixkit.co/free-stock-music/mood/meditative/?page=2',
         'https://mixkit.co/free-stock-music/ambient/', 'https://mixkit.co/free-stock-music/ambient/?page=2', 'https://mixkit.co/free-stock-music/ambient/?page=3',
         'https://mixkit.co/free-stock-music/tag/meditation/', 'https://mixkit.co/free-stock-music/mood/calm/', 'https://mixkit.co/free-stock-music/mood/peaceful/']
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=90) as r: return r.read()
ids = {}
HT = []
for p in PAGES:
    try:
        h = get(p).decode('utf-8', 'replace'); HT.append(h)
        n0 = len(ids)
        for slug, i in re.findall(r'free-stock-music/([a-z0-9-]+)-(\d+)', h): ids.setdefault(slug, i)
        for slug, i in re.findall(r'mixkit-([a-z0-9-]+)-(\d+)\.mp3', h): ids.setdefault(slug, i)
        print('page', p, len(h), 'octets,', len(ids) - n0, 'nouveaux', re.findall(r'https?://[^"\s]*mixkit[^"\s]*\.mp3', h)[:2])
    except Exception as e: print('… page', p, e)
print(len(ids), 'morceaux repérés sur Mixkit')
def proche(titre):
    # Le fichier audio le plus proche du titre dans la page (les pages listent titre et lecteur côte à côte).
    best = None
    for h in HT:
        for m in re.finditer('>\\s*' + re.escape(titre) + '\\s*<', h):
            for u in re.finditer(r'https://assets\.mixkit\.co/music/(\d+)/\1\.mp3', h):
                d = abs(u.start() - m.start())
                if d < 4000 and (best is None or d < best[0]): best = (d, u.group(1))
    return best and best[1]
slugify = lambda t: re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', t.lower().replace('&', 'and'))).strip('-')
def duree(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)
pistes, credits = [], []
AMB = {'restnow': 'aerien', 'cristales': 'lumineux', 'deepmed': 'meditation', 'smoothmed': 'meditation', 'spiritwoods': 'nature', 'valley': 'lumineux'}
for k, titre, auteur, genre in CH:
    dst = f'{OUT}/{k}.mp3'; s = slugify(titre); i = ids.get(s) or proche(titre)
    if not (os.path.exists(dst) and os.path.getsize(dst) > 100000):
        if not i: print('✗ introuvable :', titre, s); continue
        raw = f'/tmp/{k}.mp3'; ok = False
        for u in [f'https://assets.mixkit.co/music/{i}/{i}.mp3', f'https://assets.mixkit.co/music/preview/mixkit-{s}-{i}.mp3']:
            try:
                open(raw, 'wb').write(get(u))
                if os.path.getsize(raw) > 100000: ok = True; print('✓', titre, u); break
            except Exception as e: print('…', titre, u, e)
        if not ok: continue
        d = duree(raw)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-t', '420', '-af', f'loudnorm=I=-22:TP=-2:LRA=9,afade=t=in:d=2,afade=t=out:st={max(0, min(d, 420) - 3):.2f}:d=3',
                        '-ar', '44100', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '64k', dst], check=True)
    pistes.append([k, titre, auteur, genre, round(duree(dst)), AMB.get(k, 'aerien')])
    credits.append([f'« {titre} », {auteur} (Mixkit)', f'https://mixkit.co/free-stock-music/{s}-{i or ""}/'])
# Kevin MacLeod : [clé, titre exact sur incompetech, ambiance]. Ambiances : aerien, meditation, sommeil, doux, lumineux, nature.
KM = [['km_med1', 'Meditation Impromptu 01', 'meditation'], ['km_med2', 'Meditation Impromptu 02', 'meditation'], ['km_med3', 'Meditation Impromptu 03', 'meditation'], ['km_ether', 'Ethereal Relaxation', 'aerien'],
      ['km_dreamy', 'Dreamy Flashback', 'doux'], ['km_clean', 'Clean Soul', 'aerien'], ['km_heal', 'Healing', 'meditation'], ['km_hope', 'Eternal Hope', 'lumineux'],
      # Dans l'esprit d'« Ethereal Relaxation » : nappes lentes, aériennes (on garde au plus 10 nouveaux morceaux trouvés)
      ['km_spacial', 'Spacial Winds', 'aerien'], ['km_frozen', 'Frozen Star', 'aerien'], ['km_floating', 'Floating Cities', 'aerien'], ['km_dreamer', 'Dreamer', 'aerien'],
      ['km_culture', 'Dream Culture', 'aerien'], ['km_lightless', 'Lightless Dawn', 'aerien'], ['km_long1', 'Long Note One', 'sommeil'], ['km_long3', 'Long Note Three', 'sommeil'],
      ['km_piano', 'Relaxing Piano Music', 'doux'], ['km_vale', 'Ascending the Vale', 'lumineux'], ['km_peace', 'Peaceful Desolation', 'doux'], ['km_long2', 'Long Note Two', 'sommeil']]
NOUVEAUX = 0
for k, titre, amb in KM:
    nouveau = k not in ('km_med1', 'km_med2', 'km_med3', 'km_ether', 'km_dreamy', 'km_clean', 'km_heal', 'km_hope')
    if nouveau and NOUVEAUX >= 10: break
    dst = f'{OUT}/{k}.mp3'
    if not (os.path.exists(dst) and os.path.getsize(dst) > 100000):
        raw = f'/tmp/{k}.mp3'
        try:
            open(raw, 'wb').write(get('https://incompetech.com/music/royalty-free/mp3-royaltyfree/' + urllib.parse.quote(titre) + '.mp3'))
            if os.path.getsize(raw) < 100000: raise ValueError('trop petit')
            print('✓', titre, '(incompetech)')
        except Exception as e: print('…', titre, e); continue
        d = duree(raw)
        cap = 360 if nouveau else 420
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-t', str(cap), '-af', f'loudnorm=I=-22:TP=-2:LRA=9,afade=t=in:d=2,afade=t=out:st={max(0, min(d, cap) - 3):.2f}:d=3',
                        '-ar', '44100', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '64k', dst], check=True)
    if nouveau: NOUVEAUX += 1
    pistes.append([k, titre, 'Kevin MacLeod', 'méditation' if 'Meditation' in titre or 'Healing' in titre else 'ambient', round(duree(dst)), amb])
    credits.append([f'« {titre} », Kevin MacLeod (incompetech.com), licence CC BY 4.0', 'https://incompetech.com'])
open(f'{OUT}/index.js', 'w', encoding='utf-8').write('window.ELYRA_MUSIQUE=' + json.dumps({'pistes': pistes, 'credits': credits}, ensure_ascii=False) + ';\n')
print(len(pistes), 'musiques prêtes')
if not pistes: sys.exit(1)
