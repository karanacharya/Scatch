const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const {generateToken}= require("../utils/generateToken")

const userModel = require("../models/user-model");

//Route to Register a user
module.exports.registerUser = async function (req, res) {
  try {
    let { fullname, email, password } = req.body;

     //check if the user exists
     let user = await userModel.findOne({email});
     if(user) {
       req.flash("error", "User already exists");
       return res.redirect("/");
     }


    bcrypt.genSalt(10, function (err, salt) {
      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) return res.send(err.message);
        else {
          let user = await userModel.create({
            email,
            password: hash,
            fullname,
          });

          //setting up jwt token
            let token = generateToken(user);
            res.cookie("token", token);
            req.flash("success", "Account created successfully, Login to continue");
            res.redirect("/");
          
        }
      });
    });
  } catch (error) {
    console.log(error.message);
  }
}

//Route to Login a user.    
module.exports.loginUser = async function(req,res){
    const { email, password} = req.body;

    let user = await userModel.findOne({email});
    if(!user) {
       req.flash("error", "Invalid credentials");
       return res.redirect("/");
     }

     bcrypt.compare(password, user.password, function(err, result){
        if(result){
            let token = generateToken(user);
            res.cookie("token", token)
            req.flash("success","Logged in successfully");
            res.redirect("/shop");
        }
        else{
            req.flash("error", "Invalid credentials");
            return res.redirect("/");
        }
     })

}

module.exports.logoutUser = async function(req,res){
    res.cookie("token", "");
    req.flash("error", "Logged out successfully");
    res.redirect("/");
}