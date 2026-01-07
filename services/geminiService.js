const { GoogleGenerativeAI } = require('@google/generative-ai');
const prompts = require('./config');

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' });

async function analyzeWithGemini(stats) {
  const prompt = prompts.gemini + '\n\nStats: ' + JSON.stringify(stats);
  console.log('🤖 Calling Gemini API...');
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    console.log('✅ Gemini response received, length:', text.length);
    return text;
  } catch (error) {
    console.error('❌ Error with Gemini:', error);
    return 'Error generating analysis with Gemini.';
  }
}

module.exports = { analyzeWithGemini };


