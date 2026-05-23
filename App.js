const express = require("express");
const app = express();

require('./DB/db')
const router = require('./Router/router');

app.use(express.json());

app.use("/api", router);


app.listen(8933, () => {
    console.log("port live on 8933")
});