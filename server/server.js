// const express= require ("express");
// const app = express();
// app.get('/',(req,res)=>{
//     res.send("hello from server");
// });
// app.listen(3000,()=>{
//     console.log("server is listening");
// });
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello from Server");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});