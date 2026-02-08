const mongoose = require('mongoose');

const ownerSchema = mongoose.Schema({
     fullname:String,
     email:String,
     password:String,
     product:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        
     }],
     picture:String,
    gstnumber:Number, 

})

module.exports = mongoose.model("owner", ownerSchema);