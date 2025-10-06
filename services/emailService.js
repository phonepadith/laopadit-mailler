const transporter = require('../config/emailConfig');

/**
 * Send an email
 * @param {Object} mailOptions - Email options
 * @param {string} mailOptions.to - Recipient email address(es)
 * @param {string} mailOptions.subject - Email subject
 * @param {string} mailOptions.text - Plain text body (optional)
 * @param {string} mailOptions.html - HTML body (optional)
 * @param {string} mailOptions.from - Sender email (optional, defaults to configured email)
 * @param {Array} mailOptions.cc - CC recipients (optional)
 * @param {Array} mailOptions.bcc - BCC recipients (optional)
 * @param {Array} mailOptions.attachments - Email attachments (optional)
 * @returns {Promise} - Resolves with info about the sent email
 */
async function sendEmail(mailOptions) {
  try {
    // Set default from address if not provided
    if (!mailOptions.from) {
      mailOptions.from = process.env.EMAIL_USER;
    }

    // Validate required fields
    if (!mailOptions.to) {
      throw new Error('Recipient email address is required');
    }

    if (!mailOptions.subject) {
      throw new Error('Email subject is required');
    }

    if (!mailOptions.text && !mailOptions.html) {
      throw new Error('Email body (text or html) is required');
    }

    // Send the email
    const info = await transporter.sendMail(mailOptions);
    
    return {
      success: true,
      messageId: info.messageId,
      response: info.response
    };
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
}

/**
 * Send a verification email
 * @param {string} to - Recipient email
 * @param {string} verificationLink - Verification link
 * @returns {Promise}
 */
async function sendVerificationEmail(to, verificationLink) {
  const mailOptions = {
    to: to,
    subject: 'Email Verification',
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Email Verification</h2>
        <p>Thank you for registering. Please click the button below to verify your email address:</p>
        <a href="${verificationLink}" 
           style="display: inline-block; padding: 12px 24px; background-color: #007bff; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0;">
          Verify Email
        </a>
        <p>Or copy and paste this link into your browser:</p>
        <p>${verificationLink}</p>
        <p>If you didn't create an account, you can safely ignore this email.</p>
      </div>
    `
  };

  return sendEmail(mailOptions);
}

/**
 * Send a password reset email
 * @param {string} to - Recipient email
 * @param {string} resetLink - Password reset link
 * @returns {Promise}
 */
async function sendPasswordResetEmail(to, resetLink) {
  const mailOptions = {
    to: to,
    subject: 'Password Reset Request',
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Password Reset</h2>
        <p>We received a request to reset your password. Click the button below to reset it:</p>
        <a href="${resetLink}" 
           style="display: inline-block; padding: 12px 24px; background-color: #dc3545; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0;">
          Reset Password
        </a>
        <p>Or copy and paste this link into your browser:</p>
        <p>${resetLink}</p>
        <p>If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
        <p>This link will expire in 1 hour.</p>
      </div>
    `
  };

  return sendEmail(mailOptions);
}

/**
 * Send a payment notification email to admin
 * @param {Object} paymentData - Payment information
 * @param {string} paymentData.amount - Payment amount
 * @param {string} paymentData.currency - Currency code
 * @param {string} paymentData.customerEmail - Customer email (optional)
 * @param {string} paymentData.customerName - Customer name (optional)
 * @param {string} paymentData.transactionId - Transaction ID (optional)
 * @returns {Promise}
 */
async function sendPaymentNotification(paymentData = {}) {
  const { amount, currency, customerEmail, customerName, transactionId, additionalInfo } = paymentData;

  // Get admin emails from environment variables
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminCcEmails = process.env.ADMIN_CC_EMAILS ? process.env.ADMIN_CC_EMAILS.split(',').map(email => email.trim()) : [];
  const dashboardUrl = process.env.ADMIN_DASHBOARD_URL || 'https://super-ocr.laopadit.com/admin';

  if (!adminEmail) {
    throw new Error('Admin email not configured in environment variables');
  }

  const mailOptions = {
    to: adminEmail,
    cc: adminCcEmails.length > 0 ? adminCcEmails : undefined,
    subject: '💰 New Payment Received - Action Required',
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #28a745; margin: 0;">💰 New Payment Received</h1>
          </div>
          
          <div style="background-color: #e8f5e9; padding: 20px; border-radius: 6px; margin-bottom: 20px;">
            <h2 style="color: #2e7d32; margin-top: 0;">Payment Details</h2>
            ${amount ? `<p style="margin: 10px 0;"><strong>Amount:</strong> ${amount} ${currency || ''}</p>` : ''}
            ${transactionId ? `<p style="margin: 10px 0;"><strong>Transaction ID:</strong> ${transactionId}</p>` : ''}
            ${customerName ? `<p style="margin: 10px 0;"><strong>Customer Name:</strong> ${customerName}</p>` : ''}
            ${customerEmail ? `<p style="margin: 10px 0;"><strong>Customer Email:</strong> ${customerEmail}</p>` : ''}
            ${additionalInfo ? `<p style="margin: 10px 0;"><strong>Additional Info:</strong> ${additionalInfo}</p>` : ''}
            <p style="margin: 10px 0;"><strong>Received At:</strong> ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Bangkok' })} (Bangkok Time)</p>
          </div>

          <div style="background-color: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin-bottom: 20px;">
            <p style="margin: 0; color: #856404;">
              <strong>⚠️ Action Required:</strong> Please check the admin dashboard to review and process this payment.
            </p>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${dashboardUrl}" 
               style="display: inline-block; padding: 15px 40px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">
              Check Dashboard
            </a>
          </div>

          <div style="text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd;">
            <p style="color: #666; font-size: 12px; margin: 5px 0;">Dashboard URL:</p>
            <p style="color: #007bff; font-size: 12px; margin: 5px 0;">
              <a href="${dashboardUrl}" style="color: #007bff;">${dashboardUrl}</a>
            </p>
          </div>
        </div>
      </div>
    `
  };

  return sendEmail(mailOptions);
}

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendPaymentNotification
};
