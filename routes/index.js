const express = require("express");
const router = express.Router();
const isLoggedIn = require("../middlewares/isLoggedIn");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model");
const e = require("connect-flash");

router.get("/", function (req, res) {
  let error = req.flash("error");
  let success = req.flash("success");
  res.render("index", { error, success, loggedin: false });
});


//shop route
router.get("/shop", isLoggedIn, async function (req, res) {

  let success = req.flash("success");
  let error = req.flash("error");
  let products = await productModel.find()

  res.render("shop", { success, products , error});
});



//cart route
router.get('/shop/cart', isLoggedIn, async function (req, res) {
  let products = await userModel.findOne({ email: req.user.email }).populate('cart');
  let items = products.cart;
  let MRP = 0;
  let platformfee = 0;
  let discount = 0;
   items.forEach(element => {
      MRP += Number(element.price);
      discount += Number(element.discount);
   });

   if(MRP != 0){
     platformfee = 20;
   }
     const bill = MRP - discount + platformfee ;
   
  res.render('cart', { products: products.cart, bill, MRP , discount, platformfee });
})


//add to cart
router.get("/addtocart/:productId", isLoggedIn, async function (req, res) {
  let user = await userModel.findOne({ email: req.user.email });
  user.cart.push(req.params.productId);
  await user.save();

  req.flash("success", "Added to cart successfully");
  res.redirect('/shop');
})


//removing a product from a cart
router.get("/removefromcart/:productId", isLoggedIn, async function (req, res) {
  let user = await userModel.findOne({ email: req.user.email });
  const productId = req.params.productId.toString();
  const index = user.cart.findIndex(id => id.toString() === productId);

  if (index !== -1) {
    user.cart.splice(index, 1); // removes only ONE occurrence
  }
  await user.save();

  req.flash("success", "Added to cart successfully");
  res.redirect('/shop/cart');
})


//placing a order
router.get('/shop/placeorder', isLoggedIn, async function (req, res) {
  let user = await userModel.findOne({ email: req.user.email });
  if (user) {
    user.cart = [];
    await user.save();
  }
  req.flash('success', 'Congratulations 🎊🎉 Your order are placed.');
  res.redirect('/shop');
})





module.exports = router;
