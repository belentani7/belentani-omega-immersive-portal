import fs from 'node:fs';
import path from 'node:path';

console.log('Running BELENTANI OMEGA Portal Validation...');
const files = ['index.html', 'manifest.json', 'sw.js', 'ecosystem.json'];
for (const f of files) {
  const full = path.resolve(f);
  if (!fs.existsSync(full)) {
    console.error(Missing required file: );
    process.exit(1);
  }
  console.log(Verified existence of );
}
console.log('BELENTANI OMEGA validation completed successfully.');