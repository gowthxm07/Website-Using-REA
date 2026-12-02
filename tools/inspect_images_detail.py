import os
import re
from PIL import Image

with open('d:/Marriage/reference_site_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

asset_dir = 'd:/Marriage/extracted/assets'
files = sorted(os.listdir(asset_dir))

for f in files:
    path = os.path.join(asset_dir, f)
    with Image.open(path) as im:
        w, h = im.size
        ar = w / h
        sz = os.path.getsize(path)
        print(f"{f}: format={im.format}, size={w}x{h}, aspect_ratio={ar:.3f} (~{round(w/h, 2)}:1), bytes={sz}")

# Now find where each base64 string appears in html
print("\n=== USAGE CONTEXT IN HTML ===")
# Find all img tags and style attributes
img_tags = re.findall(r'<img\s+[^>]*src=["\'](data:image/[^"\']+)["\'][^>]*>', html)
for idx, tag in enumerate(img_tags):
    # match against asset bytes
    m_alt = re.search(r'alt=["\']([^"\']*)["\']', tag)
    alt = m_alt.group(1) if m_alt else 'NO_ALT'
    m_class = re.search(r'class=["\']([^"\']*)["\']', tag)
    cls = m_class.group(1) if m_class else 'NO_CLASS'
    m_id = re.search(r'id=["\']([^"\']*)["\']', tag)
    eid = m_id.group(1) if m_id else 'NO_ID'
    print(f"Img tag {idx}: id='{eid}', class='{cls}', alt='{alt}', src_len={len(tag)}")
