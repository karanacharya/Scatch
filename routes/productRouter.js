const express = require("express");
const router = express.Router();
const upload = require("../config/multer-config");
const productModel = require("../models/product-model");
const ownerModel = require("../models/owner-model");

router.post("/create", upload.single("image"), async function (req, res) {
  try {
    let { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;

    let product = await productModel.create({
      image: req.file.buffer,
      name,
      price,
      discount,
      bgcolor,
      panelcolor,
      textcolor,
    });



    let owner = await ownerModel.findOne();
    console.log(owner);
    if(!owner){
      req.flash("error", "Owner not found");
      return res.redirect("/owners/admin");
    }
    console.log(product._id);
    owner.product.push(product.id);
    await owner.save();

    req.flash("success", "Product created successfully");
    res.redirect("/owners/admin");
  } catch (err) {
    console.error(err);
    req.flash("error", err.message);
    res.redirect("/owners/admin");
  }
});

module.exports = router;
