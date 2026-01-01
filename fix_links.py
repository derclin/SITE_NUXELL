import os
import re

root_dir = r'c:\Users\derclin\Desktop\vvvvv\SITE CONSTRUCTION'
subdirs = ['inner-pages', 'blog', 'product', 'template-pages']

# Files in these directories need ../ prefix for css, js, images
# Files in root need no prefix (just css, js, images)

def fix_links(file_path, is_subdir):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Define prefixes
    # If file is in subdir, we need ../
    # If file is in root, we need ./ or just name
    
    # However, the current state seems to be:
    # Subdir files have "css/..." instead of "../css/..."
    # Root files have "css/..." which is correct.
    
    # We need a robust regex.
    # Pattern: (href|src)="([^"]*)"
    
    def replace_path(match):
        attr = match.group(1)
        path = match.group(2)
        
        # Identify if it's a link to our assets
        if path.startswith('css/') or path.startswith('js/') or path.startswith('images/'):
            # If in subdir, prepend ../
            if is_subdir:
                return f'{attr}="../{path}"'
            else:
                return f'{attr}="{path}"' # No change for root
        
        # Check if it's already correct (starts with ../)
        if path.startswith('../css/') or path.startswith('../js/') or path.startswith('../images/'):
            if is_subdir:
                return f'{attr}="{path}"' # Already correct
            else:
                # If in root but has ../, remove it (shouldn't happen given previous script, but good to check)
                return f'{attr}="{path[3:]}"'

        return match.group(0)

    # Use regex to find attributes starting with css/, js/, images/
    # We need to be careful not to double replace if we run this multiple times.
    # So we match the whole attribute.
    
    # Pattern to match src="css/..." or href="images/..."
    # We look for path starting with css/, js/, images/ OR ../css/, ../js/, ../images/
    pattern = r'(href|src|content)="((?:\.\./)?(?:css|js|images)/[^"]*)"'
    
    new_content = re.sub(pattern, replace_path, content)
    
    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Fixed: {file_path}")

# Process subdirectories
for subdir in subdirs:
    dir_path = os.path.join(root_dir, subdir)
    if os.path.exists(dir_path):
        for file in os.listdir(dir_path):
            if file.endswith('.html'):
                fix_links(os.path.join(dir_path, file), is_subdir=True)

# Process root directory
for file in os.listdir(root_dir):
    if file.endswith('.html'):
        fix_links(os.path.join(root_dir, file), is_subdir=False)

print("Link fix complete.")
