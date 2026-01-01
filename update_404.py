import os
import re

# Configuration
base_dir = r'c:\Users\derclin\Desktop\vvvvv\SITE CONSTRUCTION\ganify.webflow.io'
root_dir = r'c:\Users\derclin\Desktop\vvvvv\SITE CONSTRUCTION'

# Mapping des fichiers spéciaux
special_pages = {
    '404': '404.html',
    'error': '404.html',
    'license': 'template-pages/license.html',
    'changelog': 'template-pages/changelog.html',
    'style-guide': 'template-pages/style-guide.html',
    'starter': 'product/starter.html',
    'pricing': 'inner-pages/pricing.html',
    'features': 'inner-pages/features.html',
    'contact': 'inner-pages/contact.html',
    'blog': 'inner-pages/blog.html',
    'about': 'inner-pages/about.html',
    'index': 'index.html'
}

def get_relative_path(target_path, current_file_path):
    """
    Calcule le chemin relatif vers le fichier cible depuis le fichier HTML courant.
    target_path est relatif à base_dir.
    """
    current_dir = os.path.dirname(current_file_path)
    # target_path est relatif à base_dir, donc on construit le chemin absolu cible
    abs_target_path = os.path.join(base_dir, target_path)
    
    try:
        rel_path = os.path.relpath(abs_target_path, current_dir)
        return rel_path.replace(os.sep, '/')
    except ValueError:
        return None

def process_file(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except UnicodeDecodeError:
        with open(file_path, 'r', encoding='latin-1') as f:
            content = f.read()
            
    original_content = content
    
    # Regex pour trouver les liens de navigation
    # On cherche href="..." où ... contient "404" ou pointe vers une URL webflow
    
    # Remplacement spécifique pour la page 404
    # On cherche des liens qui ressemblent à :
    # href="https://ganify.webflow.io/404"
    # href="/404"
    # Et on les remplace par le chemin relatif vers 404.html
    
    def replace_link(match):
        full_match = match.group(0)
        href = match.group(1)
        
        # Si c'est déjà un lien local correct, on ne touche pas
        if href.endswith('404.html'):
            return full_match
            
        # Si c'est un lien vers 404
        if '404' in href:
            rel_path = get_relative_path('404.html', file_path)
            return f'href="{rel_path}"'
            
        return full_match

    # Pattern pour capturer href="..." contenant 404
    # On cible les URLs absolues webflow ou relatives qui contiennent 404
    pattern = re.compile(r'href="([^"]*404[^"]*)"')
    
    content = pattern.sub(replace_link, content)
    
    if content != original_content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated link in {os.path.basename(file_path)}")
    else:
        # print(f"No changes in {os.path.basename(file_path)}")
        pass

def main():
    count = 0
    for root, dirs, files in os.walk(base_dir):
        for file in files:
            if file.endswith('.html'):
                process_file(os.path.join(root, file))
                count += 1
    print(f"Processed {count} files.")

if __name__ == "__main__":
    main()
