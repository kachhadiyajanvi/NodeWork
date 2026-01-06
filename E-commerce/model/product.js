var mongoose=require('mongoose');
var productschema=new mongoose.Schema({
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },
    name:{
        type:String
    },
    description:{
        type:String
    },
    price:{
        type:Number,
    },
    image:{
        type:String
    }
})
module.exports=mongoose.model("product",productschema);