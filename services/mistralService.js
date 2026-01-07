const { Mistral } = require('@mistralai/mistralai');
const prompts = require('./config');

const client = new Mistral({
  apiKey: process.env.MISTRAL_API_KEY,
});

async function analyzeWithMistral(stats) {
  const prompt = prompts.mistral + '\n\nStats: ' + JSON.stringify(stats);
  console.log('🔍 Calling Mistral API...');
  try {
    const chatResponse = await client.chat.complete({
      model: 'mistral-medium-latest',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });
    const text = chatResponse.choices[0]?.message?.content || 'No response from Mistral.';
    console.log('✅ Mistral response received, length:', text.length);
    return text;
  } catch (error) {
    console.error('❌ Error with Mistral:', error);
    return 'Error generating analysis with Mistral.';
  }
}

module.exports = { analyzeWithMistral };