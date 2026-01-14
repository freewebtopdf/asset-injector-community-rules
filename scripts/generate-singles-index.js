const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const yaml = require('js-yaml');

const RULES_DIR = path.join(__dirname, '..', 'singles', 'rules');
const INDEX_PATH = path.join(__dirname, '..', 'singles', 'index.json');

function generateIndex() {
  const rules = [];

  const files = fs.readdirSync(RULES_DIR).filter(f => f.endsWith('.rule.yaml'));

  for (const file of files) {
    // Skip example file
    if (file.startsWith('_')) continue;

    try {
      const filePath = path.join(RULES_DIR, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const rule = yaml.load(content);

      // Generate SHA256 hash for update detection
      const hash = crypto.createHash('sha256').update(content).digest('hex');

      rules.push({
        id: rule.id || path.basename(file, '.rule.yaml'),
        pattern: rule.pattern,
        type: rule.type || 'wildcard',
        description: rule.description || '',
        author: rule.author || '',
        tags: rule.tags || [],
        file: file,
        hash: hash
      });
    } catch (err) {
      console.error(`Error parsing ${file}:`, err.message);
    }
  }

  const index = {
    version: '1.0.0',
    updated_at: new Date().toISOString(),
    count: rules.length,
    rules: rules.sort((a, b) => a.id.localeCompare(b.id))
  };

  fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2) + '\n');
  console.log(`Generated index with ${rules.length} rules`);
}

generateIndex();
