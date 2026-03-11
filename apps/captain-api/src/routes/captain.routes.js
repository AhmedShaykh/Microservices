const captainController = require("../controllers/captain.controller");
const authMiddleware = require("../middleware/auth.middleware");
const express = require("express");

const router = express.Router();

router.post("/register", captainController.register);

router.post("/login", captainController.login);

router.get("/logout", captainController.logout);

router.get("/profile", authMiddleware.captainAuth, captainController.profile);

router.put("/toggle-availability", authMiddleware.captainAuth, captainController.toggleAvailability);

router.get("/new-ride", authMiddleware.captainAuth, captainController.waitForNewRide);

module.exports = router;