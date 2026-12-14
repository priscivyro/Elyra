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
        if cote == 'droite' and len(right): c = src[y, xs.max() + 1 + right[1:5]].mean(0)
        elif len(left) >= 3: c = src[y, left[-5:-1]].mean(0) if len(left) > 5 else src[y, left[-1]]
        elif len(right): c = src[y, xs.max() + 1 + right[:4]].mean(0)
        else: continue
        src[y, xs] = c
    src = np.where(hole[..., None], cv2.GaussianBlur(src, (15, 15), 0), src)
    return src, hole

def decouper(fichier, pieces, chaise=None, tapis=None, bois=None, peau_v=140):
    im = cv2.imread(os.path.join(ICI, fichier)); H, W = im.shape[:2]
    m, hsv = masque_fond(im)
    s = hsv[..., 1].astype(int); v = hsv[..., 2].astype(int)
    peau = ((hsv[..., 0] <= 25) & (s >= 45) & (v >= peau_v)).astype(np.uint8)
    peau = cv2.dilate(cv2.morphologyEx(peau, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), np.ones((5, 5), np.uint8)) > 0
    decor = np.zeros((H, W), bool)
    if chaise:  # bois clair peu saturé
        decor |= poly(chaise, H, W) & (s < 50) & (v > 95) & m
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
        masks[n] = pm
    res = {}
    def ecrire(n, pm, src, piv):
        a = cv2.GaussianBlur((pm * 255).astype(np.uint8), (3, 3), 0)
        ys, xs = np.where(a > 8); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        cv2.imwrite(os.path.join(OUT, n + '.webp'), np.dstack([src[y0:y1, x0:x1], a[y0:y1, x0:x1]]), [cv2.IMWRITE_WEBP_QUALITY, 92])
        res[n] = dict(x=int(x0), y=int(y0), w=int(x1 - x0), h=int(y1 - y0), px=piv[0], py=piv[1])
    for n, d in pieces.items():
        pm = masks[n]; src = im
        if d.get('trous'):
            hole = np.zeros((H, W), bool)
            for o in d['trous']: hole |= masks[o]
            hole = (cv2.dilate(hole.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0) & poly(d['p'], H, W) & m
            bord = None
            if d.get('dos'):
                ys, xs = zip(*[(y, x) for x, y in d['dos']]); bord = np.interp(np.arange(H), ys, xs)
            body = pm & ~hole
            src, hole = remplir(im, body, hole, bord, d.get('cote'))
            if bord is not None:
                yy = np.arange(min(ys), max(ys)); cv2.polylines(src, [np.stack([bord[yy], yy], 1).astype(np.int32)], False, (52, 48, 50), 2)
            pm = body | hole
        ecrire(n, pm, src, d['piv'])
    if chaise: ecrire(fichier.split('.')[0] + '_chaise', decor & poly(chaise, H, W), im, (0, 0))
    if bois: ecrire(fichier.split('.')[0] + '_chaise', decor & poly(bois, H, W), im, (0, 0))
    if tapis: ecrire(fichier.split('.')[0] + '_tapis', poly(tapis, H, W) & ~corps, im, (0, 0))
    return res

def mir(p): return [(1022 - x, y) for x, y in p][::-1]
DEBOUT = {
 'f_tete': dict(p=[(448,25),(576,25),(576,168),(542,174),(536,206),(486,206),(480,174),(446,168)], piv=(511,195)),
 'f_buste': dict(p=[(452,182),(570,182),(568,250),(572,330),(577,428),(445,428),(450,330),(454,250)], piv=(511,405)),
 'f_bras_g': dict(p=[(398,188),(452,190),(458,232),(457,300),(454,338),(398,338)], piv=(443,215), peau=1),
 'f_avbras_g': dict(p=[(390,298),(460,298),(458,378),(443,390),(443,478),(390,478)], piv=(428,314), peau=1),
 'f_cuisse_g': dict(p=[(442,372),(509,372),(509,562),(438,562)], piv=(476,396)),
 'f_jambe_g': dict(p=[(446,538),(509,538),(509,740),(436,740)], piv=(480,548)),
 's_tete': dict(p=[(772,35),(935,35),(935,242),(882,242),(870,203),(772,203)], piv=(842,190)),
 's_bras': dict(p=[(834,198),(886,198),(882,342),(832,342)], piv=(857,224), peau=1),
 's_avbras': dict(p=[(806,312),(872,312),(868,482),(806,482)], piv=(854,332), peau=1),
 's_buste': dict(p=[(776,180),(884,180),(888,250),(898,400),(892,432),(786,432)], piv=(845,405), trous=['s_bras','s_avbras'],
                 dos=[(876,180),(879,240),(875,300),(869,345),(873,380),(886,420),(890,440)]),
 's_cuisse': dict(p=[(772,378),(896,378),(892,572),(790,572)], piv=(845,398), trous=['s_avbras']),
 's_jambe': dict(p=[(790,548),(884,548),(888,692),(790,692)], piv=(842,566)),
 's_pied': dict(p=[(752,676),(890,676),(892,742),(752,742)], piv=(846,684)),
}
for k in ['bras', 'avbras', 'cuisse', 'jambe']:
    a = DEBOUT['f_%s_g' % k]; DEBOUT['f_%s_d' % k] = dict(p=mir(a['p']), piv=(1022 - a['piv'][0], a['piv'][1]), peau=a.get('peau', 0))
POSTURES = {
 # assise, de profil (regarde à droite)
 'a_tete': dict(p=[(98,168),(218,168),(218,258),(180,262),(176,284),(142,284),(134,302),(98,302)], piv=(160,268)),
 'a_bras': dict(p=[(138,276),(184,276),(182,372),(140,372)], piv=(155,292), peau=1),
 'a_avbras': dict(p=[(142,346),(280,346),(280,412),(142,412)], piv=(160,362), peau=1),
 'a_buste': dict(p=[(128,260),(186,256),(202,290),(208,330),(208,385),(205,412),(118,414),(116,380),(126,300)], piv=(150,405), trous=['a_bras','a_avbras']),
 'a_bassin': dict(p=[(114,392),(206,386),(208,446),(114,454)], piv=(152,418), trous=['a_avbras']),
 'a_cuisse': dict(p=[(124,392),(292,382),(298,446),(124,452)], piv=(152,418), trous=['a_avbras']),
 'a_jambe': dict(p=[(240,404),(304,404),(300,526),(244,526)], piv=(275,418)),
 'a_pied': dict(p=[(236,512),(336,512),(336,560),(236,560)], piv=(270,520)),
 # allongée sur le dos (tête à gauche)
 'o_tete': dict(p=[(398,448),(502,448),(508,498),(496,512),(474,548),(398,548)], piv=(495,497)),
 'o_bras': dict(p=[(500,506),(690,512),(690,552),(500,552)], piv=(515,512), peau=1),
 'o_buste': dict(p=[(488,466),(612,466),(618,500),(615,535),(488,535)], piv=(605,512), trous=['o_bras']),
 'o_cuisse': dict(p=[(598,486),(738,486),(738,548),(598,548)], piv=(605,512), trous=['o_bras']),
 'o_jambe': dict(p=[(722,484),(838,484),(838,548),(722,548)], piv=(730,515)),
 'o_pied': dict(p=[(824,470),(892,470),(892,548),(824,548)], piv=(832,522)),
 # à quatre pattes (regarde à gauche)
 'q_tete': dict(p=[(912,298),(1062,298),(1062,368),(1030,372),(1005,386),(992,404),(930,396),(912,360)], piv=(990,380)),
 'q_bras': dict(p=[(950,388),(1040,388),(1036,566),(950,566)], piv=(995,545), peau=1),
 'q_haut': dict(p=[(985,366),(1100,362),(1104,448),(985,448)], piv=(1095,405), trous=['q_bras'], cote='droite'),
 'q_bas': dict(p=[(1092,360),(1192,372),(1192,445),(1092,452)], piv=(1150,430)),
 'q_cuisse': dict(p=[(1098,428),(1188,428),(1186,548),(1100,548)], piv=(1150,432)),
 'q_jambe': dict(p=[(1100,498),(1312,498),(1312,566),(1100,566)], piv=(1135,540)),
}
def mir2(p): return [(861 - x, y) for x, y in p][::-1]
ASSISE_FACE = {
 'fa_tete': dict(p=[(330,60),(540,60),(540,285),(512,322),(468,322),(464,340),(398,340),(392,300),(330,290)], piv=(431,318)),
 'fa_buste': dict(p=[(342,308),(522,308),(526,400),(522,540),(528,628),(336,628),(340,540),(338,400)], piv=(431,600)),
 'fa_bras_g': dict(p=[(284,334),(347,338),(345,430),(339,560),(278,570),(270,430)], piv=(322,367), peau=1),
 'fa_avbras_g': dict(p=[(268,528),(346,528),(404,640),(408,705),(328,705),(266,600)], piv=(300,556), peau=1),
 'fa_jambes': dict(p=[(298,590),(564,590),(572,1105),(290,1105)], piv=(431,640), trous=['fa_avbras_g','fa_avbras_d']),
}
for k in ['bras', 'avbras']:
    a = ASSISE_FACE['fa_%s_g' % k]; ASSISE_FACE['fa_%s_d' % k] = dict(p=mir2(a['p']), piv=(861 - a['piv'][0], a['piv'][1]), peau=1)
P = {}
P.update(decouper('fiche-debout.jpg', DEBOUT))
P.update(decouper('fiche-postures.jpg', POSTURES,
    chaise=[(78,312),(232,312),(232,566),(78,566)],
    tapis=[(362,563),(398,512),(878,520),(900,563)]))
P.update(decouper('fiche-assise-face.jpg', ASSISE_FACE, bois=[(222,440),(640,440),(640,1062),(222,1062)], peau_v=192))
json.dump(P, open(os.path.join(OUT, 'pieces.json'), 'w'), separators=(',', ':'))
print(len(P), 'pièces', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, 'Ko')
