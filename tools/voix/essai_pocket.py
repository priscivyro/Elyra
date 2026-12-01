"""Essai d'écoute : la méditation « Une minute pour souffler » avec la voix française « estelle » (Kyutai Pocket TTS),
réglée expressive (température 1.1), ralentie, avec les silences prévus par la séance. Rien n'est modifié dans l'appli.
Usage : python tools/voix/essai_pocket.py <seance.json> <dossier>"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rythme import phrases, pause_apres, assemble, FILTRE
etapes, out = json.load(open(sys.argv[1], encoding='utf-8')), sys.argv[2]
os.makedirs(out, exist_ok=True)
TEMPO = 0.88


def dire(texte):
    M, sr = [], 24000
    ps = phrases(texte)
    for i, p in enumerate(ps):
        if os.path.exists('tts_output.wav'): os.remove('tts_output.wav')
        subprocess.run(['pocket-tts', 'generate', '--language', 'french_24l', '--voice', 'estelle', '--temperature', '1.1', '--text', p], check=True, capture_output=True)
        a, sr = sf.read('tts_output.wav', dtype='float32')
        M.append((a if a.ndim == 1 else a.mean(1), pause_apres(p, i == len(ps) - 1)))
    return assemble(M, sr), sr


parts, sr = [], 24000
for texte, duree in etapes:
    texte = texte.replace('{e}', 'e')
    a, sr = dire(texte)
    reste = max(0.8, duree - a.size / sr / TEMPO)  # silence de l'étape (durée prévue moins la voix)
    parts += [a, np.zeros(int(reste * TEMPO * sr), np.float32)]
    print('ok', texte[:40], flush=True)
sf.write('med.wav', np.concatenate(parts), sr)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'med.wav', '-af', f'atempo={TEMPO},' + FILTRE, '-ac', '1', '-ar', '24000', '-b:a', '96k', os.path.join(out, 'meditation-minute-estelle.mp3')], check=True)
