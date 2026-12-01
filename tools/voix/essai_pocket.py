"""Essai d'écoute : la voix française « estelle » de Kyutai Pocket TTS (laboratoire français, code MIT, tourne sur CPU),
ralentie et posée : chaque phrase est dite séparément, avec de vraies pauses, puis le débit est réduit sans changer la hauteur.
Rien n'est modifié dans l'appli. Usage : python tools/voix/essai_pocket.py <dossier>"""
import os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rythme import phrases, pause_apres, assemble, FILTRE
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
TEXTE = ("Installe-toi confortablement. Tu n'as rien à réussir, rien à prouver. "
         "Laisse ta respiration trouver son rythme, tranquillement. Je suis là, avec toi.")
def dire(temp):
    M, sr = [], 24000
    ps = phrases(TEXTE)
    for i, p in enumerate(ps):
        if os.path.exists('tts_output.wav'): os.remove('tts_output.wav')
        cmd = ['pocket-tts', 'generate', '--language', 'french_24l', '--voice', 'estelle', '--text', p]
        if temp: cmd += ['--temperature', str(temp)]
        subprocess.run(cmd, check=True, capture_output=True)
        a, sr = sf.read('tts_output.wav', dtype='float32')
        M.append((a if a.ndim == 1 else a.mean(1), pause_apres(p, i == len(ps) - 1)))
    return assemble(M, sr), sr


# Plus la « température » est haute, plus l'intonation varie (plus d'émotion, mais un peu moins régulier).
for nom, temp in [('estelle-1-posee', None), ('estelle-2-plus-expressive', 0.9), ('estelle-3-tres-expressive', 1.1)]:
    a, sr = dire(temp); sf.write('posee.wav', a, sr)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'posee.wav', '-af', 'atempo=0.88,' + FILTRE, '-ac', '1', '-ar', '24000', '-b:a', '80k', os.path.join(out, nom + '.mp3')], check=True)
    print('ok', nom, flush=True)
