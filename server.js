require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { analyzeWithGemini } = require('./services/geminiService');
const { analyzeWithGroq } = require('./services/groqService');
const { analyzeWithMistral } = require('./services/mistralService');
const { analyzeWithAWS } = require('./services/awsService');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/api/analyze', async (req, res) => {
  const { stats, modelChoice = 'brain' } = req.body;
  console.log(`📨 Received analyze request - Model: ${modelChoice}, Stats length: ${JSON.stringify(stats).length}`);

  if (!stats || !modelChoice) {
    console.error('❌ Missing required fields: stats or modelChoice');
    return res.status(400).json({ error: 'Missing stats or modelChoice' });
  }

  let report;
  try {
    switch (modelChoice) {
      case 'brain':
        console.log('🧠 Routing to Gemini (Brain)');
        report = await analyzeWithGemini(stats);
        break;
      case 'speed':
        console.log('⚡ Routing to Groq (Speed)');
        report = await analyzeWithGroq(stats);
        break;
      case 'logic':
        console.log('🧮 Routing to Mistral (Logic)');
        report = await analyzeWithMistral(stats);
        break;
      case 'expert':
        console.log('🎓 Routing to AWS Lambda (Expert)');
        report = await analyzeWithAWS(stats);
        break;
      default:
        console.error(`❌ Invalid modelChoice: ${modelChoice}`);
        return res.status(400).json({ error: 'Invalid modelChoice. Use brain, speed, logic, or expert.' });
    }
    console.log(`✅ Analysis complete for ${modelChoice}, response length: ${report.length}`);
    res.json({ message: report });
  } catch (error) {
    console.error('❌ Error in analysis:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.listen(PORT, () => {
  console.log(`🚀 DSA Mentor Backend server running on port ${PORT}`);
  console.log(`📡 Available models: brain (Gemini), speed (Groq), logic (Mistral), expert (AWS Lambda)`);
});