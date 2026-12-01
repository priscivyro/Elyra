"""Essai d'écoute : voix françaises natives avec Kyutai Pocket TTS (laboratoire français, code MIT, tourne sur CPU).
Même phrase avec : la voix française officielle « estelle », la voix SIWIS (enregistrée pour la synthèse vocale),
et des voix françaises féminines du dépôt kyutai/tts-voices. Rien n'est modifié dans l'appli.
Usage : python tools/voix/essai_pocket.py <ref_siwis.wav> <dossier>"""
import json, os, shutil, subprocess, sys, urllib.request
import numpy as np
ref, out = sys.argv[1:3]
os.makedirs(out, exist_ok=True); os.makedirs('kv', exist_ok=True)
TEXTE = ("Installe-toi confortablement. Tu n'as rien à réussir, rien à prouver. "
         "Laisse ta respiration trouver son rythme, tranquillement. Je suis là, avec toi.")
FILTRE = 'highpass=f=70,lowpass=f=11000,equalizer=f=200:t=q:w=1:g=1.5,aecho=0.8:0.5:40:0.08,loudnorm=I=-19:TP=-2:LRA=7'
LANG = None


def gen(voice, nom):
    global LANG
    for lg in ([LANG] if LANG else ['french_24l', 'french', 'fr']):
        if os.path.exists('tts_output.wav'): os.remove('tts_output.wav')
        r = subprocess.run(['pocket-tts', 'generate', '--language', lg, '--voice', voice, '--text', TEXTE], capture_output=True, text=True)
        if r.returncode == 0 and os.path.exists('tts_output.wav'):
            LANG = lg
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'tts_output.wav', '-af', FILTRE, '-ac', '1', '-ar', '24000', '-b:a', '80k', os.path.join(out, nom + '.mp3')], check=True)
            print('ok', nom, lg, flush=True); return True
        print('échec', nom, lg, (r.stderr or r.stdout)[-400:], flush=True)
    return False


subprocess.run(['pocket-tts', 'generate', '--help'])
voix = []
if gen('estelle', '1-estelle'): voix.append({'n': 1, 'nom': 'Estelle (voix officielle Kyutai)'})
if gen(ref, '2-siwis'): voix.append({'n': 2, 'nom': 'SIWIS (comédienne, base libre)'})
# Voix françaises du dépôt kyutai/tts-voices
try:
    arbre = json.loads(urllib.request.urlopen('https://huggingface.co/api/models/kyutai/tts-voices/tree/main?recursive=1', timeout=60).read())
    fr = [f['path'] for f in arbre if f.get('type') == 'file' and f['path'].endswith('.wav') and ('/fr' in f['path'].lower() or 'french' in f['path'].lower() or 'fr_' in f['path'].lower())]
    print(len(fr), 'voix françaises dans kyutai/tts-voices :', fr[:40], flush=True)
    import librosa
    n = 3
    for p in fr:
        if n > 8: break
        loc = 'kv/' + p.replace('/', '_')
        urllib.request.urlretrieve('https://huggingface.co/kyutai/tts-voices/resolve/main/' + p, loc)
        a, sr = librosa.load(loc, sr=16000)
        f0, _, _ = librosa.pyin(a[:sr * 15], fmin=70, fmax=400, sr=sr)
        f0 = f0[~np.isnan(f0)]; h = float(np.median(f0)) if f0.size > 30 else 0
        print(p, round(h), 'Hz', flush=True)
        if h < 165: continue
        if gen(loc, f'{n}-{os.path.basename(p)[:-4]}'): voix.append({'n': n, 'nom': p, 'hz': round(h)}); n += 1
except Exception as e:
    print('dépôt de voix indisponible :', e, flush=True)
json.dump(voix, open(os.path.join(out, 'voix.json'), 'w'), ensure_ascii=False, indent=1)
