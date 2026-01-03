import express from "express";
const router = express.Router();

// Middleware to ensure user is authenticated
function ensureAuth(req, res, next) {
    if (!req.session.user) return res.status(401).send("Unauthorized");
    req.user = req.session.user;
    next();
}

// Make `user` available in all EJS views
router.use((req, res, next) => {
    res.locals.user = req.session.user;
    next();
});

// Dashboard child routes
router.get("/home", ensureAuth, (req, res) => {
    res.render("dashboard/partials/home", { user: req.user });
});

// ===1 for partials profitRrd.ejs

router.get("/loans", ensureAuth, (req, res) => {
    // Pass success and error as null initially
    res.render("dashboard/partials/loans", { user: req.user, success: null, error: null });
});

// ===2 for partials profitRrd.ejs

router.get("/subscribe", ensureAuth, (req, res) => {
    res.render("dashboard/partials/subscribe", { user: req.user });
});

// ===3 for partials profitRrd.ejs
router.get("/profitRrd", ensureAuth, (req, res) => {
    res.render("dashboard/partials/profitRrd", { user: req.user });
});


// ===4 for partials TrHistory.ejs
router.get("/TrHistory", ensureAuth, (req, res) => {
    res.render("dashboard/partials/TrHistory", { user: req.user });
});

// ===4 for partials TradRom.ejs
router.get("/TradRom", ensureAuth, (req, res) => {
    res.render("dashboard/partials/TradRom", { user: req.user });
});

// ===4 for partials TrHistory.ejs
router.get("/TradRom", ensureAuth, (req, res) => {
    res.render("dashboard/partials/TradRom", { user: req.user });
});
// ===5 for partials CrExh.ejs
router.get("/CrExh", ensureAuth, (req, res) => {
    res.render("dashboard/partials/CrExh", { user: req.user });
});
// ===6 for partials Tradcopy.ejs
router.get("/Tradcopy", ensureAuth, (req, res) => {
    res.render("dashboard/partials/Tradcopy", { user: req.user });
});


// ===7 for partials RUsers.ejs
router.get("/RUsers", ensureAuth, (req, res) => {
    res.render("dashboard/partials/RUsers", { user: req.user });
});


// ===7 for partials Help_Supp.ejs
router.get("/Help_Supp", ensureAuth, (req, res) => {
    res.render("dashboard/partials/Help_Supp", { user: req.user });
});







export default router;
