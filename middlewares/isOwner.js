const ownerModel = require("../models/owner-model");

const isOwner = async function(req,res,next){
    let owners = await ownerModel.find({email: req.user.email});

    if(!owners || owners.length === 0){
       req.flash("error","You are not authorized to Access Admin routes");
       return res.redirect("/shop");
    }
   
    next();

}

module.exports = isOwner;
