import { GoogleGenerativeAI } from "@google/generative-ai";

const MODEL_NAME = "gemini-1.5-flash";
const API_KEY = "AIzaSyCFhVwF7x6ZIprThEKWMYyyNx_n_JN5G-s"; 
async function run(prompt) {
  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const generationConfig = {
      temperature: 0.9,
      topP: 1,
      topK: 1,
      maxOutputTokens: 2048,
    };

    const chat = model.startChat({ generationConfig }); 
    const result = await chat.sendMessage(prompt);
    return result.response; 
  } catch (error) {
    console.error("Error:", error);
  }
}


export default run;
