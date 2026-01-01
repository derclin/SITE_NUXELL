import re

file_path = r'c:\Users\derclin\Desktop\vvvvv\SITE CONSTRUCTION\template-pages\changelog.html'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Patterns to remove
patterns = [
    r'<p class="changelog-details">Initial release of Ganify Webflow Template\.</p>',
    r'<p class="changelog-details">Global style guide for Figma - OK</p>',
    r'<p class="changelog-details">Global style for Webflow - OK</p>',
    # Also handle the case where there might be newlines or extra spaces
    r'<p class="changelog-details">\s*Initial release of Ganify Webflow Template\.\s*</p>',
    r'<p class="changelog-details">\s*Global style guide for Figma - OK\s*</p>',
    r'<p class="changelog-details">\s*Global style for Webflow - OK\s*</p>'
]

new_content = content
for p in patterns:
    new_content = re.sub(p, '', new_content)

if new_content != content:
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Content updated successfully.")
else:
    print("No changes made. Patterns might not match exactly.")
