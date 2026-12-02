import re
import os
import base64
from io import BytesIO

os.makedirs('d:/Marriage/extracted/assets', exist_ok=True)

with open('d:/Marriage/reference_site_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Find all base64 data URIs in HTML
data_uris = re.findall(r'data:image/([a-zA-Z+]+);base64,([A-Za-z0-9+/=]+)', html)
print(f"Total base64 data URIs in HTML: {len(data_uris)}")

for idx, (fmt, b64_str) in enumerate(data_uris):
    try:
        raw_bytes = base64.b64decode(b64_str)
        ext = 'jpg' if fmt.lower() in ['jpeg', 'jpg'] else ('png' if fmt.lower() == 'png' else fmt)
        filename = f"d:/Marriage/extracted/assets/asset_{idx:02d}.{ext}"
        with open(filename, 'wb') as img_f:
            img_f.write(raw_bytes)
        print(f"Saved asset_{idx:02d}.{ext}: {len(raw_bytes)} bytes")
    except Exception as e:
        print(f"Error saving asset {idx}: {e}")

# 2. Check external video asset
print("\n=== EXTERNAL MEDIA ===")
videos = re.findall(r'<source\s+[^>]*src=["\']([^"\']+)["\']', html)
for v in videos:
    print(f"Video source: {v}")
