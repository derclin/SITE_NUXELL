import re

file_path = r'c:\Users\derclin\Desktop\vvvvv\SITE CONSTRUCTION\template-pages\changelog.html'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# We need to find the HTML structure surrounding these texts to remove them cleanly.
# The user wants to remove:
# 1. "Initial release of Ganify Webflow Template."
# 2. "Global style guide for Figma - OK"
# 3. "Global style for Webflow - OK"

# Let's inspect the context first.
matches = re.findall(r'(<[^>]*>[^<]*(?:Initial release|Global style)[^<]*<[^>]*>)', content)
print("Found matches:")
for m in matches:
    print(m)
