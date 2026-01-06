var mongoose=require('mongoose');
var categoryschema=new mongoose.Schema({
    name:{
        type:String
    },
    image:{
        type:String
    }
})
module.exports=mongoose.model("category",categoryschema);