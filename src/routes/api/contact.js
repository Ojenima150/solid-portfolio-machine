import express from 'express';
import pool from '../../config/db.js';
import nodemailer from 'nodemailer';

const router = express.Router();

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false });
  }

  try {
    await pool.query(
      'INSERT INTO contacts(name,email,message,created_at) VALUES($1,$2,$3,NOW())',
      [name, email, message]
    );

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.ADMIN_EMAIL,
        pass: process.env.GOOGLE_APP_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.ADMIN_EMAIL,
      to: process.env.ADMIN_EMAIL,
      subject: `New message from ${name}`,
      text: `${message}\n\nReply to: ${email}`
    });

    res.json({ success: true });
  } catch (err) {
    console.error('Contact save failed:', err);
    res.status(500).json({ success: false });
  }
});

export default router;














// import express from 'express';
// import pool from '../../config/db.js';
// const router = express.Router();

// router.post('/', async (req, res) => {
//   const { name, email, message } = req.body;
//   try {
//     await pool.query(
//       'INSERT INTO contacts(name,email,message,created_at) VALUES($1,$2,$3,NOW())',
//       [name, email, message]
//     );


//     try {
//       const { default: nodemailer } = await import('nodemailer');
//       const transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//           user: process.env.ADMIN_EMAIL,
//           pass: process.env.GOOGLE_APP_PASS
//         }
//       });

//       await transporter.sendMail({
//         from: process.env.ADMIN_EMAIL,
//         to: process.env.ADMIN_EMAIL,
//         subject: `New message from ${name}`,
//         text: `${message}\n\nReply to: ${email}`
//       });
//     } catch (mailErr) {
//       console.warn('nodemailer not available or email failed:', mailErr?.message || mailErr);
//     }

//     res.json({ success: true });
//   } catch (err) {
//     console.error('Contact save failed:', err);
//     res.status(500).json({ success: false });
//   }
// });

// export default router;