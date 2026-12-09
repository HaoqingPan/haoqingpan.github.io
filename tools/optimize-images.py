"""Generate web previews without modifying original artwork.
Run from the repository root: python -m pip install Pillow && python tools/optimize-images.py
"""
from pathlib import Path
import json, re
from PIL import Image, ImageOps
root = Path(__file__).resolve().parents[1]
data = (root / 'data.js').read_text(encoding='utf-8')
# Include referenced covers, gallery images and existing video posters.
refs = set(re.findall(r'["']([^"'\n]+\.(?:jpg|jpeg|png|webp|mp4))["']', data, re.I))
refs = {re.sub(r'\.mp4$', '.jpg', p, flags=re.I) for p in refs}
out = root / 'optimized'
out.mkdir(exist_ok=True)
manifest = {}
before = after_thumb = after_detail = 0
for name in sorted(refs):
    source = root / name
    if not source.is_file() or source.suffix.lower() not in ('.jpg','.jpeg','.png','.webp'):
        continue
    size = source.stat().st_size
    before += size
    with Image.open(source) as original:
        img = ImageOps.exif_transpose(original)
        if img.mode not in ('RGB','RGBA'):
            img = img.convert('RGB')
        record = {'w':img.width,'h':img.height}
        for kind, limit, quality in [('thumb',640,76),('detail',1600,84)]:
            resized = img.copy()
            resized.thumbnail((limit,limit),Image.Resampling.LANCZOS)
            filename = f'{source.stem}-{kind}.webp'
            dest = out / filename
            resized.save(dest,format='WEBP',quality=quality,method=6)
            if dest.stat().st_size < size:
                record[kind] = 'optimized/' + filename
                final_size = dest.stat().st_size
            else:
                dest.unlink()
                final_size = size
            if kind == 'thumb':
                after_thumb += final_size
            else:
                after_detail += final_size
        manifest[name] = record
app_path = root / 'app.js'
app = app_path.read_text(encoding='utf-8')
app, count = re.subn(r'(?m)^  var IMAGE_VARIANTS = .*;$',lambda _: '  var IMAGE_VARIANTS = ' + json.dumps(manifest,ensure_ascii=False,separators=(',',':')) + ';',app,count=1)
if count != 1:
    raise RuntimeError('Expected one image manifest marker')
app_path.write_text(app,encoding='utf-8')
css = (root/'style.css').read_text(encoding='utf-8')
for name in ('index.html','portfolio-v022.html'):
    path = root / name
    html = path.read_text(encoding='utf-8')
    matches = list(re.finditer(r'<script(?:\s[^>]*)?>[\s\S]*?</script>', html, re.I))
    if len(matches) != 2 or 'window.PROJECTS' not in matches[0][0] or 'renderGameGrid' not in matches[1][0]:
        raise RuntimeError('Unexpected page script layout')
    html = html[:matches[1].start()] + '<script>\n' + app + '\n</script>' + html[matches[1].end():]
    matches = list(re.finditer(r'<script(?:\s[^>]*)?>[\s\S]*?</script>',html,re.I))
    html = html[:matches[0].start()] + '<script>\n' + data + '\n</script>' + html[matches[0].end():]
    html = re.sub(r'<style>[\s\S]*?</style>',lambda _: '<style>\n'+css+'\n</style>',html,count=1)
    path.write_text(html,encoding='utf-8')
print(f'{len(manifest)} source images; originals {before:,} bytes; thumbnails {after_thumb:,} bytes; detail variants {after_detail:,} bytes')
