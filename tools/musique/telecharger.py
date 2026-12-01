"""Télécharge les musiques apaisantes (Mixkit, licence gratuite Mixkit) : méditation et ambient.
Volume homogène, fondus doux, MP3 léger. Résultat : www/musique/<clé>.mp3 + www/musique/index.js."""
import json, os, re, subprocess, sys, urllib.request
CH = json.load(open('tools/musique/choix.json', encoding='utf-8'))
OUT = 'www/musique'; os.makedirs(OUT, exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (ELYRA, appli personnelle)'}
PAGES = ['https://mixkit.co/free-stock-music/mood/meditative/', 'https://mixkit.co/free-stock-music/mood/meditative/?page=2',
         'https://mixkit.co/free-stock-music/ambient/', 'https://mixkit.co/free-stock-music/ambient/?page=2', 'https://mixkit.co/free-stock-music/ambient/?page=3',
         'https://mixkit.co/free-stock-music/tag/meditation/', 'https://mixkit.co/free-stock-music/mood/calm/', 'https://mixkit.co/free-stock-music/mood/peaceful/']
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=90) as r: return r.read()
ids = {}
for p in PAGES:
    try:
        h = get(p).decode('utf-8', 'replace')
        for slug, i in re.findall(r'/free-stock-music/([a-z0-9-]+)-(\d+)/', h): ids.setdefault(slug, i)
    except Exception as e: print('… page', p, e)
print(len(ids), 'morceaux repérés sur Mixkit')
slugify = lambda t: re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', t.lower().replace('&', 'and'))).strip('-')
def duree(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)
pistes, credits = [], []
for k, titre, auteur, genre in CH:
    dst = f'{OUT}/{k}.mp3'; s = slugify(titre); i = ids.get(s)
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
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'loudnorm=I=-22:TP=-2:LRA=9,afade=t=in:d=2,afade=t=out:st={max(0, d - 3):.2f}:d=3',
                        '-ar', '44100', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '80k', dst], check=True)
    pistes.append([k, titre, auteur, genre, round(duree(dst))])
    credits.append([f'« {titre} », {auteur} (Mixkit)', f'https://mixkit.co/free-stock-music/{s}-{i or ""}/'])
open(f'{OUT}/index.js', 'w', encoding='utf-8').write('window.ELYRA_MUSIQUE=' + json.dumps({'pistes': pistes, 'credits': credits}, ensure_ascii=False) + ';\n')
print(len(pistes), 'musiques prêtes')
if not pistes: sys.exit(1)
