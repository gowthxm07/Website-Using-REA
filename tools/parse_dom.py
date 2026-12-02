from bs4 import BeautifulSoup
import re

with open('d:/Marriage/reference_site_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

soup = BeautifulSoup(html, 'html.parser')

print("=== TITLE & META ===")
print("Title:", soup.title.string if soup.title else None)
for meta in soup.find_all('meta'):
    print(meta.attrs)

print("\n=== HEADER & NAV ===")
header = soup.find('header')
if header:
    print("Header class:", header.get('class'))
    links = header.find_all('a')
    for a in links:
        print(f"  Nav link: '{a.text.strip()}' -> {a.get('href')}")

print("\n=== SECTIONS ===")
sections = soup.find_all(['section', 'div'], id=re.compile(r'^scene-'))
for s in sections:
    print(f"\n--- Section #{s.get('id')} (tag: {s.name}, class: {s.get('class')}) ---")
    headings = s.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
    for h in headings:
        print(f"  {h.name}: {h.text.strip()[:80]}")
    images = s.find_all('img')
    for img in images:
        src = img.get('src', '')
        src_preview = src[:50] + '...' if len(src) > 50 else src
        print(f"  img: alt='{img.get('alt')}' src='{src_preview}' class='{img.get('class')}'")
    buttons = s.find_all('button')
    for b in buttons:
        print(f"  button: '{b.text.strip()}' class='{b.get('class')}' id='{b.get('id')}'")
    links = s.find_all('a')
    for a in links:
        print(f"  a: '{a.text.strip()}' href='{a.get('href')}' class='{a.get('class')}'")
