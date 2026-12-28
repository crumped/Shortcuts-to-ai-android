"""Puts the reference and the drawing side by side under the same numbered grid.

python3 compare.py REFERENCE DRAWING OUT X0 Y0 X1 Y1 [--ref X,Y] [--at X,Y] [--scale S] [--zoom K] [--lift]

DRAWING  drawing.png from check.js, one image pixel per art pixel
X0..Y1   the area to compare, in art pixels
--ref    a point in the reference picture, and --at the same point in the drawing
--scale  art pixels per reference pixel
--lift   brightens both, to see folds in dark clothes
Defaults fit the first avatar's reference picture.
"""
import argparse
from PIL import Image, ImageDraw
a = argparse.ArgumentParser()
for n in ('reference', 'drawing', 'out'): a.add_argument(n)
for n in ('x0', 'y0', 'x1', 'y1'): a.add_argument(n, type=int)
pair = lambda s: tuple(float(v) for v in s.split(','))
a.add_argument('--ref', type=pair, default=(517, 736)); a.add_argument('--at', type=pair, default=(100, 16))
a.add_argument('--scale', type=float, default=.359); a.add_argument('--zoom', type=int, default=10); a.add_argument('--lift', action='store_true')
o = a.parse_args(); k = o.zoom; size = ((o.x1-o.x0)*k, (o.y1-o.y0)*k)
to = lambda x, y: (round(o.ref[0]+(x-o.at[0])/o.scale), round(o.ref[1]+(y-o.at[1])/o.scale))
ref = Image.open(o.reference).convert('RGB').crop(to(o.x0, o.y0)+to(o.x1, o.y1)).resize(size, 0)
own = Image.open(o.drawing).convert('RGB').crop((o.x0, o.y0, o.x1, o.y1)).resize(size, 0)
sheet = Image.new('RGB', (size[0]*2+20, size[1]))
for i, p in enumerate((ref, own)):
    if o.lift: p = p.point(lambda v: int((v/255)**.6*255))
    d = ImageDraw.Draw(p)
    for x in range(-(-o.x0//5)*5, o.x1, 5): d.line([((x-o.x0)*k, 0), ((x-o.x0)*k, size[1])], fill=(0, 150, 150)); d.text(((x-o.x0)*k+2, 2), str(x), fill=(255, 255, 0))
    for y in range(-(-o.y0//5)*5, o.y1, 5): d.line([(0, (y-o.y0)*k), (size[0], (y-o.y0)*k)], fill=(0, 150, 150)); d.text((2, (y-o.y0)*k+1), str(y), fill=(255, 255, 0))
    sheet.paste(p, (i*(size[0]+20), 0))
sheet.save(o.out)
