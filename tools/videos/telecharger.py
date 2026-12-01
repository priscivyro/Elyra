"""Télécharge les vidéos de nature de L'Instant Présent (Mixkit, licence gratuite Mixkit) et les prépare :
720p, sans son, ~20 s, boucle sans coupure visible (la fin se fond dans le début), fichier léger.
Résultat : www/videos/<paysage>.mp4 + www/videos/index.js (liste et crédits)."""
import json, os, subprocess, sys, urllib.request
C = json.load(open('tools/videos/choix.json', encoding='utf-8'))
OUT = 'www/videos'; os.makedirs(OUT, exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (ELYRA, appli personnelle)'}

def essais(v):
    i, s = v['id'], v['slug']
    return [f'https://assets.mixkit.co/videos/{i}/{i}-720.mp4', f'https://assets.mixkit.co/videos/{i}/{i}-1080.mp4',
            f'https://assets.mixkit.co/videos/preview/mixkit-{s}-{i}-large.mp4', f'https://assets.mixkit.co/videos/preview/mixkit-{s}-{i}-medium.mp4']

def duree(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)

ok, credits = [], []
for k, v in C.items():
    dst = f'{OUT}/{k}.mp4'
    if os.path.exists(dst) and os.path.getsize(dst) > 100000:
        ok.append(k); credits.append([f"{v['titre']} (Mixkit)", f"https://mixkit.co/free-stock-video/{v['slug']}-{v['id']}/"]); continue
    raw = f'/tmp/{k}.mp4'
    cands = [v] + [{'id': a[0], 'slug': a[1], 'titre': a[2]} for a in v.get('alt', [])]
    trouve = None
    for cv in cands:
        for u in essais(cv):
            try:
                with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120) as r, open(raw, 'wb') as f:
                    f.write(r.read())
                if os.path.getsize(raw) > 200000: print('✓', k, u); trouve = cv; break
            except Exception as e:
                print('…', k, u, e)
        if trouve: break
    if not trouve:
        print('✗ pas de vidéo pour', k); continue
    v = trouve
    d = duree(raw); L = max(6.0, min(22.0, d - 0.3)); X = 2.0
    # Boucle douce : la fin (fondu) rejoint exactement le début.
    fc = (f"[0:v]trim=0:{L},setpts=PTS-STARTPTS,scale=-2:720,fps=24,format=yuv420p,split[a][b];"
          f"[a]trim={X}:{L},setpts=PTS-STARTPTS[m];[b]trim=0:{X},setpts=PTS-STARTPTS[h];"
          f"[m][h]xfade=transition=fade:duration={X}:offset={L - 2 * X},format=yuv420p[v]")
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-filter_complex', fc, '-map', '[v]', '-an',
                        '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-profile:v', 'main', '-movflags', '+faststart', dst])
    if r.returncode or not os.path.exists(dst):
        print('✗ conversion', k); continue
    print(f'  {k} : {duree(dst):.1f} s, {os.path.getsize(dst) // 1024} Ko')
    ok.append(k); credits.append([f"{v['titre']} (Mixkit)", f"https://mixkit.co/free-stock-video/{v['slug']}-{v['id']}/"])
open(f'{OUT}/index.js', 'w', encoding='utf-8').write('window.ELYRA_VIDEOS=' + json.dumps({'keys': ok, 'credits': credits}, ensure_ascii=False) + ';\n')
print(len(ok), 'vidéos prêtes')
if not ok: sys.exit(1)
