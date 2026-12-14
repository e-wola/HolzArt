# Converts ChatGPT originals (src/photos-original) to web images in site/img. Run: python docs/prep_photos.py
import os, glob, json
from PIL import Image
S, O = 'src/photos-original', 'site/img'
dims = {}
for f in sorted(glob.glob(S + '/ha-*.png')):
    n = os.path.basename(f)[3:-4]
    im = Image.open(f).convert('RGB')
    w, h = im.size
    wide = w / h > 1.6
    dims[n] = [w, h, 'wide' if wide else 'std']
    widths = [1600, 1280, 720] if wide else [1100, 640]
    for tw in widths:
        if tw > w: tw = w
        im.resize((tw, round(h * tw / w)), Image.LANCZOS).save(f'{O}/{n}-{tw}.webp', 'WEBP', quality=78, method=6)
    print(n, im.size)
json.dump(dims, open('src/photo-dims.json', 'w'), indent=1)
