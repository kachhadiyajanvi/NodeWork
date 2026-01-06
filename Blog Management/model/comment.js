var mongoose=require('mongoose');
var commentschema=new mongoose.Schema({
    comments:[{
        type:String
    }],
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    blog_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "blog"
    }
})
module.exports=mongoose.model("comment",commentschema);