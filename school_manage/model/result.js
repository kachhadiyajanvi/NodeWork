var mongoose=require('mongoose');
var resultschema=new mongoose.Schema({
    sub1:{
        type:Number
    },
    sub2:{
        type:Number
    },
    sub3:{
        type:Number
    },
    sub4:{
        type:Number
    },
    sub5:{
        type:Number
    },
    total:{
        type:Number
    },
    per:{
        type:Number
    },
    result_status:{
        type:String
    },
    minimum:{
        type:Number
    },
    maximum:{
        type:Number
    },
    student_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "student"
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
module.exports=mongoose.model("result",resultschema);