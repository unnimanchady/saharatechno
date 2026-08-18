const nodemailer = require('nodemailer');
const fs = require('fs');

async function createAccount() {
  let testAccount = await nodemailer.createTestAccount();
  const envContent = `SMTP_HOST=${testAccount.smtp.host}
SMTP_PORT=${testAccount.smtp.port}
SMTP_USER=${testAccount.user}
SMTP_PASS=${testAccount.pass}
`;
  fs.writeFileSync('.env', envContent);
  console.log('Test account created and written to .env');
}

createAccount();
