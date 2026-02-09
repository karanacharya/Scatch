const mongoose = require('mongoose');


mongoose.connect(process.env.MONGODB_URI)
.then(function(){
    debug("Connnected");
    // ("");
    
}).catch(function(err){
    debug(err);
})


module.exports = mongoose.connection;