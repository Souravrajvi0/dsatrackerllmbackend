// services/awsService.js
require('dotenv').config();

/**
 * RELAY SERVICE:
 * Passes the stats array from your Node.js backend to your AWS Lambda.
 * The Lambda expects: { "stats": [ ... ] }
 */
async function analyzeWithAWS(stats) {
  const lambdaUrl = process.env.LAMBDA_URL;

  if (!lambdaUrl) {
    console.error("❌ Error: LAMBDA_URL is missing in .env file");
    return "Configuration Error: AWS Lambda URL is missing.";
  }

  // 1. Prepare Payload: Must match exactly what your Lambda expects
  // Lambda expects: event.body.stats
  const payload = { 
    stats: stats // Pass the raw array directly
  };

  try {
    console.log(`📡 Connecting to AWS Nova (via Lambda) at ${lambdaUrl}...`);

    // 2. Call the Lambda Function URL
    const response = await fetch(lambdaUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Lambda returned status: ${response.status}`);
    }

    // 3. Parse Response
    // Your Lambda returns: { "message": "The AI analysis text..." }
    const data = await response.json();
    const text = data.message || "No content received from AWS Nova.";
    console.log('✅ AWS Lambda response received, length:', text.length);
    return text;

  } catch (error) {
    console.error("❌ AWS Service Error:", error.message);
    return "Error: Could not reach the AWS Expert. Please try again in a few seconds (Cold Start).";
  }
}

module.exports = { analyzeWithAWS };