import express from "express";
import pool from "../config/db.js"; // your pool config
const router = express.Router();

router.post("/loans", async (req, res) => {
    try {
        const {
            firstName, lastName, middleName, phone, email,
            maritalStatus, dob, homeOwner, country, city,
            homeAddress, employmentStatus, jobRole, income,
            loanAmount, loanDuration, loanPurpose
        } = req.body;

        const query = `
            INSERT INTO loans (
                first_name, last_name, middle_name, phone, email,
                marital_status, date_of_birth, home_owner, country, city,
                home_address, employment_status, job_role, income,
                loan_amount, loan_duration, loan_purpose
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
            RETURNING id
        `;

        const values = [
            firstName, lastName, middleName, phone, email,
            maritalStatus, dob, homeOwner, country, city,
            homeAddress, employmentStatus, jobRole, income,
            loanAmount, loanDuration, loanPurpose
        ];

        const result = await pool.query(query, values);

        // After submission, render loans partial again inside dashboard
        res.render("dashboard/partials/loans", {
            user: req.session.user,
            success: "Loan application submitted successfully!",
            error: null
        });
    } catch (err) {
        console.error(err);
        res.render("dashboard/partials/loans", {
            user: req.session.user,
            success: null,
            error: "Failed to submit loan application. Please try again."
        });
    }
});

export default router;
