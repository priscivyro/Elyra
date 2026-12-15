"""Découpe les fiches du personnage d'ELYRA en pièces articulées (pantin).
Usage : python3 tools/pantin/decoupe.py  →  www/pantin/<pièce>.webp + www/pantin/pieces.json
Chaque pièce : position dans la fiche (x, y), taille, articulation (px, py). Les coordonnées sont celles de la fiche d'origine."""
import cv2, numpy as np, json, os
ICI = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(ICI, '..', '..', 'www', 'pantin')
os.makedirs(OUT, exist_ok=True)

def masque_fond(im, sol_y=None):
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); s = hsv[..., 1].astype(int); v = hsv[..., 2].astype(int)
    fg = ((v < 215) | (s > 40)).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    cnts, _ = cv2.findContours(fg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    m = np.zeros_like(fg); cv2.drawContours(m, [c for c in cnts if cv2.contourArea(c) > 2500], -1, 1, -1)
    # les grandes zones blanches enfermées (entre le dos et la chaise…) restent du fond ; les petits reflets restent dans le corps
    blanc = ((m > 0) & (v > 232) & (s < 18)).astype(np.uint8)
    k, lab, st, _ = cv2.connectedComponentsWithStats(blanc)
    for i in range(1, k):
        if st[i, 4] > 120: m[lab == i] = 0
    return m > 0, hsv

def poly(p, H, W):
    z = np.zeros((H, W), np.uint8); cv2.fillPoly(z, [np.array(p, np.int32)], 1); return z > 0

def reconstruire(src, body, hole):
    """Remplit tout le trou (à l'intérieur de la pièce) par reconstruction, sans jamais tirer le blanc du fond."""
    w = body.astype(np.float32)
    num = cv2.GaussianBlur(src.astype(np.float32) * w[..., None], (61, 61), 0); den = cv2.GaussianBlur(w, (61, 61), 0)[..., None]
    fond = np.clip(num / np.maximum(den, 1e-3), 0, 255).astype(np.uint8)
    base = np.where(body[..., None], src, fond)
    out = cv2.inpaint(base, hole.astype(np.uint8), 7, cv2.INPAINT_TELEA)
    return np.where(hole[..., None], out, src), hole

def remplir(src, body, hole, bord=None, cote=None):
    """Remplit les trous laissés par un bras (ou une main) en prolongeant la couleur voisine de la ligne."""
    H, W = hole.shape; src = src.copy(); xx = np.arange(W)[None, :]
    if bord is not None: hole = hole & (xx < bord[:, None])
    else:  # seulement entre deux pixels du corps sur la même ligne
        ok = np.zeros_like(hole)
        for y in np.where(hole.any(1))[0]:
            b = np.where(body[y])[0]
            if len(b): ok[y, b.min():b.max() + 1] = hole[y, b.min():b.max() + 1]
        hole = ok
    for y in np.where(hole.any(1))[0]:
        xs = np.where(hole[y])[0]; left = np.where(body[y, :xs.min()])[0]; right = np.where(body[y, xs.max() + 1:])[0]
        if cote == 'droite' and len(right) > 1: c = src[y, xs.max() + 1 + right[1:5]].mean(0)
        elif len(left) >= 3: c = src[y, left[-5:-1]].mean(0) if len(left) > 5 else src[y, left[-1]]
        elif len(right): c = src[y, xs.max() + 1 + right[:4]].mean(0)
        else: continue
        src[y, xs] = c
    w = (body | hole).astype(np.float32)
    num = cv2.GaussianBlur(src.astype(np.float32) * w[..., None], (15, 15), 0); den = cv2.GaussianBlur(w, (15, 15), 0)[..., None]
    flou = np.clip(num / np.maximum(den, 1e-3), 0, 255).astype(np.uint8)
    src = np.where(hole[..., None], flou, src)
    return src, hole

def articulation(H, W, regles):
    """Coupe ronde aux articulations : on garde le côté du membre (demi-plan) et un disque autour du pivot.
    Les deux pièces partagent ce disque, qui tourne sur lui-même : rien ne dépasse quand le membre se plie."""
    yy, xx = np.mgrid[0:H, 0:W]; ok = np.ones((H, W), bool)
    for (px, py), (tx, ty), R in regles:
        vx, vy = tx - px, ty - py
        ok &= (((xx - px) * vx + (yy - py) * vy) >= 0) | (((xx - px) ** 2 + (yy - py) ** 2) <= R * R)
    return ok

def decouper(fichier, pieces, chaise=None, tapis=None, bois=None, peau_v=140):
    im = cv2.imread(os.path.join(ICI, fichier)); H, W = im.shape[:2]
    m, hsv = masque_fond(im)
    s = hsv[..., 1].astype(int); v = hsv[..., 2].astype(int)
    peau = ((hsv[..., 0] <= 25) & (s >= 45) & (v >= peau_v)).astype(np.uint8)
    peau = cv2.dilate(cv2.morphologyEx(peau, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), np.ones((5, 5), np.uint8)) > 0
    decor = np.zeros((H, W), bool)
    if chaise:  # bois clair peu saturé
        pz = poly(chaise, H, W) & m
        coeur = (pz & (s < 50) & (v > 95)).astype(np.uint8)
        # contours de la chaise compris (traits plus sombres), sans prendre la peau, le débardeur ni le legging
        coeur = cv2.morphologyEx(coeur, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        k, lab, st, _ = cv2.connectedComponentsWithStats(coeur, 8)
        coeur = np.isin(lab, [i for i in range(1, k) if st[i, 4] >= 150]).astype(np.uint8)
        ch = (cv2.dilate(coeur, np.ones((5, 5), np.uint8)) > 0) & pz & (v > 62) & (s < 70)
        # on ne garde que ce qui tient au bois (pas les traits du corps qui touchent la chaise)
        k, lab, st, _ = cv2.connectedComponentsWithStats(ch.astype(np.uint8), 8)
        decor |= np.isin(lab, [i for i in range(1, k) if st[i, 4] >= 150])
    if bois:    # chaise en bois vue de face (plus sombre et plus saturée que la peau)
        bz = poly(bois, H, W) & m
        coeur = (bz & (hsv[..., 0] <= 30) & (s >= 80) & (v < 205)).astype(np.uint8)
        coeur = cv2.morphologyEx(coeur, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))  # sans les traits fins (contours des bras, des pieds)
        decor |= (cv2.dilate(coeur, np.ones((5, 5), np.uint8)) > 0) & bz & (hsv[..., 0] <= 35)
    if tapis:   # tapis et coussin (clairs, peu saturés)
        tp = poly(tapis, H, W); decor |= tp & (s < 40) & (v > 170)
    corps = m & ~decor
    masks = {}
    for n, d in pieces.items():
        pm = poly(d['p'], H, W) & corps
        if d.get('peau'):
            pm &= peau; k, lab, st, _ = cv2.connectedComponentsWithStats(pm.astype(np.uint8))
            if k > 1:
                garde = [i for i in range(1, k) if st[i, 4] > 0.15 * st[1:, 4].max()]
                pm = np.isin(lab, garde)
        if d.get('propre'):  # seulement le gros morceau (pas les traits du tapis autour)
            k, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(pm.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)))
            if k > 1: pm = pm & (cv2.dilate((lab == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0)
        if d.get('en_plus'):  # bout de peau d'à côté rattaché à cette pièce (ex. l'autre avant-bras posé sur la cuisse)
            pm |= poly(d['en_plus'], H, W) & corps & (((hsv[..., 0] <= 25) | (hsv[..., 0] >= 170)) & (s >= 35) & (v >= 110) | (v < 90) & ~((hsv[..., 0] >= 70) & (hsv[..., 0] <= 130)))
        if d.get('cheveux'):  # mèches qui tombent sur le dos : elles suivent la tête
            pm |= poly(d['cheveux'], H, W) & corps & (v < 115) & (s < 80) & ~((hsv[..., 0] >= 70) & (hsv[..., 0] <= 112) & (s >= 40))
        masks[n] = pm
    # Recentrage des articulations : chaque pivot est replacé au milieu du membre (perpendiculairement à son axe)
    brut = {n: masks[n].copy() for n in pieces}
    brut_peau = np.zeros((H, W), bool)
    for n, d in pieces.items():
        if d.get('peau'): brut_peau |= brut[n]
    centres = {}; rayons = {}
    for n, d in pieces.items():
        for (p, t, R) in d.get('art', []):
            if p in centres: continue
            M = np.zeros((H, W), bool)
            for n2, d2 in pieces.items():
                if any(q == p for q, _, _ in d2.get('art', [])): M |= brut[n2]
            vx, vy = t[0] - p[0], t[1] - p[1]; L = (vx * vx + vy * vy) ** .5 or 1; ux, uy = -vy / L, vx / L
            ss = np.arange(-50, 50.5, 0.5); xs = np.clip((p[0] + ux * ss).round().astype(int), 0, W - 1); ys = np.clip((p[1] + uy * ss).round().astype(int), 0, H - 1)
            ins = M[ys, xs]
            if not ins.any(): continue
            i0 = int(np.argmin(np.where(ins, np.abs(ss), 1e9))); a0 = b0 = i0
            while a0 > 0 and ins[a0 - 1]: a0 -= 1
            while b0 < len(ss) - 1 and ins[b0 + 1]: b0 += 1
            mid = (ss[a0] + ss[b0]) / 2
            centres[p] = (int(round(p[0] + ux * mid)), int(round(p[1] + uy * mid)))
            rayons[centres[p]] = (ss[b0] - ss[a0]) / 2 + 1.5  # demi-épaisseur du membre
    C = lambda q: centres.get(tuple(q), tuple(q))
    for n, d in pieces.items():
        if d.get('art'): d['art'] = [(C(p), C(t), min(R, rayons.get(C(p), R))) for p, t, R in d['art']]
        d['piv'] = C(d['piv'])
        if d.get('art'): masks[n] = brut[n] & articulation(H, W, d['art'])
    for n, d in pieces.items():
        for o in d.get('moins', []): masks[n] &= ~(cv2.dilate(masks[o].astype(np.uint8), np.ones((3, 3), np.uint8)) > 0)
    res = {}
    def ecrire(n, pm, src, piv):
        if n in pieces and not pieces[n].get('peau'):
            pm = pm | ((cv2.dilate(pm.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0) & corps & ~brut_peau)
            if pieces[n].get('sansblanc'): pm = pm & ~((v > 215) & (s < 25))
        elif n in pieces:
            # membre de peau : il emporte son trait de contour (sinon le contour reste peint sur le buste)
            zone = poly(pieces[n]['p'], H, W) & corps & ~brut_peau & (v < 80) & (s < 120) & ((hsv[..., 0] < 70) | (hsv[..., 0] > 130))
            if pieces[n].get('art'): zone &= articulation(H, W, [(p0, t0, 0) for p0, t0, _ in pieces[n]['art']])  # pas de trait au bout du membre
            pm = pm & ~((hsv[..., 0] >= 70) & (hsv[..., 0] <= 130) & (s >= 40))  # pas de bout de débardeur collé au bras
            pm = pm | ((cv2.dilate(pm.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0) & zone)
        a = cv2.GaussianBlur((pm * 255).astype(np.uint8), (3, 3), 0)
        ys, xs = np.where(a > 8); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        cv2.imwrite(os.path.join(OUT, n + '.webp'), np.dstack([src[y0:y1, x0:x1], a[y0:y1, x0:x1]]), [cv2.IMWRITE_WEBP_QUALITY, 92])
        res[n] = dict(x=int(x0), y=int(y0), w=int(x1 - x0), h=int(y1 - y0), px=piv[0], py=piv[1])
    def rondir(n, pm, src):
        """Remplit le disque de chaque articulation (coude, genou, cheville) avec la couleur du membre, contour compris."""
        src = src.copy(); yy, xx = np.mgrid[0:H, 0:W]
        silh = corps
        if pieces[n].get('peau'):  # membre de peau : le disque reste dans les membres (il ne déborde pas sur le buste)
            silh = corps & (cv2.dilate(brut_peau.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)
        for (px, py), _, R in pieces[n].get('art', []):
            dt = cv2.distanceTransform(pm.astype(np.uint8), cv2.DIST_L2, 5)
            r = R  # rayon = demi-épaisseur du membre (mesurée au recentrage)
            disque = ((xx - px) ** 2 + (yy - py) ** 2) <= r * r
            dedans = disque & pm
            if dedans.sum() < 20: continue
            coeur = dedans & (((xx - px) ** 2 + (yy - py) ** 2) <= (r * 0.6) ** 2)
            c = np.median(src[coeur if coeur.sum() > 10 else dedans], axis=0)
            neuf = disque & ~pm & silh
            src[neuf] = c
            if not pieces[n].get('peau') and (px, py) != tuple(pieces[n]['piv']) and neuf.sum() > 20:
                # bout de membre (genou) : un trait de contour sur l'arrondi ; au repos, la pièce suivante le recouvre
                bord_ = disque & ~(cv2.erode(disque.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)
                trait = bord_ & (cv2.dilate(neuf.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0) & silh
                src[trait] = (52, 48, 50)
            pm = pm | (disque & silh)
        return pm, src
    def boucher(n, pm, src):
        """Disque de peau sous l'épaule (sur le buste) : quand le bras se lève, aucun vide n'apparaît."""
        src = src.copy(); yy, xx = np.mgrid[0:H, 0:W]
        for q in pieces[n].get('bouchons', []):
            c0 = C(q); r = rayons.get(c0, 16) + 1
            disque = ((xx - c0[0]) ** 2 + (yy - c0[1]) ** 2) <= r * r
            ref = disque & brut_peau
            col = np.median(im[ref], axis=0) if ref.sum() > 10 else np.array([160, 190, 235])
            neuf = disque & ~pm; src[neuf] = col; pm = pm | disque
            if n.startswith('f_') and not n.startswith('fa_'):
                # aisselle : du bord du bras levé jusqu'au flanc, une courbe douce (et pas un coin carré)
                g = -1 if c0[0] < pieces[n]['piv'][0] else 1
                yb = int(c0[1] + min(3.2 * r, 48)); row = np.where(masks[n][yb])[0]
                if len(row):
                    sx = row.min() if g < 0 else row.max()
                    A = np.array([c0[0] + g * r, c0[1]], float); Bp = np.array([sx, yb], float); Q = (A + Bp) / 2 + np.array([g * 0.25 * r, -0.1 * r])
                    tt = np.linspace(0, 1, 24)[:, None]; courbe = ((1 - tt) ** 2) * A + 2 * (1 - tt) * tt * Q + (tt ** 2) * Bp
                    poly_a = np.vstack([[c0[0], c0[1] - 4], [c0[0] + g * r, c0[1] - 4], courbe, [sx - g * 10, yb + 6], [sx - g * 10, c0[1] - 4]]).astype(np.int32)
                    z = np.zeros((H, W), np.uint8); cv2.fillPoly(z, [poly_a], 1); neuf = (z > 0) & ~pm
                    src[neuf] = col; pm = pm | (z > 0)
                    cv2.polylines(src, [courbe.astype(np.int32)], False, (52, 48, 50), 1, cv2.LINE_AA)
            # arrondi de l'épaule : les pixels du bras d'origine que le bras a cédés (au-dessus de la coupe) restent sur le buste
            for n2, d2 in (pieces.items() if n.startswith(('f_', 'fa_')) else []):  # de face seulement : de profil, le bras passe devant le buste
                if d2.get('peau') and any(C(p0) == c0 for p0, _, _ in d2.get('art', [])):
                    cap = brut[n2] & ~masks[n2] & (((xx - c0[0]) ** 2 + (yy - c0[1]) ** 2) <= (2.4 * r) ** 2)
                    src[cap] = im[cap]; pm = pm | cap
        return pm, src
    for n, d in pieces.items():
        pm = masks[n]; src = im
        for zr in d.get('retire', []):  # zones à ôter (ex. bouts de dossier entre le bras et le buste), sauf le débardeur
            pm = pm & ~(poly(zr, H, W) & ~((hsv[..., 0] >= 70) & (hsv[..., 0] <= 130) & (s >= 30)))
        if d.get('sansblanc'): pm = pm & ~((v > 228) & (s < 22))  # pas de fond blanc pris dans la pièce
        if d.get('cheveux_coupes'): pm = pm & ~poly(d['cheveux'], H, W)  # les mèches du dos ne suivent pas : on les retire (dos net)
        if d.get('halo'): pm = pm & ~(poly(d['halo'], H, W) & (v > 170) & (s < 35))  # liseré clair autour des mèches
        if d.get('art'): pm, src = rondir(n, pm, src)
        if d.get('bouchons'): pm, src = boucher(n, pm, src)
        if d.get('trous'):
            hole = np.zeros((H, W), bool)
            for o in d['trous']: hole |= masks[o]
            hole = (cv2.dilate(hole.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0) & poly(d['p'], H, W) & m
            bord = None
            if d.get('dos'):
                ys, xs = zip(*[(y, x) for x, y in d['dos']]); bord = np.interp(np.arange(H), ys, xs)
            if d.get('haut'):  # contour du haut du dos (sous les cheveux) : rien au-dessus
                xs_, ys_ = zip(*d['haut']); lim = np.interp(np.arange(W), xs_, ys_)
                hole &= np.arange(H)[:, None] >= lim[None, :]
            body = pm & ~hole
            if d.get('plein'):
                if bord is not None: hole = hole & (np.arange(W)[None, :] < bord[:, None])
                bleu_ = (hsv[..., 0] >= 70) & (hsv[..., 0] <= 112) & (s >= 40)
                if d.get('plein_bleu'):  # sous les cheveux : la couleur du débardeur, unie
                    src = src.copy(); src[hole] = np.median(src[body & bleu_], axis=0)
                    if d.get('bas_legging'):  # sous le bas du débardeur : la couleur du legging
                        sous = hole & (np.arange(H)[:, None] >= d['bas_legging'])
                        fonce = body & (v < 90) & ~bleu_
                        if fonce.any(): src[sous] = np.median(src[fonce], axis=0)
                else: src, hole = reconstruire(src, body, hole)
            elif d.get('plein_y'):  # en bas (main sur la cuisse) : reconstruction ; plus haut : prolongement depuis le dos
                bas = hole & (np.arange(H)[:, None] >= d['plein_y'])
                src, bas = reconstruire(src, body, bas)
                src, haut_ = remplir(src, body | bas, hole & ~bas, bord, d.get('cote'))
                hole = bas | haut_
            else: src, hole = remplir(src, body, hole, bord, d.get('cote'))
            if bord is not None:
                yy = np.arange(min(ys), max(ys)); cv2.polylines(src, [np.stack([bord[yy], yy], 1).astype(np.int32)], False, (52, 48, 50), 2)
            pm = body | hole
        if d.get('peau_sous'):  # base du cou, sous la tête : de la peau, pour qu'aucun trou n'apparaisse quand la tête bouge
            (cx_, cy_), rr_ = d['peau_sous']; yy, xx = np.mgrid[0:H, 0:W]
            disq = ((xx - cx_) ** 2 + (yy - cy_) ** 2) <= rr_ ** 2
            pe = disq & brut_peau
            if pe.any():
                src = src.copy(); neuf = disq & ~pm; src[neuf] = np.median(im[pe], axis=0); pm = pm | disq
        for nom, c0, cote in d.get('epaules', []):
            # boule d'épaule : un disque (pris sur l'image d'origine) posé sur la racine du bras ;
            # il tourne à moitié avec le bras, et comme il est rond, l'épaule reste ronde quand le bras se lève
            c0 = C(c0); yy, xx = np.mgrid[0:H, 0:W]; r = rayons.get(c0, 16)
            bleu = (hsv[..., 0] >= 70) & (hsv[..., 0] <= 130) & (s >= 40)
            boule = (((xx - c0[0]) ** 2 + (yy - c0[1]) ** 2) <= (r + 1) ** 2) & corps & ~bleu & (v > 150)
            ecrire(nom, boule, im, c0)
        ecrire(n, pm, src, d['piv'])
    if chaise: ecrire(fichier.split('.')[0] + '_chaise', decor & poly(chaise, H, W), im, (0, 0))
    if bois: ecrire(fichier.split('.')[0] + '_chaise', decor & poly(bois, H, W), im, (0, 0))
    if tapis:
        # le tapis entier : la partie cachée sous le corps est recolorée (elle apparaît quand une jambe se lève)
        tp = poly(tapis, H, W); vis = tp & ~corps & (s < 40) & (v > 170)
        srcT = im.copy(); cache = tp & corps
        srcT[cache] = np.median(im[vis], axis=0)
        bord_t = np.array([tapis[1], tapis[2]], np.int32)
        cv2.polylines(srcT, [bord_t], False, tuple(int(x) for x in np.percentile(im[vis], 25, axis=0)), 1, cv2.LINE_AA)
        ecrire(fichier.split('.')[0] + '_tapis', tp, srcT, (0, 0))
    return res

def mir(p): return [(1022 - x, y) for x, y in p][::-1]
DEBOUT = {
 'f_tete': dict(p=[(448,25),(576,25),(576,168),(542,174),(536,206),(486,206),(480,174),(446,168)], piv=(511,195)),
 'f_buste': dict(p=[(452,182),(570,182),(568,250),(572,330),(577,428),(445,428),(450,330),(454,250)], piv=(511,405), moins=['f_bras_g','f_bras_d','f_avbras_g','f_avbras_d'], bouchons=[(443,222),(579,222)], epaules=[('f_epaule_g',(443,222),'g'),('f_epaule_d',(579,222),'d')]),
 'f_bras_g': dict(p=[(398,188),(452,190),(458,232),(457,300),(454,338),(398,338)], piv=(443,222), peau=1, art=[((428,316),(443,215),25),((443,222),(428,316),15)]),
 'f_avbras_g': dict(p=[(390,298),(460,298),(458,378),(443,390),(443,478),(390,478)], piv=(428,316), peau=1, art=[((428,316),(422,426),25)]),
 'f_cuisse_g': dict(p=[(442,372),(509,372),(509,562),(438,562)], piv=(476,396), art=[((480,548),(476,396),28)]),
 'f_jambe_g': dict(p=[(446,522),(509,522),(509,740),(436,740)], piv=(480,548), art=[((480,548),(486,670),28)]),
 's_tete': dict(p=[(772,35),(935,35),(935,242),(882,242),(870,203),(772,203)], piv=(842,190)),
 's_bras': dict(p=[(834,198),(886,198),(882,342),(832,342)], piv=(857,226), peau=1, art=[((854,332),(857,224),19),((857,226),(854,332),20)]),
 's_avbras': dict(p=[(806,312),(872,312),(868,482),(806,482)], piv=(854,332), peau=1, art=[((854,332),(834,426),19)]),
 's_buste': dict(p=[(776,180),(884,180),(888,250),(898,400),(896,452),(848,452),(830,424),(786,414)], piv=(845,405), art=[((845,398),(845,300),46)], plein_y=396, trous=['s_bras','s_avbras'], cote='droite',
                 dos=[(876,180),(879,240),(875,300),(869,345),(873,380),(886,420),(890,440)]),
 's_cuisse': dict(plein=1, p=[(772,378),(896,378),(892,590),(790,590)], piv=(845,398), trous=['s_avbras'], art=[((842,566),(845,398),30),((845,398),(842,566),46)]),
 's_jambe': dict(p=[(800,536),(886,536),(888,694),(846,694),(841,640),(812,600)], piv=(842,566), art=[((842,566),(846,684),14),((846,684),(842,566),16)]),
 's_pied': dict(p=[(786,706),(812,703),(840,690),(838,668),(884,668),(884,742),(780,742)], piv=(846,684), art=[((846,684),(790,720),16)]),
}
for k in ['bras', 'avbras', 'cuisse', 'jambe']:
    a = DEBOUT['f_%s_g' % k]; DEBOUT['f_%s_d' % k] = dict(p=mir(a['p']), piv=(1022 - a['piv'][0], a['piv'][1]), peau=a.get('peau', 0),
        art=[((1022 - p[0], p[1]), (1022 - t[0], t[1]), R) for p, t, R in a.get('art', [])])
POSTURES = {
 # assise, de profil (regarde à droite)
 'a_tete': dict(p=[(98,168),(218,168),(218,258),(182,262),(172,270),(150,267),(140,263),(135,276),(130,302),(98,302)], piv=(160,268)),
 'a_bras': dict(p=[(128,276),(170,276),(184,318),(182,372),(132,372)], piv=(155,294), peau=1, art=[((160,362),(155,292),17),((155,294),(160,362),18)]),
 'a_avbras': dict(p=[(142,346),(280,346),(280,412),(142,412)], piv=(160,362), peau=1, art=[((160,362),(267,400),17)]),
 'a_buste': dict(plein=1, plein_bleu=1, bas_legging=380, art=[((150,405),(150,300),14)], p=[(128,260),(186,256),(202,290),(208,330),(206,385),(196,412),(118,414),(116,380),(126,300)], piv=(150,405), trous=['a_bras','a_avbras']),
 'a_bassin': dict(plein=1, p=[(114,392),(206,386),(208,446),(114,454)], piv=(152,418), trous=['a_avbras']),
 'a_cuisse': dict(plein=1, p=[(124,392),(300,382),(304,446),(124,452)], piv=(152,418), trous=['a_avbras'], art=[((275,418),(152,418),24)]),
 'a_jambe': dict(p=[(236,394),(306,394),(300,470),(277,498),(274,528),(242,530)], piv=(275,418), art=[((275,418),(270,520),24),((270,520),(275,418),14)]),
 'a_pied': dict(p=[(236,506),(275,506),(275,528),(296,545),(318,550),(336,552),(336,566),(236,566)], piv=(270,520), art=[((270,520),(317,545),14)]),
 # allongée sur le dos (tête à gauche)
 'o_tete': dict(p=[(398,448),(502,448),(508,498),(496,512),(474,548),(398,548)], piv=(495,497)),
 'o_bras': dict(p=[(496,500),(560,504),(572,529),(690,529),(690,552),(496,552)], piv=(515,512), peau=1),
 'o_buste': dict(plein=1, p=[(488,466),(612,466),(618,500),(615,535),(488,535)], piv=(605,512), trous=['o_bras']),
 'o_cuisse': dict(plein=1, p=[(598,488),(643,492),(733,505),(752,508),(752,548),(598,548)], piv=(605,512), trous=['o_bras'], art=[((730,515),(605,512),22),((605,512),(730,515),20)]),
 'o_jambe': dict(p=[(706,503),(733,505),(822,518),(842,518),(842,548),(706,548)], piv=(730,515), art=[((730,515),(830,525),22),((832,522),(730,515),15)]),
 'o_pied': dict(propre=1, p=[(816,519),(828,518),(846,509),(862,494),(870,482),(892,476),(892,505),(879,519),(868,530),(856,548),(816,548)], piv=(832,522), art=[((832,522),(875,495),15)]),
 # à quatre pattes (regarde à gauche)
 'q_tete': dict(sansblanc=1, cheveux_coupes=1, halo=[(984,318),(1085,318),(1085,398),(1000,398),(996,372),(984,360)], cheveux=[(1012,350),(1080,350),(1080,394),(1012,394)], p=[(912,298),(1062,298),(1062,360),(1030,362),(1012,372),(998,382),(985,398),(930,398),(912,360)], piv=(990,380)),
 'q_bras': dict(p=[(950,398),(985,398),(994,378),(1004,364),(1048,364),(1048,388),(1036,566),(950,566)], piv=(995,545), peau=1),
 'q_haut': dict(sansblanc=1, plein=1, plein_bleu=1, peau_sous=((1000,390),15), p=[(1008,372),(1100,362),(1104,448),(1046,448),(1036,420),(1016,392)], piv=(1095,405), trous=['q_bras', 'q_tete'], moins=['q_tete'], haut=[(1000,376),(1020,372),(1050,372),(1092,388),(1112,393)]),
 'q_bas': dict(p=[(1092,360),(1192,372),(1192,445),(1092,452)], piv=(1150,430)),
 'q_cuisse': dict(p=[(1098,428),(1188,428),(1186,548),(1100,548)], piv=(1150,432)),
 'q_jambe': dict(p=[(1100,498),(1312,498),(1312,566),(1100,566)], piv=(1135,540)),
}
def mir2(p): return [(861 - x, y) for x, y in p][::-1]
ASSISE_FACE = {
 'fa_tete': dict(p=[(330,60),(540,60),(540,285),(512,322),(468,322),(464,340),(398,340),(392,300),(330,290)], piv=(431,318)),
 'fa_buste': dict(p=[(342,308),(522,308),(526,400),(522,540),(528,628),(336,628),(340,540),(338,400)], piv=(431,600), moins=['fa_bras_g','fa_bras_d','fa_avbras_g','fa_avbras_d'], retire=[[(290,470),(352,470),(352,640),(290,640)],[(512,470),(575,470),(575,640),(512,640)]], bouchons=[(322,374),(539,374)], epaules=[('fa_epaule_g',(322,374),'g'),('fa_epaule_d',(539,374),'d')]),
 'fa_bras_g': dict(p=[(284,334),(347,338),(345,430),(339,575),(278,585),(270,430)], piv=(322,374), peau=1, art=[((300,556),(322,367),26),((322,374),(300,556),17)]),
 'fa_avbras_g': dict(p=[(268,528),(346,528),(404,640),(408,705),(328,705),(266,600)], piv=(300,556), peau=1, art=[((300,556),(361,667),26)]),
 'fa_jambes': dict(plein=1, p=[(342,590),(522,590),(526,628),(552,646),(568,690),(572,1105),(290,1105),(294,690),(310,646),(338,628)], piv=(431,640), trous=['fa_avbras_g','fa_avbras_d']),
}
for k in ['bras', 'avbras']:
    a = ASSISE_FACE['fa_%s_g' % k]; ASSISE_FACE['fa_%s_d' % k] = dict(p=mir2(a['p']), piv=(861 - a['piv'][0], a['piv'][1]), peau=1,
        art=[((861 - p[0], p[1]), (861 - t[0], t[1]), R) for p, t, R in a.get('art', [])])
P = {}
P.update(decouper('fiche-debout.jpg', DEBOUT))
P.update(decouper('fiche-postures.jpg', POSTURES,
    chaise=[(78,312),(232,312),(232,566),(78,566)],
    tapis=[(362,563),(398,512),(878,520),(900,563)]))
P.update(decouper('fiche-assise-face.jpg', ASSISE_FACE, bois=[(222,690),(640,690),(640,1062),(222,1062)], peau_v=192))
json.dump(P, open(os.path.join(OUT, 'pieces.json'), 'w'), separators=(',', ':'))
print(len(P), 'pièces', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, 'Ko')
