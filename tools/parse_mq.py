import re

with open('d:/Marriage/extracted/style_0.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Extract all media queries cleanly
mq_matches = re.finditer(r'@media\s*([^{]+)\s*\{', css)
mq_list = []
for m in mq_matches:
    mq_text = m.group(1).strip()
    mq_list.append(mq_text)

print(f"Total media queries found: {len(mq_list)}")
for mq in set(mq_list):
    print(f"  - {mq}")
