document.addEventListener('DOMContentLoaded', function() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  
  if (!slug) return; 
  
  fetch('posts.json')
    .then(response => response.json())
    .then(posts => {
      const post = posts.find(p => p.slug === slug);
      if (!post) {
        // Handle 404
        return;
      }
      
      document.title = post.title + ' - Ganify';
      
      // Update Title
      const titleEl = document.querySelector('h1');
      if (titleEl) titleEl.textContent = post.title;
      
      // Update Date
      const dateEl = document.querySelector('time, .date, [class*="date"]');
      if (dateEl && post.date) {
           const dateObj = new Date(post.date);
           dateEl.textContent = dateObj.toLocaleDateString('fr-FR', {
               year: 'numeric', month: 'long', day: 'numeric'
           });
      }

      // Update Body Content
      const contentEl = document.querySelector('.w-richtext');
      if (contentEl) {
          // Use marked.js if available
          if (window.marked) {
              contentEl.innerHTML = window.marked.parse(post.body);
          } else {
              contentEl.textContent = post.body;
          }
      }
      
      // Update Featured Image
      // We look for the main image which is usually large
      // A simple heuristic: the first image in a container that isn't the nav
      // Or just look for an image with 'main' or 'hero' in class
      // Or simply the first image that is not an icon
      const images = document.querySelectorAll('img');
      // This is risky without specific classes, but let's try to find the one that matches the original hero
      // In the original file, it was ...image.webp
      
      // Better strategy: If there's an image inside a "hero" section or similar
      // Webflow uses section classes.
      // Let's just try to find the biggest image or the one before the rich text.
      
      // For now, let's assume the user will manually check or we use a specific class if we found one.
      // But since we are "keeping the design", we assume the layout is static.
      // We can try to find an image whose src was the placeholder.
      
      // Let's skip image update on detail page if unsure, to avoid breaking layout.
      // But the user asked to "Change images".
      // Let's try to find an image that is NOT an icon.
      if (post.thumbnail) {
        let thumbPath = post.thumbnail;
        // relative to blog/post.html, /images/uploads is ../images/uploads
        if (thumbPath.startsWith('/')) {
            thumbPath = '..' + thumbPath;
        }

        // Try to find the image that is likely the featured image
        // Usually immediately follows the title or is in the same header section
        // We can search for an image in the same container as H1
        const h1 = document.querySelector('h1');
        if (h1) {
            const container = h1.closest('div, section, header');
            if (container) {
                const img = container.querySelector('img');
                if (img) {
                    img.src = thumbPath;
                    img.srcset = '';
                }
            }
        }
      }
    });
});
