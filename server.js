require('dotenv').config();
const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use static files
app.use(express.static(path.join(__dirname, 'public')));

// Homepage
app.get('/', (req, res) => {
  res.render('index', { title: 'Sahara Technology', activePage: 'home' });
});

// About Us
app.get('/about-us', (req, res) => {
  res.render('about', { title: 'About Us | Sahara Technology', activePage: 'about' });
});

// CCTV & Surveillance Systems
app.get('/cctv-system', (req, res) => {
  res.render('cctv-system', { title: 'CCTV System in UAE | Sahara Technology', activePage: 'cctv-system' });
});

// Video Conference System
app.get('/services/video-conference-system', (req, res) => {
  res.render('services/video-conference-system', { title: 'Video Conference System in UAE | Sahara Technology', activePage: 'video-conference-system' });
});

// Audio Visual Solutions
app.get('/services/audio-visual-solutions', (req, res) => {
  res.render('services/audio-visual-solutions', { title: 'Audio Visual Solutions in UAE | Sahara Technology', activePage: 'audio-visual-solutions' });
});

// Public Address System
app.get('/services/public-address-system', (req, res) => {
  res.render('services/public-address-system', { title: 'Public Address System in UAE | Sahara Technology', activePage: 'public-address-system' });
});

// Access Control System
app.get('/access-control-system', (req, res) => {
  res.render('access-control-system', { title: 'Access Control System in UAE | Sahara Technology', activePage: 'access-control-system' });
});

// Structured Cabling System
app.get('/structured-cabling-system', (req, res) => {
  res.render('structured-cabling-system', { title: 'Structured Cabling System in UAE | Sahara Technology', activePage: 'structured-cabling-system' });
});

// Network Security & Firewall
app.get('/network-security-firewall', (req, res) => {
  res.render('network-security-firewall', { title: 'Network Security & Firewall in UAE | Sahara Technology', activePage: 'network-security-firewall' });
});

// IP & Hybrid PABX
app.get('/ip-hybrid-pabx', (req, res) => {
  res.render('ip-hybrid-pabx', { title: 'IP & Hybrid PABX in UAE | Sahara Technology', activePage: 'ip-hybrid-pabx' });
});

// Anti-Theft System
app.get('/anti-theft-system', (req, res) => {
  res.render('anti-theft-system', { title: 'Anti-Theft System in UAE | Sahara Technology', activePage: 'anti-theft-system' });
});

// SMATV System
app.get('/smatv-system', (req, res) => {
  res.render('smatv-system', { title: 'SMATV System in UAE | Sahara Technology', activePage: 'smatv-system' });
});

// Parse JSON bodies (as sent by API clients)
app.use(express.json());
// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Wireless Networking & Hotspot
app.get('/wireless-networking-hotspot', (req, res) => {
  res.render('wireless-networking-hotspot', { title: 'Wireless Networking & Hotspot in UAE | Sahara Technology', activePage: 'wireless-networking-hotspot' });
});

// Support Page
app.get('/support', (req, res) => {
  res.render('support', { title: 'Support & Technical Assistance | Sahara Technology', activePage: 'support' });
});

// Support Callback API
app.post('/api/support-callback', (req, res) => {
  const { fullName, email, mobile, service, supportType, callbackTime, message } = req.body;
  
  // Basic validation on server-side
  if (!fullName || !email || !mobile || !service || !supportType || !message) {
    return res.status(400).json({ success: false, error: 'Please fill in all required fields.' });
  }

  // TODO: Implement email sending logic or database storage here
  // Currently, we just log the request
  console.log('--- New Support Request ---');
  console.log(`Name: ${fullName}`);
  console.log(`Email: ${email}`);
  console.log(`Mobile: ${mobile}`);
  console.log(`Service: ${service}`);
  console.log(`Type: ${supportType}`);
  console.log(`Time: ${callbackTime || 'N/A'}`);
  console.log(`Message: ${message}`);
  console.log('---------------------------');

  return res.json({ success: true, message: 'Your support request has been received. Our team will contact you shortly.' });
});

// Contact Us Page
app.get('/contact-us', (req, res) => {
  res.render('contact', { title: 'Contact Us | Sahara Technology', activePage: 'contact' });
});

// Legal Pages
app.get('/privacy-policy', (req, res) => {
  res.render('privacy', { title: 'Privacy Policy | Sahara Technology', activePage: 'privacy' });
});

app.get('/terms-conditions', (req, res) => {
  res.render('terms', { title: 'Terms & Conditions | Sahara Technology', activePage: 'terms' });
});

// Contact Us API
app.post('/api/contact-message', async (req, res) => {
  const { fullName, email, mobile, company, service, message } = req.body;
  
  if (!fullName || !email || !mobile || !service || !message) {
    return res.status(400).json({ success: false, error: 'Please fill in all required fields.' });
  }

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
      replyTo: email,
      subject: 'New Website Enquiry - Sahara Technology',
      text: `New Contact Us Enquiry\n\nFull Name: ${fullName}\nEmail Address: ${email}\nPhone Number: ${mobile}\nCompany Name: ${company || 'N/A'}\nService Required: ${service}\n\nMessage:\n${message}`
    };

    await transporter.sendMail(mailOptions);

    console.log(`--- Email successfully sent for enquiry from ${fullName} ---`);

    return res.json({ success: true, message: 'Your message has been sent successfully. We will get back to you soon.' });
  } catch (error) {
    console.error('Email sending error:', error);
    return res.status(500).json({ success: false, error: 'Failed to send message. Please try again later.' });
  }
});

// Support Callback API
app.post('/api/support-callback', async (req, res) => {
  const { fullName, companyName, email, mobile, country, service, supportType, callbackTime, message } = req.body;
  
  if (!fullName || !email || !mobile || !service || !supportType || !message) {
    return res.status(400).json({ success: false, error: 'Please fill in all required fields.' });
  }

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
      replyTo: email,
      subject: 'New Support Callback Request - Sahara Technology',
      text: `New Support Callback Request\n\nFull Name: ${fullName}\nCompany Name: ${companyName || 'N/A'}\nEmail Address: ${email}\nMobile Number: ${mobile}\nCountry: ${country || 'N/A'}\nService / System: ${service}\nSupport Type: ${supportType}\nPreferred Callback Time: ${callbackTime || 'N/A'}\n\nMessage / Issue Details:\n${message}`
    };

    await transporter.sendMail(mailOptions);

    console.log(`--- Support Callback email successfully sent for ${fullName} ---`);

    return res.json({ success: true, message: 'Your support request has been received. Our team will contact you shortly.' });
  } catch (error) {
    console.error('Support email sending error:', error);
    return res.status(500).json({ success: false, error: 'Failed to send support request. Please try again later.' });
  }
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});