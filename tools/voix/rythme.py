"""Rythme commun des voix ELYRA : découpe en phrases et pauses naturelles entre elles.
Utilisé par render.py (Piper) et essai_chatterbox.py (Chatterbox)."""
import re
import numpy as np

# Mots que les voix lisent mal tels qu'ils sont écrits (« sans » lu « sanse »).
_V = 'aeiouyàâéèêëîïôûAEIOUYÉÈÊ'


def prononce(t):
    # « sans » : la voix disait « sanse », et « san » / « sanz » étaient lus « sane » / « sanse ».
    # On écrit « sang », un vrai mot qui se prononce exactement pareil (sans liaison, comme à l'oral courant).
    t = re.sub(r'\b([Ss])ans\b', lambda m: m.group(1) + 'ang', t)
    # Pour les verbes, on écrit un vrai mot qui se prononce pareil (la voix lisait « San » comme « sane ») :
    # « tu sens » → « tu sent », « ressens » → « ressent ».
    # « ressens », « pressens » : toujours le verbe, le « s » final ne se prononce pas (la voix disait « ressense »).
    t = re.sub(r"\b([Rr]es|[Pp]res)sens\b", lambda m: m.group(1) + 'sent', t)
    # « sens » du verbe sentir (je sens, tu te sens, sens tes pieds, et sens…, sens-tu) : sans le « s » final ;
    # « le sens », « les cinq sens », « le sens de » (signification, direction) restent.
    t = re.sub(r"\b([Jj]e|[Tt]u|[Mm]e|[Tt]e|[Ss]e|[Jj]e me|[Tt]u te|n'?)\s+sens\b", lambda m: m.group(1) + ' sent', t)
    t = re.sub(r"(^|[.!?…:;,]\s*|«\s*|\b(?:[Ee]t|[Pp]uis|[Oo]u|[Aa]lors|[Jj]uste|[Ss]implement|[Mm]aintenant|[Bb]ien|[Ee]nsuite|[Dd]oucement)\s+)([Ss])ens\b(?=\s*-|\s*[,.!?…]|\s+(?!(?:de|du|des|que|qu')\b))",
               lambda m: m.group(1) + m.group(2) + 'ent', t)
    # « ressent-tu » ferait entendre le « t » : on retire le trait d'union.
    t = re.sub(r"\b([Ss]ent|[Rr]essent|[Pp]ressent)-(tu)\b", r"\1 \2", t)
    # « assieds », « assied », « rassieds » : le « ds » final ne se prononce pas (la voix disait « assiède »).
    t = re.sub(r"\b([Aa]ss|[Rr]ass)ieds?\b", lambda m: m.group(1) + 'ié', t)
    # « dehors » : le « s » final ne se prononce jamais (la voix disait « dehorse »).
    t = re.sub(r'\b([Dd])ehors\b', r'\1ehor', t)
    return t

# Pause (en secondes) laissée après chaque fin de phrase, selon la ponctuation.
PAUSES = {'…': 0.95, '.': 0.7, '!': 0.6, '?': 0.75, ':': 0.45, ';': 0.45}


def phrases(text):
    """Découpe le texte en phrases (après . ! ? … : ;) en gardant la ponctuation.
    Les points de suspension coupent aussi au milieu d'une phrase : « doucement… et »."""
    text = re.sub(r'\.\.\.', '…', text.strip())
    parts = re.split(r'(?<=[.!?…;:])\s+', text)
    out = []
    for p in parts:
        p = p.strip()
        if not p:
            continue
        # Un morceau trop court (« Bien. ») est collé au suivant pour garder une intonation naturelle.
        if out and len(out[-1]) < 12 and out[-1][-1] not in '…':
            out[-1] += ' ' + p
        else:
            out.append(p)
    return out or [text]


def pause_apres(p, dernier):
    if dernier:
        return 0.0
    return PAUSES.get(p.rstrip()[-1], 0.35)


def rogne(a, sr, seuil=0.012, marge=0.04):
    """Retire le silence au début et à la fin d'un morceau (float32 entre -1 et 1)."""
    if a.size == 0:
        return a
    idx = np.where(np.abs(a) > seuil)[0]
    if idx.size == 0:
        return a[:0]
    m = int(marge * sr)
    return a[max(0, idx[0] - m):min(a.size, idx[-1] + m)]


def fondu(a, sr, ms=12):
    n = min(a.size // 2, int(sr * ms / 1000))
    if n > 0:
        a = a.copy()
        a[:n] *= np.linspace(0, 1, n)
        a[-n:] *= np.linspace(1, 0, n)
    return a


def assemble(morceaux, sr):
    """morceaux : liste de (audio float32, pause après en s). Renvoie un seul tableau."""
    out = []
    for a, pause in morceaux:
        out.append(fondu(rogne(a, sr), sr))
        if pause > 0:
            out.append(np.zeros(int(pause * sr), dtype=np.float32))
    return np.concatenate(out) if out else np.zeros(1, dtype=np.float32)


# Voix plus chaude et proche : graves doux, aigus adoucis, petite pièce feutrée, volume homogène.
FILTRE = ('highpass=f=70,equalizer=f=200:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1.5:g=-1.5,'
          'treble=g=-2.5:f=7000,lowpass=f=9500,'
          'aecho=0.9:0.88:38|67:0.10|0.06,'
          'loudnorm=I=-19:TP=-2:LRA=7,aresample=24000,adelay=250,apad=pad_dur=0.4')

# Voix K (Kyutai) : plus nette et plus proche. Pas d'écho, un peu de présence pour l'articulation,
# un léger souffle d'aigus, la boue des bas-médiums retirée, et une compression douce comme un micro tout près.
FILTRE_K = ('highpass=f=75,equalizer=f=130:t=q:w=1:g=1.5,equalizer=f=350:t=q:w=1.2:g=-2.5,'
            'equalizer=f=2800:t=q:w=1.4:g=2.5,treble=g=2:f=7500,lowpass=f=11500,'
            'acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5,'
            'loudnorm=I=-18:TP=-1.5:LRA=6,aresample=24000,adelay=250,apad=pad_dur=0.4')
# Voix K, deuxième passe (choisie par Priscilla, « aérée mais douce ») : la voix d'origine n'a presque pas d'aigus
# au-dessus de 6 kHz. Un léger nettoyage du bruit de fond, puis un exciteur très doux pour recréer un peu d'air
# (un exciteur trop fort faisait grésiller), et un dé-esseur pour que les « s » ne sifflent pas.
POST_K = ('afftdn=nr=10:nf=-45:tn=1,aexciter=level_in=1:level_out=1:amount=1.5:drive=2:blend=0:freq=4500:ceil=11000,'
          'treble=g=3:f=5000,deesser=i=0.3,loudnorm=I=-18:TP=-1.5:LRA=6,aresample=24000')
POST_K_ID = 'exc2'
