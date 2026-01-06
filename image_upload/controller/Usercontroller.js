var usermodel=require('../Model/Usermodel');
const bcrypt = require('bcrypt');
exports.insert=async(req,res)=>{
    var b_pass= await bcrypt.hash(req.body.password,12);
    req.body.password=b_pass;
    req.body.image=req.file.originalname;

    var data=await usermodel.create(req.body);
    res.status(200).json({
        status:"data insert",
        data
    })
}
exports.data_select=async (req,res) =>{
    var page_no=req.query.page_no;
    var total_count=await usermodel.find().count();
    if(page_no==undefined){
        page_no=1;
    }
    var limit=2;
    var total_data=(page_no-1)*limit;
    var start=Math.ceil(total_count/limit);
    var data= await usermodel.find().skip(total_data).limit(limit);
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
exports.login=async(req,res)=>{

        var user_status=await storage.getItem('login_user');
        if(user_status==undefined){
            var data=await usermodel.find({"email":req.body.email});
            if(data.length==1){
                bcrypt.compare(req.body.password,data[0].password,async function(err,result){
                    if(result==true){
                        await storage.setItem('login_user',data[0].id);
                        res.status(200).json({
                            status:"login Success"
                        })
                    }else{
                        res.status(200).json({
                            status:"Check your Email and Password"
                        })
                    }
                    
                })
            }else{
                res.status(200).json({
                    status:"Check your Email and Password"
                })
            }
        }else{
            res.status(200).json({
                status:"user is already login"
            })
        }

       
}
exports.logout=async(req,res)=>{
    await storage.clear();
    res.status(200).json({
        status:"logout success"
    })
}