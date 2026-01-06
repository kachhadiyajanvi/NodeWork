var mongoose=require('mongoose');
var studentschema=new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    contact:{
        type:Number
    },
    std_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "standard"
    },
    division_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "division"
    },
})
module.exports=mongoose.model("student",studentschema);