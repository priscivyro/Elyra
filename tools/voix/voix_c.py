"""Voix C (Chatterbox Multilingual V3, open source MIT) pour les séances, calculée gratuitement par GitHub.
Timbre : base SIWIS (comédienne française professionnelle, licence CC BY 4.0).

Trois étapes (voir .github/workflows/voix-c.yml) :
  plan   <lignes_c.json> <deja_dir> <plan_dir>            → répartit les phrases manquantes en lots
  rendre <ref.wav> <lot.json> <sortie_dir> <minutes_max>  → fabrique un lot (s'arrête proprement avant la limite)
  fusion <lignes_c.json> <sortie_dir> <dirs...>           → rassemble tout dans un seul dossier + index.json
"""
import hashlib, json, math, os, shutil, subprocess, sys, time, wave
import numpy as np

# Réglages de l'émotion selon la situation (exaggeration = intensité, cfg = rythme : plus bas = plus posé).
TONS = {
    'calme':      dict(exaggeration=0.30, cfg_weight=0.45, temperature=0.60, cps=13.0),
    'doux':       dict(exaggeration=0.35, cfg_weight=0.25, temperature=0.65, cps=11.5),
    'chaleureux': dict(exaggeration=0.45, cfg_weight=0.30, temperature=0.70, cps=13.0),
    'lumineux':   dict(exaggeration=0.60, cfg_weight=0.35, temperature=0.75, cps=14.5),
}
VITESSE = 1.45  # caractères calculés par seconde sur un serveur gratuit GitHub (mesuré)

# Moteur : « chatterbox » (voix C d'origine) ou « kyutai » (Kyutai TTS 1.6B, français natif, licence CC BY 4.0).
MOTEUR = os.environ.get('MOTEUR', 'chatterbox')
VOIX_K = 'cml-tts/fr/10177_10625_000134-0003.wav'  # voix française féminine choisie (base CML-TTS, CC BY 4.0)
# L'émotion selon la situation : température (variété de l'intonation), cfg (netteté), tempo (débit, sans changer la hauteur).
TONS_K = {
    'calme':      dict(temp=0.50, cfg=2.0, tempo=0.88, cps=12.5),
    'doux':       dict(temp=0.55, cfg=2.0, tempo=0.84, cps=11.5),
    'chaleureux': dict(temp=0.65, cfg=2.0, tempo=0.91, cps=13.0),
    'lumineux':   dict(temp=0.75, cfg=2.5, tempo=0.96, cps=14.0),
}
if MOTEUR == 'kyutai':
    VITESSE = 4.0


def nom(texte, ton):
    if MOTEUR == 'kyutai':
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        from rythme import prononce
        return hashlib.sha1(f'k2|{ton}|{prononce(texte)}'.encode('utf-8')).hexdigest()[:14] + '.mp3'
    # Les phrases corrigées pour la prononciation (« sans ») ont un nouveau nom : elles sont refaites.
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from rythme import prononce
    p = prononce(texte)
    if p == texte:
        return hashlib.sha1(f'c1|{ton}|{texte}'.encode('utf-8')).hexdigest()[:14] + '.mp3'
    if p == prononce_sans(texte):  # corrigé seulement pour « sans » : nom déjà fabriqué
        return hashlib.sha1(f'c1p|{ton}|{texte}'.encode('utf-8')).hexdigest()[:14] + '.mp3'
    return hashlib.sha1(f'c2p|{ton}|{p}'.encode('utf-8')).hexdigest()[:14] + '.mp3'


def prononce_sans(t):
    import re
    t = re.sub(r'\b([Ss])ans\b(\s+)(?=[aeiouyàâéèêëîïôûAEIOUYÉÈÊ])', r'\1anz\2', t)
    return re.sub(r'\b([Ss])ans\b', r'\1an', t)


def charge_index(d):
    try:
        return json.load(open(os.path.join(d, 'index.json'), encoding='utf-8')).get('items', {})
    except Exception:
        return {}


def plan(lignes_path, deja, plan_dir):
    lignes = json.load(open(lignes_path, encoding='utf-8'))
    manquent = [(t, tn) for t, tn in lignes if not os.path.exists(os.path.join(deja, nom(t, tn)))]
    total = sum(len(t) for t, _ in manquent)
    n = max(1, min(16, math.ceil(total / 9000))) if manquent else 0
    lots = [[] for _ in range(n)]
    poids = [0] * n
    for t, tn in sorted(manquent, key=lambda x: -len(x[0])):
        i = poids.index(min(poids))
        lots[i].append([t, tn]); poids[i] += len(t)
    os.makedirs(plan_dir, exist_ok=True)
    for i, lot in enumerate(lots):
        json.dump(lot, open(os.path.join(plan_dir, f'lot-{i}.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(f'{len(lignes)} phrases, {len(manquent)} à fabriquer ({total} caractères) en {n} lots '
          f'(≈ {max(poids or [0]) / VITESSE / 3600:.1f} h chacun)')
    gh = os.environ.get('GITHUB_OUTPUT')
    if gh:
        with open(gh, 'a') as f:
            f.write(f'lots={json.dumps(list(range(n)))}\n')


def rendre_k(lot_path, out, minutes_max):
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from rythme import phrases, pause_apres, assemble, FILTRE_K, POST_K, prononce
    FILTRE = FILTRE_K + ',' + POST_K
    import torch
    from moshi.models.loaders import CheckpointInfo
    from moshi.models.tts import DEFAULT_DSM_TTS_REPO, TTSModel
    debut = time.time(); limite = debut + float(minutes_max) * 60
    lot = json.load(open(lot_path, encoding='utf-8')); os.makedirs(out, exist_ok=True)
    tts = TTSModel.from_checkpoint_info(CheckpointInfo.from_hf_repo(DEFAULT_DSM_TTS_REPO), n_q=32, temp=0.6, device='cpu')
    vp = tts.get_voice_path(VOIX_K); sr = tts.mimi.sample_rate
    print(f'Kyutai prêt en {time.time() - debut:.0f} s, {len(lot)} phrases à faire', flush=True)

    def une(p, r):
        tts.temp = r['temp']
        entries = tts.prepare_script([p], padding_between=1)
        cond = tts.make_condition_attributes([vp], cfg_coef=r['cfg'])
        with torch.no_grad():
            res = tts.generate([entries], [cond])
            with tts.mimi.streaming(1):
                pcm = [np.clip(tts.mimi.decode(f[:, 1:, :]).cpu().numpy()[0, 0], -1, 1) for f in res.frames[tts.delay_steps:]]
        return np.concatenate(pcm).astype(np.float32)

    faits = 0
    for texte, ton in sorted(lot, key=lambda x: x[1]):
        dst = os.path.join(out, nom(texte, ton))
        if os.path.exists(dst):
            continue
        if time.time() > limite:
            print('Limite de temps atteinte : le reste sera fait au prochain passage.', flush=True); break
        r = TONS_K[ton]; t0 = time.time(); morceaux = []
        ps = phrases(prononce(texte))
        for i, p in enumerate(ps):
            attendu = len(p) / r['cps'] + 0.6; best, ecart = None, 1e9
            for essai in range(3):
                a = une(p, r); d = a.size / sr; e = abs(math.log(max(d, 0.05) / attendu))
                if e < ecart: best, ecart = a, e
                if 0.45 * attendu < d < 2.2 * attendu + 1.5: break
                print(f'  essai {essai + 1} écarté ({d:.1f} s pour ~{attendu:.1f} s) : {p[:50]}', flush=True)
            morceaux.append((best, pause_apres(p, i == len(ps) - 1)))
        audio = assemble(morceaux, sr); tmp = dst + '.wav'
        with wave.open(tmp, 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
            w.writeframes((np.clip(audio, -1, 1) * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'fatal', '-y', '-i', tmp, '-af', f"atempo={r['tempo']}," + FILTRE, '-ac', '1', '-ar', '24000',
                        '-c:a', 'libmp3lame', '-b:a', '64k', dst], check=True)
        os.remove(tmp); faits += 1
        print(f'[{faits}/{len(lot)}] {ton:10s} {len(texte):4d} car. en {time.time() - t0:.0f} s', flush=True)
    print(f'Lot terminé : {faits} phrases en {(time.time() - debut) / 60:.0f} min')


def rendre(ref, lot_path, out, minutes_max):
    if MOTEUR == 'kyutai':
        return rendre_k(lot_path, out, minutes_max)
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from rythme import phrases, pause_apres, assemble, FILTRE, prononce
    import torch
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    debut = time.time()
    limite = debut + float(minutes_max) * 60
    lot = json.load(open(lot_path, encoding='utf-8'))
    os.makedirs(out, exist_ok=True)
    tts = ChatterboxMultilingualTTS.from_pretrained(device='cpu', t3_model='v3')
    print(f'Chatterbox V3 prêt en {time.time() - debut:.0f} s, {len(lot)} phrases à faire', flush=True)
    ton_actuel, faits = None, 0
    # On regroupe par ton pour ne préparer la voix de référence qu'une fois par ton.
    for texte, ton in sorted(lot, key=lambda x: x[1]):
        dst = os.path.join(out, nom(texte, ton))
        if os.path.exists(dst):
            continue
        if time.time() > limite:
            print('Limite de temps atteinte : le reste sera fait au prochain passage.', flush=True)
            break
        r = TONS[ton]
        if ton != ton_actuel:
            tts.prepare_conditionals(ref, exaggeration=r['exaggeration'])
            ton_actuel = ton
        t0 = time.time()
        ps = phrases(prononce(texte))
        morceaux = []
        for i, p in enumerate(ps):
            attendu = len(p) / r['cps'] + 0.3
            best, ecart = None, 1e9
            for essai in range(3):
                wav = tts.generate(p, language_id='fr', exaggeration=r['exaggeration'],
                                   cfg_weight=r['cfg_weight'], temperature=r['temperature'])
                a = wav.squeeze().detach().cpu().numpy().astype(np.float32)
                d = a.size / tts.sr
                e = abs(math.log(max(d, 0.05) / attendu))
                if e < ecart:
                    best, ecart = a, e
                # Accepté si la durée est plausible (ni phrase coupée, ni phrase qui s'éternise).
                if 0.5 * attendu < d < 2.0 * attendu + 1.0:
                    break
                print(f'  essai {essai + 1} écarté ({d:.1f} s pour ~{attendu:.1f} s) : {p[:50]}', flush=True)
            morceaux.append((best, pause_apres(p, i == len(ps) - 1)))
        audio = assemble(morceaux, tts.sr)
        tmp = dst + '.wav'
        with wave.open(tmp, 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(tts.sr)
            w.writeframes((np.clip(audio, -1, 1) * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'fatal', '-y', '-i', tmp, '-af', FILTRE, '-ac', '1', '-ar', '24000',
                        '-c:a', 'libmp3lame', '-b:a', '48k', dst], check=True)
        os.remove(tmp)
        faits += 1
        print(f'[{faits}/{len(lot)}] {ton:10s} {len(texte):4d} car. en {time.time() - t0:.0f} s', flush=True)
    print(f'Lot terminé : {faits} phrases en {(time.time() - debut) / 60:.0f} min')


def duree(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', p],
                       capture_output=True, text=True)
    return round(float(r.stdout.strip() or 0), 2)


def post(dossier):
    """Applique une seule fois la deuxième passe (POST_K) aux voix déjà fabriquées. Un fichier témoin évite de la refaire."""
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from rythme import POST_K, POST_K_ID
    from concurrent.futures import ThreadPoolExecutor
    temoin = os.path.join(dossier, '.post-' + POST_K_ID)
    if os.path.exists(temoin):
        print('Deuxième passe déjà faite.'); return False
    fichiers = [f for f in os.listdir(dossier) if f.endswith('.mp3')]
    def un(f):
        src = os.path.join(dossier, f); tmp = src + '.tmp.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', POST_K, '-ac', '1', '-ar', '24000',
                        '-c:a', 'libmp3lame', '-b:a', '64k', tmp], check=True)
        os.replace(tmp, src)
    with ThreadPoolExecutor(max_workers=os.cpu_count() or 2) as ex:
        list(ex.map(un, fichiers))
    open(temoin, 'w').write(POST_K)
    print(f'Deuxième passe appliquée à {len(fichiers)} voix.'); return True


def fusion(lignes_path, out, dirs):
    lignes = json.load(open(lignes_path, encoding='utf-8'))
    os.makedirs(out, exist_ok=True)
    anciens = charge_index(out)
    items = {}
    for t, tn in lignes:
        f = nom(t, tn)
        dst = os.path.join(out, f)
        if not os.path.exists(dst):
            for d in dirs:
                src = os.path.join(d, f)
                if os.path.exists(src):
                    shutil.copy(src, dst)
                    break
        if os.path.exists(dst):
            old = anciens.get(t)
            items[t] = [f, old[1] if old and old[0] == f else duree(dst)]
    garde = {v[0] for v in items.values()}
    for f in os.listdir(out):
        if f.endswith('.mp3') and f not in garde:
            os.remove(os.path.join(out, f))
    complet = len(items) == len(lignes)
    json.dump({'v': 1, 'engine': MOTEUR, 'complete': complet, 'items': items},
              open(os.path.join(out, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(f'Voix C : {len(items)} / {len(lignes)} phrases prêtes' + (' (complet)' if complet else ''))


if __name__ == '__main__':
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == 'post':
        fait = post(args[0])
        if len(args) > 1:
            open(args[1], 'a').write(f'post={"1" if fait else ""}\n')
    else:
        {'plan': plan, 'rendre': rendre}.get(cmd, lambda *a: fusion(a[0], a[1], a[2:]))(*args)
