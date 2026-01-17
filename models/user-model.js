const mongoose = require('mongoose');


const userSchema = mongoose.Schema({
     fullname:String,
     email:String,
     password:String,
     product:{
        type: Array,
        default:[],
     },
     cart:{
        type:Array,
        default:[],
     },
     isAdmin:Boolean

})

module.exports = mongoose.model("user", userSchema);