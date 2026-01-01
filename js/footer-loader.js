document.addEventListener("DOMContentLoaded", function() {
  function loadFooterData() {
    // Try paths in order of likelihood based on common folder structures
    const paths = [
      '../_data/footer.json',      // Level 1 (e.g. inner-pages/blog.html)
      '_data/footer.json',         // Root (e.g. index.html)
      '../../_data/footer.json',   // Level 2 (e.g. blog/posts/xxx.html)
      '/_data/footer.json'         // Absolute fallback
    ];

    let currentPathIndex = 0;

    function tryNextPath() {
      if (currentPathIndex >= paths.length) {
        console.error('CMS: Could not load footer.json from any attempted path.');
        return;
      }

      const path = paths[currentPathIndex];
      currentPathIndex++;

      fetch(path)
        .then(response => {
          if (!response.ok) {
            throw new Error(`Failed to load from ${path}`);
          }
          return response.json();
        })
        .then(data => {
          if (data.copyright) {
            const copyrightElement = document.querySelector('[data-cms="copyright"]');
            if (copyrightElement) {
              // Using innerHTML to allow HTML entities (e.g. &copy;)
              copyrightElement.innerHTML = data.copyright;
            }
          }
        })
        .catch(err => {
          // If fetch fails (404 or network), try the next path
          tryNextPath();
        });
    }

    tryNextPath();
  }

  loadFooterData();
});
