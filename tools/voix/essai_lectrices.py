"""Essai d'écoute : trouver une voix française féminine, douce et sans accent, pour la voix C.
1. Cherche des livres audio français de LibriVox (enregistrements du domaine public, lus par des bénévoles).
2. Garde les voix féminines (hauteur de voix médiane), prend un extrait propre de ~12 s de chacune.
3. Fait dire la même phrase apaisante à Chatterbox avec chaque voix, + la voix actuelle (SIWIS) pour comparer.
Rien n'est modifié dans l'appli. Usage : python tools/voix/essai_lectrices.py <ref_actuelle.wav> <dossier>"""
import json, os, subprocess, sys, time, urllib.parse, urllib.request
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rythme import phrases, pause_apres, assemble, FILTRE

ref_actuelle, out = sys.argv[1:3]
os.makedirs(out, exist_ok=True); os.makedirs('refs', exist_ok=True)
UA = {'User-Agent': 'ELYRA-essai-voix/1.0 (usage personnel)'}
TEXTE = ("Installe-toi confortablement. Tu n'as rien à réussir, rien à prouver. "
         "Laisse ta respiration trouver son rythme, tranquillement. Je suis là, avec toi.")


def get(url, binaire=False):
    r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
    return r if binaire else json.loads(r)


def charger(path, sr=24000, debut=40, duree=90):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(debut), '-t', str(duree), '-i', path, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def hauteur(a, sr=24000):
    import librosa
    f0, v, _ = librosa.pyin(a[:sr * 40], fmin=70, fmax=400, sr=sr, frame_length=2048)
    f0 = f0[~np.isnan(f0)]
    return float(np.median(f0)) if f0.size > 50 else 0.0


def extrait(a, sr=24000, long=12):
    """Le passage de ~12 s le plus régulier (voix continue, sans grands silences ni pics)."""
    w = sr // 10
    e = np.array([np.sqrt(np.mean(a[i:i + w] ** 2)) for i in range(0, a.size - w, w)])
    n = long * 10; best, bi = -1, 0
    for i in range(0, e.size - n, 5):
        s = e[i:i + n]; actif = np.mean(s > 0.02); var = np.std(s) / (np.mean(s) + 1e-6)
        sc = actif - 0.3 * var
        if sc > best: best, bi = sc, i
    seg = a[bi * w: bi * w + long * sr]
    return seg / (np.max(np.abs(seg)) + 1e-6) * 0.8


def candidates(nb=7):
    q = 'collection:librivoxaudio AND language:(French OR fre)'
    u = 'https://archive.org/advancedsearch.php?' + urllib.parse.urlencode({'q': q, 'fl[]': ['identifier', 'title'], 'rows': 120, 'output': 'json', 'sort[]': 'downloads desc'}, doseq=True)
    items = get(u)['response']['docs']
    print(len(items), 'livres audio français trouvés', flush=True)
    voix = []
    for it in items:
        if len(voix) >= nb: break
        ident = it['identifier']
        try:
            meta = get('https://archive.org/metadata/' + ident)
            mp3 = sorted(f['name'] for f in meta.get('files', []) if f['name'].endswith('_64kb.mp3'))
            if not mp3: continue
            desc = str(meta.get('metadata', {}).get('description', ''))
            if 'groupe' in desc.lower() or 'group' in desc.lower(): continue  # lectures à plusieurs voix
            p = f'refs/{ident}.mp3'
            with open(p, 'wb') as f: f.write(get(f'https://archive.org/download/{ident}/{urllib.parse.quote(mp3[0])}', True))
            a = charger(p); h = hauteur(a)
            print(f'{ident[:40]:40s} hauteur {h:5.0f} Hz', flush=True)
            if h < 165: continue  # voix grave : probablement masculine
            seg = extrait(a)
            import soundfile as sf
            sf.write(f'refs/{len(voix) + 1}.wav', seg, 24000)
            voix.append({'n': len(voix) + 1, 'id': ident, 'titre': it.get('title', ''), 'hz': round(h)})
        except Exception as e:
            print('ignoré', ident, e, flush=True)
    return voix


voix = candidates()
json.dump(voix, open(os.path.join(out, 'voix.json'), 'w'), ensure_ascii=False, indent=1)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
try: cb = ChatterboxMultilingualTTS.from_pretrained(device='cpu', t3_model='v3')
except Exception: cb = ChatterboxMultilingualTTS.from_pretrained(device='cpu')


def dire(ref, nom):
    ps = phrases(TEXTE); M = []
    for i, p in enumerate(ps):
        w = cb.generate(p, language_id='fr', audio_prompt_path=ref, exaggeration=0.35, cfg_weight=0.3, temperature=0.65)
        M.append((w.squeeze().detach().cpu().numpy().astype(np.float32), pause_apres(p, i == len(ps) - 1)))
    a = assemble(M, cb.sr); wav = os.path.join(out, nom + '.wav')
    import soundfile as sf
    sf.write(wav, a, cb.sr)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', FILTRE, '-ac', '1', '-ar', '24000', '-b:a', '80k', os.path.join(out, nom + '.mp3')], check=True)
    os.remove(wav); print('ok', nom, flush=True)


dire(ref_actuelle, '0-voix-actuelle')
for v in voix:
    dire(f"refs/{v['n']}.wav", f"{v['n']}-voix")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f"refs/{v['n']}.wav", '-b:a', '64k', os.path.join(out, f"{v['n']}-voix-originale.mp3")], check=True)
