var usermodel=require('../Model/Usermodel');
exports.insert=async(req,res)=>{
    var data=await usermodel.create(req.body);
    res.status(200).json({
        status:"data insert",
    })
}
exports.data_select=async (req,res) =>{
    var page_no=req.query.page_no;
    var search=req.query.search;
    var total_count=await usermodel.find({"name":search}).count();
    if(page_no==undefined){
        page_no=1;
    }
    var limit=2;
    var total_data=(page_no-1)*limit;
    var start=Math.ceil(total_count/limit);
    var data= await usermodel.find({"name":search}).skip(total_data).limit(limit);
    res.status(200).json({
        data,
        total_data,
        start,        
    })
}
exports.data_update=async (req,res) =>{
    var id=req.params.id;
    var data= await usermodel.findByIdAndUpdate(id,req.body);
    res.status(200).json({
        status:"Data updated",
    })
}
exports.data_delete=async (req,res) =>{
    var id=req.params.id;
    var data= await usermodel.findByIdAndDelete(id);
    res.status(200).json({
        status:"Data Deleted",
    })
}