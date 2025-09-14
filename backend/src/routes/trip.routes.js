const router = require("express").Router();
const tripController = require("../controllers/trip.controller");
const { verifyToken } = require("../middlewares/auth");
const multer = require('multer');
const upload=multer({
    storage:multer.memoryStorage(),
})

// Public routes (anyone can see)
router.get("/", tripController.getTrips);
router.get("/:tripId", tripController.getTripById);

// User-only (must login)
router.post("/:tripId/book", verifyToken,upload.single("v"), tripController.bookTrip);

module.exports = router;
