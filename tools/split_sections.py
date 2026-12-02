import re
import os

with open('d:/Marriage/reference_site_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

os.makedirs('d:/Marriage/extracted/sections', exist_ok=True)

# Split sections
section_ids = [
    'scene-opening',
    'scene-message',
    'scene-couple',
    'scene-announcement',
    'scene-datetime',
    'scene-venue',
    'scene-family',
    'scene-closing'
]

# Clean base64 strings so files are human-readable
clean_html = re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{100,}', 'data:image/jpeg;base64,[BASE64_IMAGE_DATA_TRUNCATED]', html)

for i, sid in enumerate(section_ids):
    pattern = rf'(<section\s+[^>]*id=["\']{sid}["\'][^>]*>.*?</section>)'
    m = re.search(pattern, clean_html, re.DOTALL)
    if m:
        sec_content = m.group(1)
        filename = f"d:/Marriage/extracted/sections/{i+1:02d}_{sid}.html"
        with open(filename, 'w', encoding='utf-8') as sf:
            sf.write(sec_content)
        print(f"Saved {filename} ({len(sec_content)} chars)")
    else:
        print(f"Could not find section {sid}")
