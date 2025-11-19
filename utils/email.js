// const nodemailer = require('nodemailer');

// const sendContactEmail = async (name, email, subject, message) => {
//   const transporter = nodemailer.createTransport({
//     host: process.env.EMAIL_HOST || 'smtp.gmail.com',
//     port: parseInt(process.env.EMAIL_PORT || '587'),
//     secure: false,
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   const adminEmail = process.env.ADMIN_EMAIL || 'admin@dataedgeinsights.com';

//   await transporter.sendMail({
//     from: process.env.EMAIL_USER,
//     to: adminEmail,
//     subject: `New Contact Message: ${subject}`,
//     html: `
//       <h2>New Contact Form Submission</h2>
//       <p><strong>Name:</strong> ${name}</p>
//       <p><strong>Email:</strong> ${email}</p>
//       <p><strong>Subject:</strong> ${subject}</p>
//       <p><strong>Message:</strong></p>
//       <p>${message}</p>
//     `,
//   });
// };

// module.exports = { sendContactEmail };


const nodemailer = require('nodemailer');

const sendContactEmail = async (name, email, subject, message) => {

  // Check env variables
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Email credentials are missing. Check EMAIL_USER and EMAIL_PASS in .env");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@dataedgeinsights.com';

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: adminEmail,
    subject: `New Contact Message: ${subject}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  });
};

module.exports = { sendContactEmail };
