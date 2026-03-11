const { setServers } = require("node:dns");
const mongoose = require("mongoose");

async function connectDB() {

    try {

        setServers(["1.1.1.1", "8.8.8.8"]);

        await mongoose.connect(process.env.DATABASE_URL);

        console.log("Ride API MongoDB Connected");

    } catch (err) {

        console.error("Ride API MongoDB Connection Error:", err);

        process.exit(1);

    }

};

module.exports = connectDB;