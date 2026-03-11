const { publishToQueue } = require("../service/rabbit");
const rideModel = require("../models/ride.model");

module.exports.createRide = async (req, res) => {

    try {

        const { pickup, destination } = req.body;

        if (!pickup || !destination) {

            return res.status(400).json({ message: "Pickup and destination are required" });

        }

        if (!req.user) {

            return res.status(401).json({ message: "Unauthorized" });

        }

        const newRide = await rideModel.create({
            user: req.user._id,
            pickup,
            destination
        });

        await publishToQueue("new-ride", JSON.stringify(newRide));

        res.status(201).json(newRide);

    } catch (error) {

        console.error(error);

        res.status(500).json({ message: "Failed to create ride" });

    }

};

module.exports.acceptRide = async (req, res) => {

    try {

        const { rideId } = req.params;

        const ride = await rideModel.findById(rideId);

        if (!ride) {

            return res.status(404).json({ message: "Ride not found" });

        }

        ride.status = "accepted";

        await ride.save();

        await publishToQueue("ride-accepted", JSON.stringify(ride));

        res.json(ride);

    } catch (error) {

        console.error(error);

        res.status(500).json({ message: "Failed to accept ride" });

    }

};