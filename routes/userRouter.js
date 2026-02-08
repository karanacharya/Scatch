const epxress = require("express");
const router = epxress.Router();
const { registerUser , loginUser, logoutUser} = require("../controllers/authController");


//Registering a User.
router.post("/register", registerUser);

//Login a user
router.post("/login", loginUser);

//logout a user
router.get('/logout',logoutUser);

module.exports = router;
