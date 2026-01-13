import OpenAI from "openai";
import 'dotenv/config';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

(async () => {
  const models = await client.models.list();
  for (const model of models.data) {
    console.log(model.id);
  }
})();
