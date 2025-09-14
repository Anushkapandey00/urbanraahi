const router = require("express").Router();
const adminController = require("../controllers/admin.controller");
const { verifyToken, isAdmin } = require("../middlewares/auth");
// Auth
router.post("/register", adminController.register);
router.post("/login", adminController.login);

// Admin powers
router.put("/ban-user/:userId", verifyToken, isAdmin, adminController.banUser);
router.put("/unban-user/:userId", verifyToken, isAdmin, adminController.unbanUser);
router.get("/users", verifyToken, isAdmin, adminController.getAllUsers);
// Trip Management
router.post("/trips", verifyToken, isAdmin, adminController.addTrip);
router.put("/trips/:tripId", verifyToken, isAdmin, adminController.updateTrip);
router.delete("/trips/:tripId", verifyToken, isAdmin, adminController.deleteTrip);
router.get("/trips", verifyToken, isAdmin, adminController.getAllTrips);


module.exports = router;
