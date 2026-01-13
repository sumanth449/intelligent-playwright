import fs from 'fs';
import { openai } from '../server';

export async function generatePom(pageName: string, description: string) {
  const template = fs.readFileSync(
    'mcp/prompts/pom-generation.prompt.txt',
    'utf-8'
  );

  const prompt = template
    .replace('{{PAGE_NAME}}', pageName)
    .replace('{{PAGE_DESCRIPTION}}', description);

  const response = await openai.responses.create({
    model: process.env.OLLAMA_MODEL || 'qwen2.5-coder:7b',
    input: prompt
  });

  return response.output_text;
}
