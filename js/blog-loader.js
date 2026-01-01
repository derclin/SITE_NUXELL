document.addEventListener('DOMContentLoaded', function() {
  const container = document.querySelector('.w-dyn-list');
  if (!container) return;
  
  const listWrapper = container.querySelector('.w-dyn-items');
  if (!listWrapper) return;
  
  const template = listWrapper.querySelector('.w-dyn-item');
  if (!template) return;
  
  // Hide the template initially so it doesn't flash
  template.style.display = 'none';
  
  fetch('../blog/posts.json')
    .then(response => response.json())
    .then(posts => {
      // Clear existing static items (except template)
      // We keep the template in memory or DOM to clone
      const siblings = Array.from(listWrapper.children);
      siblings.forEach(child => {
          if (child !== template) child.remove();
      });
      
      if (posts.length === 0) {
          listWrapper.innerHTML = '<div class="w-dyn-empty"><div>No items found.</div></div>';
          return;
      }

      posts.forEach(post => {
        const item = template.cloneNode(true);
        item.style.display = ''; // Make visible
        
        // Update Title
        // Webflow often puts the title in an h2 or h3 or a div with a class
        // We'll try a few common selectors
        const titleEl = item.querySelector('h1, h2, h3, h4, .heading, [class*="title"]');
        if (titleEl) titleEl.textContent = post.title;
        
        // Update Link
        // The entire card might be a link, or there's a "Read more" button
        const links = item.querySelectorAll('a');
        links.forEach(link => {
            link.href = `../blog/post.html?slug=${post.slug}`;
        });
        
        // Update Image
        const imgEl = item.querySelector('img');
        if (imgEl && post.thumbnail) {
            // Fix path if it starts with /
            let thumbPath = post.thumbnail;
            if (thumbPath.startsWith('/')) {
                thumbPath = '..' + thumbPath; // Go up from inner-pages/ to root
            }
            imgEl.src = thumbPath;
            imgEl.srcset = ''; // Disable Webflow's responsive images for the dynamic content for now
        }
        
        // Update Date
        const dateEl = item.querySelector('time, .date, [class*="date"]');
        if (dateEl && post.date) {
            const dateObj = new Date(post.date);
            dateEl.textContent = dateObj.toLocaleDateString('fr-FR', {
                year: 'numeric', month: 'long', day: 'numeric'
            });
        }
        
        listWrapper.appendChild(item);
      });
    })
    .catch(err => console.error('Error loading posts:', err));
});
