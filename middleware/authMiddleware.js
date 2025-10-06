/**
 * Middleware to verify API key from x-api-key header
 */
function verifyApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'];
  const expectedApiKey = process.env.API_KEY;

  if (!expectedApiKey) {
    console.error('API_KEY not configured in environment variables');
    return res.status(500).json({
      success: false,
      error: 'Server configuration error'
    });
  }

  if (!apiKey) {
    return res.status(401).json({
      success: false,
      error: 'API key is required. Please provide x-api-key header'
    });
  }

  if (apiKey !== expectedApiKey) {
    return res.status(403).json({
      success: false,
      error: 'Invalid API key'
    });
  }

  // API key is valid, proceed to the next middleware/route
  next();
}

module.exports = { verifyApiKey };
