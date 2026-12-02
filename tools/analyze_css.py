import re

with open('d:/Marriage/extracted/style_0.css', 'r', encoding='utf-8') as f:
    css = f.read()

# 1. Media queries
media_queries = re.findall(r'@media[^{]+\{', css)
print("=== MEDIA QUERIES ===")
for mq in set(media_queries):
    print(" ", mq.strip())

# 2. Keyframes
keyframes = re.findall(r'@keyframes\s+([a-zA-Z0-9_-]+)', css)
print(f"\n=== KEYFRAMES ({len(keyframes)}) ===")
for kf in set(keyframes):
    print(" ", kf)

# 3. Font face
font_faces = re.findall(r'@font-face\s*\{([^}]+)\}', css)
print(f"\n=== FONT FACES ({len(font_faces)}) ===")

# 4. Breakpoint specific rules
print("\n=== CSS LENGTH & SELECTORS ===")
print(f"Total CSS length: {len(css)} chars")
selectors = re.findall(r'([^{}]+)\{', css)
print(f"Total rule blocks: {len(selectors)}")
