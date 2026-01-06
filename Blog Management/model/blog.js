var mongoose=require('mongoose');
var blogschema=new mongoose.Schema({
    title:{
        type:String
    },
    description:{
        type:String
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    categories:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },
    likes:{
        type:Boolean,default:0
    },
    status:{
        type:Boolean,default:0
    },
    comments:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "comment"
    }
})
module.exports=mongoose.model("blog",blogschema);