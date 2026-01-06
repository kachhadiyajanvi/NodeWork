var userModel=require('../model/Usermodel');
exports.insert=async (req,res) =>{
    var data= await userModel.create(req.body);
    res.status(200).json({
        status:"Data Insert",
    })
}

exports.data_select=async (req,res) =>{
    var data= await userModel.find();
    res.status(200).json({
        data
    })
}
exports.data_update=async (req,res) =>{
    var id=req.params.id;
    var data= await userModel.findByIdAndUpdate(id,req.body);
    res.status(200).json({
        status:"Data updated",
    })
}
exports.data_delete=async (req,res) =>{
    var id=req.params.id;
    var data= await userModel.findByIdAndDelete(id);
    res.status(200).json({
        status:"Data Deleted",
    })
}