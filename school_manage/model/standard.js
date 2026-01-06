var mongoose=require('mongoose');
var standardschema=new mongoose.Schema({
    std:{
        type:Number
    },
    
})
module.exports=mongoose.model("standard",standardschema);