var mongoose=require("mongoose");
var userSchema=new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
     },
})
module.exports=mongoose.model("staff",userSchema);