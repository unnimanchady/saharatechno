require('dotenv').config();
const nodemailer = require('nodemailer');

async function testSupportEmail() {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_PORT == 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const mailOptions = {
      from: `"Sahara Technology Website" <${process.env.SMTP_USER}>`,
      to: 'info@saharatechno.com',
      replyTo: 'supporttest@example.com',
      subject: 'New Support Callback Request - Sahara Technology',
      text: `New Support Callback Request\n\nFull Name: John Doe\nCompany Name: Doe Inc\nEmail Address: supporttest@example.com\nMobile Number: +971501234567\nCountry: UAE\nService / System: CCTV System\nSupport Type: Technical Issue\nPreferred Callback Time: Morning\n\nMessage / Issue Details:\nCamera is offline.`
    };

    let info = await transporter.sendMail(mailOptions);
    console.log("Support message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch(e) {
    console.error(e);
  }
}
testSupportEmail();
