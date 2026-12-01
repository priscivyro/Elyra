"""Liste des voix françaises féminines du dépôt kyutai/tts-voices (une par ligne), repérées à la hauteur de voix."""
import json, urllib.request, numpy as np, librosa, os, sys
arbre = json.loads(urllib.request.urlopen('https://huggingface.co/api/models/kyutai/tts-voices/tree/main?recursive=1', timeout=60).read())
wavs = [f['path'] for f in arbre if f.get('type') == 'file' and f['path'].endswith('.wav')]
fr = [p for p in wavs if p.startswith('cml-tts/fr/') or ('unmute' in p.lower() and any(k in p.lower() for k in ['fr', 'french']))]
print(len(fr), 'voix françaises', file=sys.stderr)
ok = 0
for p in fr:
    if ok >= 3: break
    loc = '/tmp/' + p.replace('/', '_')
    urllib.request.urlretrieve('https://huggingface.co/kyutai/tts-voices/resolve/main/' + p, loc)
    a, sr = librosa.load(loc, sr=16000)
    f0, _, _ = librosa.pyin(a[:sr * 12], fmin=70, fmax=400, sr=sr); f0 = f0[~np.isnan(f0)]
    h = float(np.median(f0)) if f0.size > 30 else 0
    print(p, round(h), file=sys.stderr)
    if h >= 175: print(p); ok += 1
