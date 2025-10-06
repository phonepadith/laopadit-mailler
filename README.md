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

### Option 1: Using Docker (Recommended for Production)

#### Prerequisites
- Docker installed on your system
- Docker Compose installed

#### Quick Start with Docker
```bash
# Build and start the container
docker-compose up -d

# Check container status
docker-compose ps

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

#### Build Docker Image Manually
```bash
# Build the image
docker build -t laopadit-mailler:latest .

# Run the container
docker run -d \
  -p 3001:3001 \
  --env-file .env \
  --name laopadit-mailler-api \
  laopadit-mailler:latest
```

#### Docker Features
- 🐳 Lightweight Alpine-based image
- 🔄 Automatic restart on failure
- 💪 Health checks included
- 📊 Log rotation configured
- 🔒 Runs as non-root user for security

### Option 2: Running Locally (Development)

#### Development mode (with auto-restart):
```bash
npm run dev
```

#### Production mode:
```bash
npm start
```

The server will start on port 3001 by default (or the PORT specified in your environment variables).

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
├── middleware/
│   └── authMiddleware.js    # API key authentication
├── routes/
│   └── emailRoutes.js       # API route definitions
├── services/
│   └── emailService.js      # Email sending logic
├── .env                     # Environment variables
├── .dockerignore           # Docker ignore rules
├── .gitignore              # Git ignore rules
├── docker-compose.yml      # Docker Compose configuration
├── Dockerfile              # Docker build instructions
├── package.json            # Project dependencies
├── server.js               # Express server setup
├── test-examples.http      # API test examples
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

## Docker Deployment

### Environment Variables
The Docker setup reads from the `.env` file. Ensure it contains all required variables:

```env
# Server Configuration
PORT=3001
NODE_ENV=production

# Security
API_KEY=laopadit@2025

# Email Configuration
EMAIL_HOST=mail.privateemail.com
EMAIL_PORT=587
EMAIL_USER=no-reply@laopadit.com
EMAIL_PASS=QWERTY@2025

# Admin Configuration
ADMIN_EMAIL=laopadit9@gmail.com
ADMIN_CC_EMAILS=phonepadithpp@gmail.com,chindavone.bnhv@gmail.com
ADMIN_DASHBOARD_URL=https://super-ocr.laopadit.com/admin
```

### Docker Commands

```bash
# Start the service
docker-compose up -d

# View logs
docker-compose logs -f laopadit-mailler

# Restart the service
docker-compose restart

# Stop the service
docker-compose down

# Rebuild and restart (after code changes)
docker-compose up -d --build

# Check health status
docker inspect --format='{{json .State.Health}}' laopadit-mailler-api
```

### Health Checks
The container includes automatic health checks that verify:
- API is responding on port 3001
- Health endpoint returns 200 status
- Checks every 30 seconds
- Marks unhealthy after 3 failed attempts

### Accessing the API in Docker
When running in Docker, access the API at:
```
http://localhost:3001/api/email/health
```

## Security Considerations

- Never commit `.env` file to version control
- Use environment variables for sensitive credentials
- Consider implementing rate limiting for production use
- API key authentication is enforced on all endpoints
- Use HTTPS in production (configure reverse proxy)
- Docker container runs as non-root user
- Log rotation configured to prevent disk space issues

## License

ISC

## Support

For issues or questions, please contact the development team.
