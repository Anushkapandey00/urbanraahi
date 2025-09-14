const router = require("express").Router();
const bookCtrl = require("../controllers/booking.controller");
const { verifyToken, requireRole } = require("../middlewares/auth");

router.post("/", verifyToken, bookCtrl.createBooking);
router.get("/me", verifyToken, bookCtrl.getUserBookings);

// admin only
router.get("/", verifyToken, requireRole("admin"), bookCtrl.getAllBookings);
router.put("/:id/status", verifyToken, requireRole("admin"), bookCtrl.updateBookingStatus);

module.exports = router;
