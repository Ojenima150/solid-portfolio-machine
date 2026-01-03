import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import session from "express-session";
import nodemailer from "nodemailer";


import authRoutes from "./routes/auth.js";
import dashboardRoutes from "./routes/dashboard.js";
import contactRoute from "./routes/contact.js";
import forgotPasswordRouter from "./routes/forgotPassword.js";

// ========controll All partials folder 
import dashboardPartials from "./routes/dashboardPartials.js";
import loansRouter from "./routes/loans.js"; // import your loans routes





dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// -------------------------
// TEMPLATE ENGINE
// -------------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// -------------------------
// STATIC FILES
// -------------------------
app.use(express.static(path.join(__dirname, "public")));

// -------------------------
// BODY PARSERS
// -------------------------
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// -------------------------
// SESSION CONFIGURATION (IMPORTANT)
// -------------------------
app.use(
  session({
    secret: "supersecretkey123",
    resave: false,
    saveUninitialized: false,
  })
);

// -------------------------
// USER SESSION LOADER
// Makes req.user available everywhere
// -------------------------
app.use((req, res, next) => {
  if (req.session.user) {
    req.user = req.session.user;
  }
  next();
});

// -------------------------
// PUBLIC ROUTES
// -------------------------
app.get("/", (req, res) => res.render("index"));
app.get("/about", (req, res) => res.render("compnet/about"));
app.get("/contact", (req, res) => res.render("compnet/contact"));

// -------------------------
// AUTH ROUTES
// -------------------------
app.use("/auth", authRoutes);
app.use("/auth", forgotPasswordRouter);
app.use("/dashboard/partials", dashboardPartials);
app.use("/contact", contactRoute);


// ========= controll All partials childer ===
app.use("/", loansRouter);  // all /loans routes in loans.js will work









// -------------------------
// DASHBOARD ROUTES (PROTECTED)

app.use("/dashboard", dashboardRoutes);

// -------------------------
// START SERVER
// -------------------------
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
