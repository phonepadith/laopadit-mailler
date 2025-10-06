const express = require('express');
const router = express.Router();
const emailService = require('../services/emailService');
const { verifyApiKey } = require('../middleware/authMiddleware');

// Apply API key authentication to all routes
router.use(verifyApiKey);

/**
 * POST /api/email/send
 * Send a custom email
 * Body: { to, subject, text?, html?, cc?, bcc?, attachments? }
 */
router.post('/send', async (req, res) => {
  try {
    const { to, subject, text, html, cc, bcc, attachments } = req.body;

    // Validate required fields
    if (!to || !subject || (!text && !html)) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, subject, and either text or html are required'
      });
    }

    const mailOptions = {
      to,
      subject,
      text,
      html,
      cc,
      bcc,
      attachments
    };

    const result = await emailService.sendEmail(mailOptions);

    res.status(200).json({
      success: true,
      message: 'Email sent successfully',
      data: result
    });
  } catch (error) {
    console.error('Error in /send route:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to send email'
    });
  }
});

/**
 * POST /api/email/verification
 * Send a verification email
 * Body: { to, verificationLink }
 */
router.post('/verification', async (req, res) => {
  try {
    const { to, verificationLink } = req.body;

    if (!to || !verificationLink) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to and verificationLink are required'
      });
    }

    const result = await emailService.sendVerificationEmail(to, verificationLink);

    res.status(200).json({
      success: true,
      message: 'Verification email sent successfully',
      data: result
    });
  } catch (error) {
    console.error('Error in /verification route:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to send verification email'
    });
  }
});

/**
 * POST /api/email/password-reset
 * Send a password reset email
 * Body: { to, resetLink }
 */
router.post('/password-reset', async (req, res) => {
  try {
    const { to, resetLink } = req.body;

    if (!to || !resetLink) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to and resetLink are required'
      });
    }

    const result = await emailService.sendPasswordResetEmail(to, resetLink);

    res.status(200).json({
      success: true,
      message: 'Password reset email sent successfully',
      data: result
    });
  } catch (error) {
    console.error('Error in /password-reset route:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to send password reset email'
    });
  }
});

/**
 * POST /api/email/payment-notification
 * Send payment notification to admin
 * Body: { amount?, currency?, customerEmail?, customerName?, transactionId?, additionalInfo? }
 */
router.post('/payment-notification', async (req, res) => {
  try {
    const paymentData = req.body;

    const result = await emailService.sendPaymentNotification(paymentData);

    res.status(200).json({
      success: true,
      message: 'Payment notification sent to admin successfully',
      data: result
    });
  } catch (error) {
    console.error('Error in /payment-notification route:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to send payment notification'
    });
  }
});

/**
 * GET /api/email/health
 * Check email service health
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Email service is running',
    config: {
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      user: process.env.EMAIL_USER,
      adminEmail: process.env.ADMIN_EMAIL,
      adminCcEmails: process.env.ADMIN_CC_EMAILS
    }
  });
});

module.exports = router;
