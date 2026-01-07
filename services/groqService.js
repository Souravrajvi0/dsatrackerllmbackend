const Groq = require('groq-sdk');
const prompts = require('./config');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function analyzeWithGroq(stats) {
  const prompt = prompts.groq + '\n\nStats: ' + JSON.stringify(stats);
  console.log('🚀 Calling Groq API...');
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
    });
    const text = chatCompletion.choices[0]?.message?.content || 'No response from Groq.';
    console.log('✅ Groq response received, length:', text.length);
    return text;
  } catch (error) {
    console.error('❌ Error with Groq:', error);
    return 'Error generating analysis with Groq.';
  }
}

module.exports = { analyzeWithGroq };