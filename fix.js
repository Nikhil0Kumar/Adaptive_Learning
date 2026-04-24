const fs = require('fs');
function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/\\`/g, '`');
  content = content.replace(/\\\$/g, '$');
  fs.writeFileSync(filePath, content);
}
fixFile('server/data/seed.js');
fixFile('server/index.js');
fixFile('server/claudeQuestions.js');
fixFile('client/src/App.jsx');
fixFile('client/src/components/Quiz.jsx');
fixFile('client/src/components/QuestionCard.jsx');
