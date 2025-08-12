const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Send email
const sendEmail = async (options) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `TeamUpHub <${process.env.EMAIL_USER}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
      html: options.html,
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully to:', options.email);
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Email could not be sent');
  }
};

// Send OTP email
const sendOTPEmail = async (email, otp, type = 'verification') => {
  const subject = type === 'verification' 
    ? 'Verify Your Email - TeamUpHub'
    : 'Password Reset - TeamUpHub';

  const message = `Your ${type} code is: ${otp}\n\nThis code will expire in 10 minutes.\n\nIf you didn't request this, please ignore this email.`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${subject}</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                margin: 0;
                padding: 0;
                background-color: #f4f4f4;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                padding: 20px;
                border-radius: 10px;
                box-shadow: 0 0 20px rgba(0,0,0,0.1);
                margin-top: 20px;
            }
            .header {
                text-align: center;
                padding: 20px 0;
                border-bottom: 1px solid #eee;
            }
            .logo {
                font-size: 28px;
                font-weight: bold;
                color: #6366f1;
                margin-bottom: 10px;
            }
            .content {
                padding: 30px 0;
                text-align: center;
            }
            .otp-code {
                font-size: 36px;
                font-weight: bold;
                color: #6366f1;
                background-color: #f8f9ff;
                padding: 20px;
                border-radius: 8px;
                margin: 20px 0;
                letter-spacing: 5px;
            }
            .message {
                color: #666;
                margin-bottom: 20px;
                font-size: 16px;
            }
            .warning {
                color: #e74c3c;
                font-size: 14px;
                margin-top: 20px;
            }
            .footer {
                text-align: center;
                padding: 20px 0;
                border-top: 1px solid #eee;
                color: #999;
                font-size: 14px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="logo">TeamUpHub</div>
                <p>Your collaboration platform</p>
            </div>
            <div class="content">
                <h2>${type === 'verification' ? 'Verify Your Email' : 'Reset Your Password'}</h2>
                <p class="message">
                    ${type === 'verification' 
                      ? 'Please use the following code to verify your email address:' 
                      : 'Please use the following code to reset your password:'}
                </p>
                <div class="otp-code">${otp}</div>
                <p class="warning">
                    This code will expire in 10 minutes. If you didn't request this, please ignore this email.
                </p>
            </div>
            <div class="footer">
                <p>&copy; 2024 TeamUpHub. All rights reserved.</p>
                <p>This is an automated email, please do not reply.</p>
            </div>
        </div>
    </body>
    </html>
  `;

  await sendEmail({
    email,
    subject,
    message,
    html,
  });
};

// Send welcome email
const sendWelcomeEmail = async (user) => {
  const subject = 'Welcome to TeamUpHub!';
  
  const message = `Welcome to TeamUpHub, ${user.firstName}!\n\nYour account has been created successfully. Start exploring teams and projects now!\n\nBest regards,\nThe TeamUpHub Team`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${subject}</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                margin: 0;
                padding: 0;
                background-color: #f4f4f4;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                padding: 20px;
                border-radius: 10px;
                box-shadow: 0 0 20px rgba(0,0,0,0.1);
                margin-top: 20px;
            }
            .header {
                text-align: center;
                padding: 20px 0;
                border-bottom: 1px solid #eee;
            }
            .logo {
                font-size: 28px;
                font-weight: bold;
                color: #6366f1;
                margin-bottom: 10px;
            }
            .content {
                padding: 30px 0;
                text-align: center;
            }
            .welcome-message {
                font-size: 24px;
                color: #333;
                margin-bottom: 20px;
            }
            .button {
                display: inline-block;
                padding: 12px 30px;
                background-color: #6366f1;
                color: white;
                text-decoration: none;
                border-radius: 5px;
                margin: 20px 0;
                font-weight: bold;
            }
            .features {
                text-align: left;
                margin: 30px 0;
            }
            .feature {
                margin: 15px 0;
                padding: 15px;
                background-color: #f8f9ff;
                border-radius: 8px;
            }
            .footer {
                text-align: center;
                padding: 20px 0;
                border-top: 1px solid #eee;
                color: #999;
                font-size: 14px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="logo">TeamUpHub</div>
                <p>Your collaboration platform</p>
            </div>
            <div class="content">
                <h2 class="welcome-message">Welcome, ${user.firstName}! 🎉</h2>
                <p>Your account has been created successfully. You're now part of the TeamUpHub community!</p>
                
                <a href="${process.env.CLIENT_URL}/dashboard" class="button">Get Started</a>
                
                <div class="features">
                    <div class="feature">
                        <strong>🚀 Join Teams</strong><br>
                        Find and join teams that match your skills and interests.
                    </div>
                    <div class="feature">
                        <strong>💼 Freelance Projects</strong><br>
                        Browse and bid on exciting freelance opportunities.
                    </div>
                    <div class="feature">
                        <strong>🤝 Build Your Network</strong><br>
                        Connect with like-minded professionals and grow your career.
                    </div>
                </div>
                
                <p>If you have any questions, feel free to reach out to our support team.</p>
            </div>
            <div class="footer">
                <p>&copy; 2024 TeamUpHub. All rights reserved.</p>
                <p>This is an automated email, please do not reply.</p>
            </div>
        </div>
    </body>
    </html>
  `;

  await sendEmail({
    email: user.email,
    subject,
    message,
    html,
  });
};

// Send team invitation email
const sendTeamInvitationEmail = async (user, team, inviter) => {
  const subject = `You've been invited to join ${team.name}`;
  
  const message = `Hi ${user.firstName},\n\n${inviter.firstName} ${inviter.lastName} has invited you to join the team "${team.name}" on TeamUpHub.\n\nTeam Description: ${team.description}\n\nClick the link below to view and accept the invitation:\n${process.env.CLIENT_URL}/teams/${team._id}\n\nBest regards,\nThe TeamUpHub Team`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${subject}</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                margin: 0;
                padding: 0;
                background-color: #f4f4f4;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                padding: 20px;
                border-radius: 10px;
                box-shadow: 0 0 20px rgba(0,0,0,0.1);
                margin-top: 20px;
            }
            .header {
                text-align: center;
                padding: 20px 0;
                border-bottom: 1px solid #eee;
            }
            .logo {
                font-size: 28px;
                font-weight: bold;
                color: #6366f1;
                margin-bottom: 10px;
            }
            .content {
                padding: 30px 0;
            }
            .team-info {
                background-color: #f8f9ff;
                padding: 20px;
                border-radius: 8px;
                margin: 20px 0;
            }
            .button {
                display: inline-block;
                padding: 12px 30px;
                background-color: #6366f1;
                color: white;
                text-decoration: none;
                border-radius: 5px;
                margin: 20px 0;
                font-weight: bold;
            }
            .footer {
                text-align: center;
                padding: 20px 0;
                border-top: 1px solid #eee;
                color: #999;
                font-size: 14px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="logo">TeamUpHub</div>
                <p>Your collaboration platform</p>
            </div>
            <div class="content">
                <h2>Team Invitation 🤝</h2>
                <p>Hi ${user.firstName},</p>
                <p><strong>${inviter.firstName} ${inviter.lastName}</strong> has invited you to join their team on TeamUpHub!</p>
                
                <div class="team-info">
                    <h3>${team.name}</h3>
                    <p><strong>Category:</strong> ${team.category}</p>
                    <p><strong>Description:</strong> ${team.description}</p>
                </div>
                
                <div style="text-align: center;">
                    <a href="${process.env.CLIENT_URL}/teams/${team._id}" class="button">View Team</a>
                </div>
                
                <p>Join the team to start collaborating on exciting projects!</p>
            </div>
            <div class="footer">
                <p>&copy; 2024 TeamUpHub. All rights reserved.</p>
                <p>This is an automated email, please do not reply.</p>
            </div>
        </div>
    </body>
    </html>
  `;

  await sendEmail({
    email: user.email,
    subject,
    message,
    html,
  });
};

module.exports = {
  sendEmail,
  sendOTPEmail,
  sendWelcomeEmail,
  sendTeamInvitationEmail,
};