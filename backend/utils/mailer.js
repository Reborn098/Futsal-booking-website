const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

const sendConfirmationEmail = (to, name, date, time) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Futsal Booking Confirmed",
    text: `Hi ${name}, your booking has been confirmed for ${date} at ${time}. Enjoy your match!`
  };

  return transporter.sendMail(mailOptions);
};

const sendInvoiceEmail = (to, bookingDetails) => {
  const { name, date, time, court, amount, bookingId } = bookingDetails;
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: `Invoice for Booking #${bookingId}`,
    html: `
      <h2>Futsal Booking Invoice</h2>
      <p>Hello ${name},</p>
      <table border="1"><tr><td>Booking ID</td><td>${bookingId}</td></tr><tr><td>Date</td><td>${date}</td></tr><tr><td>Time</td><td>${time}</td></tr><tr><td>Court</td><td>${court}</td></tr><tr><td>Amount</td><td>Rs. ${amount}</td></tr></table>
    `
  };

  return transporter.sendMail(mailOptions);
};

module.exports = { sendConfirmationEmail, sendInvoiceEmail };
