const express = require('express');
const app = express();

const cookieParser = require('cookie-parser');
const jwt = require("jsonwebtoken");
const path = require('path');
const db = require("./config/mongoose-connection");

const userRouter = require("./routes/userRouter")
const ownerRouter = require("./routes/ownerRouter")
const productRouter = require("./routes/productRouter")

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");


app.use("/users", userRouter)
app.use("/products", productRouter)
app.use("/owners", ownerRouter)



app.listen(3000);
