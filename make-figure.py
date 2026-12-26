from PIL import Image, ImageFilter
import numpy as np
from scipy import ndimage as ndi

im = Image.open('assets/img/hero-art.jpg').convert('RGB')
W, H = im.size
arr = np.asarray(im).astype(np.float32)
L = arr.mean(axis=2)

x0, y0, x1, y1 = 1180, 420, 1620, 840
sub = L[y0:y1, x0:x1]

# smooth away grain, then threshold the silhouette
s = ndi.gaussian_filter(sub, 2.0)
m = s < 26
m = ndi.binary_closing(m, structure=np.ones((5, 5)), iterations=2)
m = ndi.binary_fill_holes(m)

lab, n = ndi.label(m)
sizes = ndi.sum(m, lab, range(1, n + 1))
keep = np.zeros_like(m)
for i, sz in enumerate(sizes, start=1):
    if sz > 2000:
        keep |= (lab == i)
m = keep
m = ndi.binary_dilation(m, structure=np.ones((7, 7)), iterations=2)
print('figure px', int(m.sum()), 'components kept', int((sizes > 2000).sum()))

mask_sub = ndi.gaussian_filter(m.astype(np.float32), 4.0)
mask = np.zeros((H, W), np.float32)
mask[y0:y1, x0:x1] = np.clip(mask_sub * 1.15, 0, 1)

# figure layer: original pixels, alpha = mask
fig = np.dstack([arr, (mask * 255)]).astype(np.uint8)
Image.fromarray(fig, 'RGBA').save('assets/img/hero-figure.png', optimize=True)

# plate: coarse-to-fine diffusion fill behind the figure
scale = 8
h2, w2 = H // scale, W // scale
small = np.asarray(Image.fromarray(arr.astype(np.uint8)).resize((w2, h2), Image.BOX)).astype(np.float32)
msk_s = np.asarray(Image.fromarray((mask * 255).astype(np.uint8)).resize((w2, h2), Image.BOX)).astype(np.float32) / 255.0
known = msk_s < 0.25

filled = small.copy()
filled[~known] = small[known].mean(axis=0)
for _ in range(600):
    up = np.roll(filled, 1, 0); dn = np.roll(filled, -1, 0)
    lf = np.roll(filled, 1, 1); rt = np.roll(filled, -1, 1)
    avg = (up + dn + lf + rt) / 4.0
    filled = np.where(known[..., None], small, avg)

big = np.asarray(Image.fromarray(np.clip(filled, 0, 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)).astype(np.float32)

rng = np.random.default_rng(7)
big = big + rng.normal(0, 7.0, (H, W, 1)).astype(np.float32) * mask[..., None]

out = arr * (1 - mask[..., None]) + big * mask[..., None]
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save('assets/img/hero-plate.jpg', quality=93)
print('done')
