import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

function addJsExtensions(dir) {
  const files = readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const filePath = join(dir, file.name);

    if (file.isDirectory()) {
      addJsExtensions(filePath);
    } else if (file.name.endsWith('.js')) {
      let content = readFileSync(filePath, 'utf-8');

      // Replace relative imports without extensions with .js extensions
      content = content.replace(
        /from\s+['"](\.\/.+?)(?<!\.js)['"]/g,
        "from '$1.js'"
      );

      content = content.replace(
        /import\s+['"](\.\/.+?)(?<!\.js)['"]/g,
        "import '$1.js'"
      );

      writeFileSync(filePath, content, 'utf-8');
    }
  }
}

addJsExtensions('./dist');
