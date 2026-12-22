# Hero 2026-12-22 : photo d'origine (« Hero Image.jpg »), NON retournee, modele a droite, aucun fondu sur le modele.
# Ordinateur : la photo entiere (bras compris) ; a gauche le fond de la photo continue (couleur de fond de chaque ligne,
# prise juste a gauche du coude) avec un fondu tres large sur le fond nu seulement : aucune transition visible.
# Telephone/tablette : recadrage vertical serre sur les bijoux (bagues, creole, colliers), sans retouche.
# Usage : python hero-2026-12-22.py "Hero Image.jpg" <sortie sans extension>
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, out = sys.argv[1], sys.argv[2]
pil = Image.open(src).convert('RGB')
im = np.asarray(pil).astype(np.float32)
X1, Y1, E, BL = 2480, 1150, 150, 620     # bord droit, bas du cadrage, prolongement a gauche, largeur du fondu (fond nu)
ph = im[:Y1, :X1]
T = nd.gaussian_filter1d(im[:Y1, 560:640].mean(1), 20, axis=0)
W = E + X1
c = np.repeat(T[:, None, :], W, axis=1)
a = np.clip(np.arange(X1) / BL, 0, 1); a = (a * a * (3 - 2 * a))[None, :, None]
c[:, E:] = ph * a + T[:, None, :] * (1 - a)
img = Image.fromarray(np.clip(c, 0, 255).astype(np.uint8))
for w in (2400, 1600, 1000):
    img.resize((w, round(Y1 * w / W)), Image.LANCZOS).save(f'{out}-{w}.webp', 'WEBP', quality=84, method=6)
m = pil.crop((1380, 0, 2420, 1512))      # 1040 x 1512 : main + bagues, visage, creole, colliers, robe
for w in (1040, 720):
    m.resize((w, round(1512 * w / 1040)), Image.LANCZOS).save(f'{out}-m-{w}.webp', 'WEBP', quality=82, method=6)
print('ordinateur', img.size, 'telephone', m.size)
