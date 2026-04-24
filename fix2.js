const fs = require('fs');
let content = fs.readFileSync('server/data/seed.js', 'utf8');
content = content.replace(/\\\\'|\\\\'/g, "\\'");
fs.writeFileSync('server/data/seed.js', content);
