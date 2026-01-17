const epxress = require('express');
const router = epxress.Router();

router.get("/", function(req,res){
    res.send("Hey karan this is the user Router")
})

module.exports = router;
