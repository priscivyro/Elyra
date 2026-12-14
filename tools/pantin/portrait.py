"""Portrait d'ELYRA (tête et épaules) découpé dans la fiche assise de face, sur fond lavande. → www/personnage-elyra.jpg
Aussi : la main posée sur le genou (schéma EFT, point karaté) → www/personnage-main.jpg"""
import cv2, numpy as np, os
ICI = os.path.dirname(os.path.abspath(__file__))
im = cv2.imread(os.path.join(ICI, 'fiche-assise-face.jpg'))
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); s = hsv[..., 1].astype(int); v = hsv[..., 2].astype(int)
fg = ((v < 228) | (s > 30)).astype(np.uint8)
fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
cnts, _ = cv2.findContours(fg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
m = np.zeros_like(fg); cv2.drawContours(m, [max(cnts, key=cv2.contourArea)], -1, 255, -1)
a = cv2.GaussianBlur(m, (5, 5), 0).astype(np.float32)[..., None] / 255
x0, y0, S = 231, 46, 400
fond = np.zeros_like(im); fond[:] = (246, 232, 238)  # lavande poudrée (BGR)
# léger dégradé
g = np.linspace(0, 1, im.shape[0])[:, None, None]; fond = (fond * (1 - .06 * g)).astype(np.uint8)
out = (im * a + fond * (1 - a)).astype(np.uint8)[y0:y0 + S, x0:x0 + S]
out = cv2.resize(out, (512, 512), interpolation=cv2.INTER_AREA)
cv2.imwrite(os.path.join(ICI, '..', '..', 'www', 'personnage-elyra.jpg'), out, [cv2.IMWRITE_JPEG_QUALITY, 88])
g2 = out.copy()
for i in range(0, 512, 32): cv2.line(g2, (i, 0), (i, 511), (0, 0, 255) if i % 128 == 0 else (200, 200, 255), 1); cv2.line(g2, (0, i), (511, i), (0, 0, 255) if i % 128 == 0 else (200, 200, 255), 1)
cv2.imwrite('/tmp/portrait_grille.png', g2)

cv2.imwrite(os.path.join(ICI, '..', '..', 'www', 'personnage-main.jpg'), cv2.resize(im[600:720, 300:420], (240, 240), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 86])
