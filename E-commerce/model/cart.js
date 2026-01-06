var mongoose=require('mongoose');
var cartschema=new mongoose.Schema({
    product_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    add:{
        type:Boolean,default:0
    }
})
module.exports=mongoose.model("cart",cartschema);