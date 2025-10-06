# Laopadit Mailler API

A Node.js email service API built with Express and Nodemailer for sending emails through a configured SMTP server.

## Features

- Send custom emails with text or HTML content
- Send verification emails with customizable templates
- Send password reset emails
- Send payment notifications to admin team
- Support for CC, BCC, and attachments
- API key authentication for secure access
- CORS enabled for cross-origin requests
- Comprehensive error handling
- Email configuration validation

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- SMTP email server credentials

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd laopadit-mailler
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` file and update with your email credentials
   - The `.env` file should contain:
```
# Server Configuration
PORT=3001

# Email Configuration
EMAIL_HOST=mail.privateemail.com
EMAIL_PORT=587
EMAIL_USER=no-reply@laopadit.com
EMAIL_PASS=your_password_here

# Admin Email Configuration (for payment notifications)
ADMIN_EMAIL=laopadit9@gmail.com
ADMIN_CC_EMAILS=phonepadithpp@gmail.com,chindavone.bnhv@gmail.com
ADMIN_DASHBOARD_URL=https://super-ocr.laopadit.com/admin
```

## Running the Server

### Development mode (with auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on port 3000 by default (or the PORT specified in your environment variables).

## Authentication

All API endpoints require authentication using an API key. Include the API key in the `x-api-key` header with each request.

**API Key:** `laopadit@2025` (configured in `.env` file as `API_KEY`)

**Example:**
```bash
curl -X POST http://localhost:3001/api/email/send \
  -H "Content-Type: application/json" \
  -H "x-api-key: laopadit@2025" \
  -d '{"to":"test@example.com","subject":"Test","text":"Hello"}'
```

**Authentication Errors:**
- `401 Unauthorized` - API key is missing
- `403 Forbidden` - API key is invalid

## API Endpoints

### 1. Health Check
**GET** `/api/email/health`

Check if the email service is running and view configuration.

**Response:**
```json
{
  "success": true,
  "message": "Email service is running",
  "config": {
    "host": "mail.privateemail.com",
    "port": "587",
    "user": "no-reply@laopadit.com"
  }
}
```

### 2. Send Custom Email
**POST** `/api/email/send`

Send a custom email with text or HTML content.

**Request Body:**
```json
{
  "to": "recipient@example.com",
  "subject": "Your Subject Here",
  "text": "Plain text content (optional)",
  "html": "<h1>HTML content (optional)</h1>",
  "cc": ["cc@example.com"],
  "bcc": ["bcc@example.com"],
  "attachments": [
    {
      "filename": "document.pdf",
      "path": "/path/to/document.pdf"
    }
  ]
}
```

**Required Fields:** `to`, `subject`, and either `text` or `html`

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully",
  "data": {
    "success": true,
    "messageId": "<message-id>",
    "response": "250 Message accepted"
  }
}
```

### 3. Send Verification Email
**POST** `/api/email/verification`

Send a pre-formatted verification email.

**Request Body:**
```json
{
  "to": "user@example.com",
  "verificationLink": "https://yourapp.com/verify?token=abc123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Verification email sent successfully",
  "data": {
    "success": true,
    "messageId": "<message-id>",
    "response": "250 Message accepted"
  }
}
```

### 4. Send Password Reset Email
**POST** `/api/email/password-reset`

Send a pre-formatted password reset email.

**Request Body:**
```json
{
  "to": "user@example.com",
  "resetLink": "https://yourapp.com/reset-password?token=xyz789"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset email sent successfully",
  "data": {
    "success": true,
    "messageId": "<message-id>",
    "response": "250 Message accepted"
  }
}
```

### 5. Send Payment Notification to Admin
**POST** `/api/email/payment-notification`

Send a payment notification to admin email (configured in .env). This automatically sends to the main admin email and CC's the configured admin team.

**Admin Configuration (in .env):**
```
ADMIN_EMAIL=laopadit9@gmail.com
ADMIN_CC_EMAILS=phonepadithpp@gmail.com,chindavone.bnhv@gmail.com
ADMIN_DASHBOARD_URL=https://super-ocr.laopadit.com/admin
```

**Request Body (all fields optional):**
```json
{
  "amount": "500.00",
  "currency": "USD",
  "transactionId": "TXN123456789",
  "customerName": "John Doe",
  "customerEmail": "customer@example.com",
  "additionalInfo": "Monthly subscription payment"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment notification sent to admin successfully",
  "data": {
    "success": true,
    "messageId": "<message-id>",
    "response": "250 Message accepted"
  }
}
```

**Email Recipients:**
- To: laopadit9@gmail.com
- CC: phonepadithpp@gmail.com, chindavone.bnhv@gmail.com
- Includes dashboard link: https://super-ocr.laopadit.com/admin

## Example Usage

### Using cURL

**Send a simple email:**
```bash
curl -X POST http://localhost:3000/api/email/send \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "Test Email",
    "text": "This is a test email"
  }'
```

**Send a verification email:**
```bash
curl -X POST http://localhost:3000/api/email/verification \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "verificationLink": "https://yourapp.com/verify?token=abc123"
  }'
```

### Using JavaScript (fetch)

```javascript
// Send custom email
fetch('http://localhost:3000/api/email/send', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    to: 'recipient@example.com',
    subject: 'Test Email',
    html: '<h1>Hello!</h1><p>This is a test email.</p>'
  })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));
```

## Project Structure

```
laopadit-mailler/
├── config/
│   └── emailConfig.js       # Nodemailer configuration
├── routes/
│   └── emailRoutes.js       # API route definitions
├── services/
│   └── emailService.js      # Email sending logic
├── .env                     # Environment variables
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies
├── server.js               # Express server setup
└── README.md              # This file
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message description"
}
```

Common HTTP status codes:
- `200`: Success
- `400`: Bad request (missing or invalid parameters)
- `500`: Server error (email sending failure, configuration issues)

## Security Considerations

- Never commit `.env` file to version control
- Use environment variables for sensitive credentials
- Consider implementing rate limiting for production use
- Add authentication/authorization for production endpoints
- Use HTTPS in production

## License

ISC

## Support

For issues or questions, please contact the development team.
