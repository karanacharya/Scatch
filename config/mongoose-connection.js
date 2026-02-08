const mongoose = require('mongoose');
const debug = require('debug')('development:test');
const config = require('config')


mongoose.connect(`${config.get("MONGODB_URI")}/scatch`)
.then(function(){
    debug("Connnected");
    // ("");
    
}).catch(function(err){
    debug(err);
})


module.exports = mongoose.connection;