import express from "express";
import crypto from "crypto";
import pool from "../config/db.js";
import nodemailer from "nodemailer";

const router = express.Router();

// Show forgot password form
router.get("/forgot-password", (req, res) => {
  res.render("auth/forgotPassword", { message: null, error: null });
});

// Handle forgot password form submission
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  try {
    // 1️⃣ Check if user exists
    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.render("auth/forgotPassword", {
        message: null,
        error: "Email not found",
      });
    }

    // 2️⃣ Generate token + expiry (1 hour)
    const token = crypto.randomBytes(32).toString("hex");
    const tokenExpiry = new Date(Date.now() + 3600000); // 1 hour

    // 3️⃣ Save token + expiry to DB
    await pool.query(
      `UPDATE users 
       SET reset_token = $1, reset_token_expiry = $2 
       WHERE email = $3`,
      [token, tokenExpiry, email]
    );

    // 4️⃣ Send email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const resetLink = `http://localhost:${process.env.PORT}/reset-password/${token}`;

    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "HunbleFX Password Reset",
      html: `
        <p>You requested a password reset.</p>
        <p>Click the link below to reset your password:</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>This link expires in 1 hour.</p>
      `,
    });

    return res.render("auth/forgotPassword", {
      message: "Check your email for the reset link.",
      error: null,
    });

  } catch (err) {
    console.error(err);
    return res.render("auth/forgotPassword", {
      message: null,
      error: "Something went wrong. Try again later.",
    });
  }
});

export default router;
