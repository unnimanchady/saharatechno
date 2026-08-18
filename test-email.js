require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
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
      replyTo: 'test@example.com',
      subject: 'New Website Enquiry - Sahara Technology',
      text: `New Contact Us Enquiry\n\nFull Name: Test\nEmail Address: test@test\nPhone Number: 123\nCompany Name: TestCo\nService Required: CCTV\n\nMessage:\nTest msg`
    };

    let info = await transporter.sendMail(mailOptions);
    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch(e) {
    console.error(e);
  }
}
testEmail();
