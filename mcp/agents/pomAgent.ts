import fs from 'fs';
import path from 'path';
import { generatePom } from '../tools/generatePom';

export async function runPomAgent(pageName: string, description: string): Promise<string> {
  const filePath = path.join('pages', `${pageName}.ts`);

  let code: string;
  if (fs.existsSync(filePath)) {
    code = fs.readFileSync(filePath, 'utf-8');
  } else {
    code = await generatePom(pageName, description);
    code = code.replace(/```typescript\n?|```\n?/g, '').trim();
    fs.writeFileSync(filePath, code);
  }
  return code;
}