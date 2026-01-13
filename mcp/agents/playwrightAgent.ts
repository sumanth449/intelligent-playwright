import fs from 'fs';
import path from 'path';
import { generateTest } from '../tools/generateTest';
import { runPomAgent } from './pomAgent';

const INPUT_DIR = 'mcp/inputs';
const OUTPUT_DIR = 'tests/generated';
const PAGES_DIR = 'pages';

(async () => {
  // Cleanup - DISABLED to allow incremental updates
  // [OUTPUT_DIR, PAGES_DIR].forEach(dir => {
  //   if (fs.existsSync(dir)) {
  //     fs.readdirSync(dir).forEach(file => {
  //       const fullPath = path.join(dir, file);
  //       if (fs.lstatSync(fullPath).isFile()) fs.unlinkSync(fullPath);
  //     });
  //   }
  // });

  const files = fs.readdirSync(INPUT_DIR);

  const cleanCode = (code: string) => {
    return code.replace(/```typescript\n?|```\n?/g, '').trim();
  };

  for (const file of files) {
    if (!file.endsWith('.testcase.txt')) continue;

    const testCase = fs.readFileSync(
      path.join(INPUT_DIR, file),
      'utf-8'
    );

    // Generate POM first
    const baseName = file.replace('.testcase.txt', '');
    const pageName = baseName.charAt(0).toUpperCase() + baseName.slice(1) + 'Page';
    const pomCode = await runPomAgent(pageName, testCase);

    // Get all POMs for context
    const allPoms = fs.readdirSync(PAGES_DIR)
      .filter(f => f.endsWith('.ts'))
      .map(f => {
        const content = fs.readFileSync(path.join(PAGES_DIR, f), 'utf-8');
        return `FILE: ${f}\n${content}`;
      })
      .join('\n\n---\n\n');

    const code = await generateTest(testCase, allPoms);
    const specName = file.replace('.testcase.txt', '.spec.ts');

    // Update index.ts for pages
    const indexContent = fs.readdirSync(PAGES_DIR)
      .filter(f => f.endsWith('.ts') && f !== 'index.ts')
      .map(f => `export * from './${f.replace('.ts', '')}';`)
      .join('\n');
    fs.writeFileSync(path.join(PAGES_DIR, 'index.ts'), indexContent);

    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    fs.writeFileSync(
      path.join(OUTPUT_DIR, specName),
      cleanCode(code),
      { encoding: 'utf-8' }
    );

  }
})();