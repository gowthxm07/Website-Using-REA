import re

with open('d:/Marriage/reference_site_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Meta and title
title_m = re.search(r'<title>(.*?)</title>', html, re.DOTALL)
print("Title:", title_m.group(1).strip() if title_m else "N/A")

metas = re.findall(r'<meta\s+([^>]+)>', html)
print("\n=== METAS ===")
for m in metas:
    print(f"  <meta {m.strip()}>")

# Header and Navigation
header_m = re.search(r'<header[^>]*>(.*?)</header>', html, re.DOTALL)
if header_m:
    print("\n=== HEADER NAV LINKS ===")
    nav_links = re.findall(r'<a\s+[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', header_m.group(1), re.DOTALL)
    for href, text in nav_links:
        clean_text = re.sub(r'<[^>]+>', '', text).strip()
        print(f"  Link: '{clean_text}' -> {href}")

# Sections
section_tags = re.findall(r'<(section|div)\s+[^>]*id=["\'](scene-[^"\']+)["\'][^>]*>', html)
print(f"\n=== SCENE SECTIONS ({len(section_tags)}) ===")
for tag, sid in section_tags:
    print(f"  <{tag} id='{sid}'>")
