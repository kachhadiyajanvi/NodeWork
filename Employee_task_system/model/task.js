var mongoose=require('mongoose');
var task=new mongoose.Schema({
    task_name:{
        type:String
    },
    staff_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    date:
    {
         type: Date, default: Date.now 
    },
    end_date:{
        type:String
    },
    accept:{
        type:Boolean,default:0
    },
    decline:{
        type:Boolean,default:0
    },
    status:{
        type:Number,default:0
    }
})
module.exports=mongoose.model("task",task);