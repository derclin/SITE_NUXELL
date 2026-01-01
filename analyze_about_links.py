import re
import os

file_path = r'c:\Users\derclin\Desktop\vvvvv\SITE CONSTRUCTION\inner-pages\about.html'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Find all hrefs
matches = re.findall(r'href="([^"]*)"', content)
print(f"Found {len(matches)} links.")
for m in matches:
    if "about" in m or ".html" in m:
        print(f"Link: {m}")
