var admin=require('../model/admin');
var user=require('../model/user');
var task=require('../model/task');
const bcrypt = require('bcrypt');
const storage = require('node-persist');
storage.init( /* options ... */ )

exports.admin_insert=async(req,res)=>{
    var b_pass= await bcrypt.hash(req.body.password,12);
    req.body.password=b_pass;
    var data=await admin.create(req.body);
    res.status(200).json({
        status:"data insert",
    })
}
exports.admin_select=async(req,res)=>{
    var data=await admin.find();
    res.status(200).json({
        data
    })
}
exports.admin_login=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        var data=await admin.find({"email":req.body.email});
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
exports.staff_insert=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var b_pass= await bcrypt.hash(req.body.password,12);
        req.body.password=b_pass;
        var data=await user.create(req.body);
        res.status(200).json({
            status:"data insert",
        })
    }
}
exports.staff_select=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var data=await user.find();
        res.status(200).json({
            data
        })
    }
}
exports.staff_delete=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var id=req.params.id;
        var data=await user.findByIdAndDelete(id);
        res.status(200).json({
            status:"Staff Delete..!"
        })
    }
}
exports.staff_update=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var id=req.params.id;
        var data=await user.findByIdAndUpdate(id,req.body);
        res.status(200).json({
            status:"Staff Updated..!"
        })
    }
}
exports.task_insert=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        if (req.body.end_date) {
            req.body.end_date = new Date(req.body.end_date);
        }
        if (!req.body.date) {
            req.body.date = Date.now();
        }
        var data=await task.create(req.body);
        res.status(200).json({
            status:"data insert",
        })
    }
}
exports.task_select=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var data=await task.find().populate("staff_id");
        res.status(200).json({
            data
        })
    }
}
exports.task_delete=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var id=req.params.id;
        var data=await task.findByIdAndDelete(id);
        res.status(200).json({
            status:"Task Delete..!"
        })
    }
}
exports.task_update=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var id=req.params.id;
        var data=await task.findByIdAndUpdate(id,req.body);
        res.status(200).json({
            status:"Task updated..!"
        })
    }
}
exports.manage_task=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var data=await task.find({decline:true});
        res.status(200).json({
            data
        })
    }
}
exports.manage_task_assign=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var id=req.params.id;
        var updateData = req.body;
        updateData.decline = false;
        var data=await task.findByIdAndUpdate(id,updateData);
        res.status(200).json({
            status:"Assign Someone..!"
        })
    }
}
exports.status_task=async(req,res)=>{
    var user_status=await storage.getItem('login_user');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var data=await task.find();
        res.status(200).json({
            data
        })
    }
}
// ================================staff panel========================================//
exports.staff_login=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        var data=await user.find({"email":req.body.email});
        if(data.length==1){
            bcrypt.compare(req.body.password,data[0].password,async function(err,result){
                if(result==true){
                    await storage.setItem('login_staff',data[0].id);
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
exports.assign_task=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        console.log("Task ID:", user_status);
        var data=await task.find({staff_id:user_status});
        res.status(200).json({
           data
        })
    }
}
exports.pending_task=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        console.log("Task ID:", user_status);
        var data=await task.find({staff_id:user_status,accept:false,decline:false});
        res.status(200).json({
           data
        })
    }
}
exports.pending_to_decline=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var id=req.params.id;
        var data=await task.findByIdAndUpdate(id,{decline:true});
        res.status(200).json({
           status:"Decline Task..!"
        })
    }
}
exports.decline_task=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var data=await task.find({decline:true});
        res.status(200).json({
           data
        })
    }
}
exports.panding_to_dash=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var id=req.params.id;
        var data=await task.findByIdAndUpdate(id,{accept:true,status:1});
        res.status(200).json({
           status:"Accept Task..!"
        })
    }
}
exports.accept_task=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var data=await task.find({accept:true});
        res.status(200).json({
           data
        })
    }
}
exports.dash_to_compelete=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var id=req.params.id;
        var data=await task.findByIdAndUpdate(id,{status:2});
        res.status(200).json({
           status:"compelete Task..!"
        })
    }
}
exports.compelete_task=async(req,res)=>{
    var user_status=await storage.getItem('login_staff');
    if(user_status==undefined){
        res.status(200).json({
            status:"Login Your Account..!"
        })
    }else{
        var data=await task.find({status:2});
        res.status(200).json({
           data
        })
    }
}

// ==============================log out=============================
exports.logout=async(req,res)=>{
    await storage.clear();
    res.status(200).json({
        status:"logout success"
    })
}