require("dotenv").config();
const userRoutes = require("./routes/user.routes");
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

    app.use("/", userRoutes);

    app.listen(3001, () => {

        console.log("User Server Is Running On PORT 3001");

    });

};

startServer();

module.exports = app;