const express = require('express');
const cors = require('cors');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files from /public
app.use(express.static(path.join(__dirname, 'public')));

// In-memory live telemetry state
const startTime = Date.now();
let visitorCount = 1428;
let messagesReceived = 0;

// Live Telemetry API
app.get('/api/telemetry', (req, res) => {
  visitorCount += Math.floor(Math.random() * 2);
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);
  const latencyMs = Math.floor(14 + Math.random() * 18);
  const cpuLoad = (18 + Math.random() * 16).toFixed(1);
  const memoryMb = (process.memoryUsage().rss / 1024 / 1024).toFixed(1);

  res.json({
    status: 'ONLINE',
    owner: 'Gaurav Kumar (BCA & MCA)',
    serverTimeIST: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    uptimeSeconds,
    visitorCount,
    messagesReceived,
    latencyMs,
    cpuLoad,
    memoryMb,
    activeNodes: 4
  });
});

// Direct Email Sending Endpoint (Nodemailer + Gmail SMTP)
app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message, recipientEmail } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name, email, and message.'
    });
  }

  const targetEmail = recipientEmail || process.env.GMAIL_USER || 'gauravk07411@gmail.com';
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  // Check if real SMTP credentials are configured in .env
  const isSmtpConfigured =
    gmailUser &&
    gmailPass &&
    gmailUser !== 'your-gmail-address@gmail.com' &&
    gmailPass !== 'your-16-digit-app-password';

  if (isSmtpConfigured) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass
        }
      });

      const mailOptions = {
        from: process.env.MAIL_FROM || `"Gaurav Kumar Portfolio" <${gmailUser}>`,
        to: targetEmail,
        replyTo: email,
        subject: `[Portfolio Inquiry] ${subject || 'New Message'} — from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #ffffff; padding: 20px 24px;">
              <h2 style="margin: 0; font-size: 20px;">GK Portfolio — New Client Message</h2>
              <p style="margin: 4px 0 0; font-size: 13px; color: #93c5fd;">Gaurav Kumar | BCA & MCA Full-Stack Developer</p>
            </div>
            <div style="padding: 24px; background: #ffffff; color: #1e293b;">
              <p><strong>Sender Name:</strong> ${name}</p>
              <p><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Phone / WhatsApp:</strong> ${phone || 'Not provided'}</p>
              <p><strong>Subject:</strong> ${subject || 'Project / Hiring Inquiry'}</p>
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
              <p style="margin-bottom: 6px;"><strong>Message:</strong></p>
              <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border-left: 4px solid #2563eb; white-space: pre-wrap;">${message}</div>
            </div>
            <div style="background: #f1f5f9; padding: 12px 24px; font-size: 12px; color: #64748b; text-align: center;">
              Sent from Gaurav Kumar's Full-Stack Portfolio Server • ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </div>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      messagesReceived += 1;

      return res.json({
        success: true,
        mode: 'SMTP_DIRECT',
        message: `Message successfully delivered directly to ${targetEmail} via Gmail SMTP!`
      });
    } catch (error) {
      console.error('SMTP Error:', error.message);
      return res.status(500).json({
        success: false,
        mode: 'SMTP_ERROR',
        message: 'SMTP authentication failed. Check GMAIL_USER and GMAIL_APP_PASSWORD in .env file.'
      });
    }
  } else {
    // Fallback mode when .env is not configured yet
    messagesReceived += 1;
    return res.json({
      success: true,
      mode: 'GMAIL_INTENT',
      targetEmail,
      message: 'Backend server received your message! Opening Gmail Web/App to complete delivery (configure .env for silent background SMTP).'
    });
  }
});

// Fallback route for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('\n===============================================================');
  console.log('  GK FULL-STACK PORTFOLIO SERVER RUNNING (GAURAV KUMAR)');
  console.log(`  Local URL   : http://localhost:${PORT}`);
  console.log(`  Live API    : http://localhost:${PORT}/api/telemetry`);
  console.log('===============================================================\n');
});
