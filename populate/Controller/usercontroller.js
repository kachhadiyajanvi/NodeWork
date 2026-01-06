var user=require('../model/userall');
var staff=require('../model/usermodel');

exports.insert=async (req,res)=>{
    var data=await user.create(req.body);
    res.status(200).json({
        status:"Data inserted",
        data
    })
}
exports.select_user=async(req,res)=>{
    var data=await user.find();
    res.status(200).json({
        data
    })
}
exports.insert_staff=async (req,res)=>{
    var data=await staff.create(req.body);
    res.status(200).json({
        status:"Data inserted",
        data
    })
}
exports.select_staff=async(req,res)=>{
    var data=await staff.find().populate("user_id");
    res.status(200).json({
        data
    })
}