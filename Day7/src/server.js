require("dotenv").config();

const mongoose = require("mongoose");

const app = require("./app");
const connectToDb = require("./config/database")

connectToDb();
app.listen(3000,()=>{
    console.log("server is running on port 3000");
});

