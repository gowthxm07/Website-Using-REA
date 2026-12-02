import re
import json

with open('d:/Marriage/extracted/script_4.js', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Functions
funcs = re.findall(r'function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)', text)
print(f"Total functions: {len(funcs)}")
for name, args in funcs:
    print(f"  - {name}({args})")

# 2. WEDDING_EVENT
m = re.search(r'const WEDDING_EVENT = (\{.*?\n    \};)', text, re.DOTALL)
if m:
    event_str = re.sub(r'"data:image/[^;]+;base64,[^"]+"', '"[BASE64_IMAGE_DATA]"', m.group(1))
    print("\n=== WEDDING_EVENT CONFIG ===")
    print(event_str)

# 3. AddEventListener calls
listeners = re.findall(r'([a-zA-Z0-9_$.]+)\.addEventListener\(\s*[\'"]([^\'"]+)[\'"]\s*,\s*([^,\)]+)', text)
print(f"\n=== EVENT LISTENERS ({len(listeners)}) ===")
for target, ev, handler in listeners:
    print(f"  {target}.addEventListener('{ev}', {handler.strip()})")

# 4. GSAP calls
gsap_calls = re.findall(r'gsap\.(to|from|fromTo|timeline|set)\((.*?)\);', text, re.DOTALL)
print(f"\n=== GSAP CALLS ({len(gsap_calls)}) ===")
for method, args in gsap_calls[:15]:
    first_line = args.strip().split('\n')[0]
    print(f"  gsap.{method}({first_line}...)")
