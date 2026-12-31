const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendNewAdmissionAlert(student) {
  const mailOptions = {
    from: `"Rias College Portal" <${process.env.EMAIL_USER}>`,
    to: process.env.OWNER_EMAIL || process.env.EMAIL_USER,
    subject: `New Admission: ${student.fullName} (${student.admissionNumber})`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
        <div style="background: #b91c1c; color: #ffffff; padding: 16px 20px;">
          <h2 style="margin: 0;">New Student Admission Received</h2>
          <p style="margin: 4px 0 0; color: #fef3c7;">Rias Technical Training College</p>
        </div>
        <div style="padding: 20px; color: #262223;">
          <p>A new student has registered via the online portal:</p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Admission No:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${student.admissionNumber}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Full Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${student.fullName}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Course:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${student.course}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${student.email}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${student.phone || 'N/A'}</td></tr>
          </table>
          <p style="margin-top: 16px; font-size: 13px; color: #57534e;">Log in to the Admin Panel to verify M-Pesa fee payment and manage enrollment status.</p>
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
}

module.exports = { sendNewAdmissionAlert };
