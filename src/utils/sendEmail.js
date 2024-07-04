// import createHttpError from "http-errors";
// import nodemailer from "nodemailer";

// const sendEmail = async (email, subject, text) => {
//   try {
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USERNAME,
//         pass: process.env.EMAIL_PASSWORD,
//       },
//     });

//     await transporter.sendMail({
//       from: process.env.EMAIL_USERNAME,
//       to: email,
//       subject: subject,
//       text: text,
//     });
//     console.log("Email sent successfully");
//   } catch (error) {
//     return next(createHttpError(500, "Email not sent"));
//   }
// };

// export default sendEmail;

import nodemailer from "nodemailer";

const sendEmail = async (to, subject, html) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "kunalsingh00523@gmail.com", // Replace with your email
      pass: "Kunnu@123", // Replace with your email password
    },
  });

  const mailOptions = {
    from: "kunalsingh00523@gmail.com", // Replace with your email
    to,
    subject,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

export default sendEmail;
