import re

with open('d:/Marriage/reference_site_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

clean_html = re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{100,}', 'data:image/jpeg;base64,[BASE64_IMAGE_DATA_TRUNCATED]', html)

components = [
    ('kv-intro', r'(<div\s+[^>]*id=["\']kv-intro["\'][^>]*>.*?</div>\s*</div>)'),
    ('kv-film', r'(<div\s+[^>]*id=["\']kv-film["\'][^>]*>.*?</div>)'),
    ('site-header', r'(<header[^>]*>.*?</header>)'),
    ('mobile-nav-drawer', r'(<aside\s+[^>]*id=["\']mobile-nav-drawer["\'][^>]*>.*?</aside>)'),
    ('guest-personal-banner', r'(<div\s+[^>]*id=["\']guest-personal-banner["\'][^>]*>.*?</div>)'),
    ('portrait-lightbox-modal', r'(<div\s+[^>]*id=["\']portrait-lightbox-modal["\'][^>]*>.*?</div>\s*</div>)'),
    ('luxury-toast', r'(<div\s+[^>]*id=["\']luxury-toast["\'][^>]*>.*?</div>)'),
    ('scroll-progress-bar', r'(<div\s+[^>]*id=["\']scroll-progress-bar["\'][^>]*>.*?</div>)'),
    ('grain-overlay', r'(<div\s+[^>]*class=["\'][^"\']*grain-overlay[^"\']*["\'][^>]*>.*?</div>)')
]

for name, pattern in components:
    m = re.search(pattern, clean_html, re.DOTALL)
    if m:
        comp_str = m.group(1)
        filename = f"d:/Marriage/extracted/{name}.html"
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(comp_str)
        print(f"Found component: {name} ({len(comp_str)} chars)")
    else:
        print(f"Component not matched by regex: {name}")
