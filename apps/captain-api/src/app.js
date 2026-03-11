require("dotenv").config();
const captainRoutes = require("./routes/captain.routes");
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

    app.use("/", captainRoutes);

    app.listen(3002, () => {

        console.log("Captain Server Running On PORT 3002");

    });

};

startServer();

module.exports = app;