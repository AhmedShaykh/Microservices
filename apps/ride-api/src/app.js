require("dotenv").config();
const rideRoutes = require("./routes/ride.routes");
const connectToDB = require("./config/database");
const cookieParser = require("cookie-parser");
const rabbitMq = require("./service/rabbit");
const express = require("express");

const app = express();

async function startServer() {

    await connectToDB();

    await rabbitMq.connect();

    app.use(express.json());

    app.use(cookieParser());

    app.use(express.urlencoded({ extended: false }));

    app.use("/", rideRoutes);

    app.listen(3003, () => {

        console.log("Ride Server Is Running On PORT 3003");

    });

};

startServer();

module.exports = app;