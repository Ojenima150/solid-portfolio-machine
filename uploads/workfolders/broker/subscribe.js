import express from "express";
import pool from "../config/db.js";

const router = express.Router();

router.post("/subscribe-plan", async (req, res) => {
  try {
    const { name, minDeposit, amount } = req.body;

    // Assuming you store user id in session
    const userId = req.session.user.id;

    // INSERT new ROI record
    const insertQuery = `
      INSERT INTO roi_history (user_id, plan, amount, type)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;

    const values = [userId, name, amount, "Deposit"];

    const result = await pool.query(insertQuery, values);

    res.json({
      success: true,
      message: "Plan subscribed successfully!",
      data: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.json({
      success: false,
      message: "Something went wrong."
    });
  }
});

export default router;
