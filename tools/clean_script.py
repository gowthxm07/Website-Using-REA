import re

with open('d:/Marriage/extracted/script_4.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace any base64 string longer than 100 chars with [BASE64_IMAGE_DATA_TRUNCATED]
cleaned_text = re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{100,}', 'data:image/jpeg;base64,[BASE64_IMAGE_DATA_TRUNCATED]', text)

with open('d:/Marriage/extracted/script_4_clean.js', 'w', encoding='utf-8') as f:
    f.write(cleaned_text)

print(f"Cleaned script written. Length: {len(cleaned_text)} chars, lines: {cleaned_text.count(chr(10))}")
