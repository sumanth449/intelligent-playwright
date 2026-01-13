import OpenAI from "openai";
import * as dotenv from 'dotenv';
import path from 'path';

// Load .env
dotenv.config();

export const openai = new OpenAI({
  baseURL: "http://localhost:11434/v1",
  apiKey: "ollama"
});
