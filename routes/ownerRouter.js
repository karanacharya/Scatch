const epxress = require("express");
const router = epxress.Router();
const ownerModel = require("../models/owner-model");
const isLoggedIn = require("../middlewares/isLoggedIn");
const isOwner = require("../middlewares/isOwner")

 
  router.post("/create", async function (req, res) {
     let owners = await ownerModel.find();
     if(owners.length > 0){
        return res.status(501).send("You are not authorized to create a New owner");
     }

     let{password,email,fullname} = req.body;

     let createdowner = await ownerModel.create({
        fullname,
        email,
        password
     })
     res.send(createdowner);

  });



router.get("/admin", isLoggedIn, isOwner, function (req, res) {
   let success = req.flash("success");
   let error = req.flash("error");
   res.render('createproducts', { success, error }); 
});



router.get("/allproducts", async function (req, res) {    
   let ownersproduct = await ownerModel.findOne().populate('product');
   let products = ownersproduct.product;
   res.render('OwnersProducts', {products})   
});

module.exports = router;
