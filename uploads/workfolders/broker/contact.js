import express from "express";
import nodemailer from "nodemailer";
import pool from "../config/db.js";  // <-- import the connection

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // 1️⃣ Store message in the database
    await pool.query(
      "INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3)",
      [name, email, message]
    );

    // 2️⃣ Send email to admin
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
      }
    });

    await transporter.sendMail({
      from: email,
      to: process.env.MAIL_USER,
      subject: `New Contact Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    });

    // Optional auto-reply
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "We received your message!",
      text: `Hi ${name}, thanks for contacting us. We'll reply shortly.`
    });

    // 3️⃣ Render index with success message
    res.render("index", { successMsg: "Message sent successfully!", errorMsg: null });
  } catch (err) {
    console.error(err);
    res.render("index", { successMsg: null, errorMsg: "Message sending failed. Please try again." });
  }
});

export default router;
