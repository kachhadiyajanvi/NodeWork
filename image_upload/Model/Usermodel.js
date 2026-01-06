const { default: mongoose } = require("mongoose")

var userschema=new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    image:{
        type:String
    }
})
module.exports=mongoose.model("upload_image",userschema);