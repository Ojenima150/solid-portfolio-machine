router.get("/partials/profitRrd", async (req, res) => {
  try {
    const userId = req.session.user.id;

    const result = await pool.query(
      "SELECT * FROM roi_history WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );

    res.render("dashboard/partials/profitRrd", { roiList: result.rows });

  } catch (err) {
    console.log(err);
    res.send("Error loading profit history");
  }
});
