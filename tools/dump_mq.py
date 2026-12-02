with open('d:/Marriage/extracted/style_0.css', 'r', encoding='utf-8') as f:
    css = f.read()

def extract_blocks(text):
    i = 0
    n = len(text)
    blocks = []
    while i < n:
        if text[i:i+6] == '@media':
            start = i
            brace_idx = text.find('{', start)
            header = text[start:brace_idx].strip()
            depth = 1
            cur = brace_idx + 1
            while cur < n and depth > 0:
                if text[cur] == '{':
                    depth += 1
                elif text[cur] == '}':
                    depth -= 1
                cur += 1
            body = text[brace_idx+1:cur-1]
            blocks.append((header, body))
            i = cur
        else:
            i += 1
    return blocks

blocks = extract_blocks(css)
print(f"Extracted {len(blocks)} media blocks:")
for header, body in blocks:
    print(f"\n==================== {header} ====================")
    lines = [line.strip() for line in body.splitlines() if line.strip()]
    print(f"Lines count: {len(lines)}")
    print("\n".join(lines[:20]))
    if len(lines) > 20:
        print(f"... [{len(lines)-20} more lines]")
