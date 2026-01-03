// routes/auth.js
import express from "express";
import bcryptjs from "bcryptjs";
import pool from "../config/db.js";
import countries from "../Data/countries.js";

const router = express.Router();

// =====================
// GET Login Page
// =====================
router.get("/login", (req, res) => {
  res.render("auth/login", { message: null, old: {} });
});

// =====================
// POST Login
// =====================
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1 LIMIT 1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.render("auth/login", {
        message: "Email not found",
        old: { email }
      });
    }

    const user = result.rows[0];
    const match = await bcryptjs.compare(password, user.password);

    if (!match) {
      return res.render("auth/login", {
        message: "Incorrect password",
        old: { email }
      });
    }

    // ========= STORE USER IN SESSION =========
    req.session.user = {
      id: user.id,
      username: user.username,
      fullname: user.fullname,
      email: user.email,
      country: user.country,
      currency: user.currency,
      referral: user.referral
    };

    // Go to dashboard
    return res.redirect("/dashboard");

  } catch (err) {
    console.error(err);
    return res.render("auth/login", {
      message: "Something went wrong",
      old: { email }
    });
  }
});

// =====================
// GET Register Page
// =====================
router.get("/register", (req, res) => {
  res.render("auth/register", {
    old: {},
    countries,
    message: null
  });
});

// =====================
// POST Register
// =====================
router.post("/register", async (req, res) => {
  const {
    username,
    fullname,
    email,
    phone,
    password,
    confirmPassword,
    country,
    currency,
    referral
  } = req.body;

  if (password !== confirmPassword) {
    return res.render("auth/register", {
      old: req.body,
      countries,
      message: "Passwords do not match!"
    });
  }

  try {
    // Check for existing username or email
    const checkQuery =
      "SELECT * FROM users WHERE username = $1 OR email = $2 LIMIT 1";
    const checkResult = await pool.query(checkQuery, [username, email]);

    if (checkResult.rows.length > 0) {
      return res.render("auth/register", {
        old: req.body,
        countries,
        message: "Username or email already exists!"
      });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const query = `
      INSERT INTO users (username, fullname, email, phone, password, country, currency, referral)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING id
    `;
    const values = [
      username,
      fullname,
      email,
      phone,
      hashedPassword,
      country,
      currency,
      referral || null
    ];

    await pool.query(query, values);

    // Redirect to login
    return res.redirect("/auth/login");

  } catch (err) {
    console.error(err);
    return res.render("auth/register", {
      old: req.body,
      countries,
      message: "Error: could not register user, try again!"
    });
  }
});

// =====================
// LOGOUT ROUTE
// =====================
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/auth/login");
  });
});

export default router;
