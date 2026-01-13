import fs from "fs";
import { openai } from "../server";

export async function generateTest(testCase: string, pomCode: string): Promise<string> {
  const template = fs.readFileSync(
    "mcp/prompts/test-generation.prompt.txt",
    "utf-8"
  );

  const prompt = template
    .replace("{{TEST_CASE}}", testCase)
    .replace("{{POM_CONTEXT}}", pomCode);

  const response = await openai.responses.create({
    model: process.env.OLLAMA_MODEL || 'qwen2.5-coder:7b',
    input: prompt
  });

  return response.output_text;
}
