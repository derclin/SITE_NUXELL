const fs = require('fs');
const path = require('path');

const postsDir = path.join(__dirname, '../blog/posts');
const outputFile = path.join(__dirname, '../blog/posts.json');

if (!fs.existsSync(postsDir)) {
    console.log('No posts directory found.');
    fs.writeFileSync(outputFile, '[]');
    process.exit(0);
}

const posts = fs.readdirSync(postsDir)
    .filter(file => file.endsWith('.md'))
    .map(file => {
        const content = fs.readFileSync(path.join(postsDir, file), 'utf-8');
        const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---/;
        const match = content.match(frontmatterRegex);
        
        if (match) {
            const frontmatter = match[1];
            const data = {};
            frontmatter.split('\n').forEach(line => {
                const parts = line.split(':');
                if (parts.length >= 2) {
                    const key = parts[0].trim();
                    let value = parts.slice(1).join(':').trim();
                    if (value.startsWith('"') && value.endsWith('"')) {
                        value = value.slice(1, -1);
                    }
                    data[key] = value;
                }
            });
            
            // Extract body (everything after frontmatter)
            const body = content.replace(frontmatterRegex, '').trim();
            
            return {
                ...data,
                slug: file.replace('.md', ''),
                body: body // In a real app, we might render Markdown here
            };
        }
        return null;
    })
    .filter(p => p !== null)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

fs.writeFileSync(outputFile, JSON.stringify(posts, null, 2));
console.log(`Generated ${posts.length} posts in blog/posts.json`);
