import re

with open('d:/Marriage/reference_site_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

svgs = re.findall(r'(<svg[^>]*>.*?</svg>)', html, re.DOTALL)
print(f"Total inline SVGs: {len(svgs)}")

for i, svg in enumerate(svgs):
    # extract attributes
    m_open = re.match(r'<svg([^>]*)>', svg)
    attrs = m_open.group(1).strip() if m_open else ''
    m_class = re.search(r'class=["\']([^"\']*)["\']', attrs)
    cls = m_class.group(1) if m_class else 'NO_CLASS'
    m_vb = re.search(r'viewBox=["\']([^"\']*)["\']', attrs)
    vb = m_vb.group(1) if m_vb else 'NO_VIEWBOX'
    m_id = re.search(r'id=["\']([^"\']*)["\']', attrs)
    sid = m_id.group(1) if m_id else 'NO_ID'
    print(f"SVG {i}: class='{cls}', id='{sid}', viewBox='{vb}', len={len(svg)}")
