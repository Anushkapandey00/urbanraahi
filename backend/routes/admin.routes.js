const router = require("express").Router();
const adminController = require("../controllers/admin.controller");
const { verifyToken, isAdmin } = require("../middlewares/auth");

// Admin Registration & Login
router.post("/register", adminController.register);
router.post("/login", adminController.login);

// Admin-only route (extra powers)
router.post("/add-trip", verifyToken, isAdmin, adminController.addTrip);

module.exports = router;
