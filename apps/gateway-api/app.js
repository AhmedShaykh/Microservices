const expressProxy = require("express-http-proxy");
const express = require("express");

const app = express();

app.use("/user", expressProxy("http://localhost:3001"));

app.use("/captain", expressProxy("http://localhost:3002"));

app.use("/ride", expressProxy("http://localhost:3003"));

app.listen(3000, () => {

    console.log("Gateway Server Listening On PORT 3000");

});