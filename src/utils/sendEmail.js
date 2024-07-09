import nodemailer from "nodemailer";

const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    host: "smtp.gmail.com",
    port: 587, // or 465 for SSL
    secure: false,
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // const transporter = nodemailer.createTransport({
  //   host: "your_smtp_host",
  //   port: 587, // or 465 for SSL
  //   secure: false, // true for 465, false for other ports
  //   auth: {
  //     user: "your_email@example.com",
  //     pass: "your_email_password",
  //   },
  // });

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: options.to,
    subject: options.subject,
    text: options.text,
  };
  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.log(error.message);
  }
};

export default sendEmail;
