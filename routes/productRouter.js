const epxress = require('express');
const router = epxress.Router();

router.get("/", function(req,res){
    res.send("Hey karan this is the product Router")
})

module.exports = router;
