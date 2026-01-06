var category=require('../model/category');
var user=require('../model/user');
var admin=require('../model/admin');
var puzzle=require('../model/puzzle');
const bcrypt = require('bcrypt');
const storage = require('node-persist');
storage.init( /* options ... */);
// ========================================admin=============================================
exports.admin_insert = async (req, res) => {
    var b_pass = await bcrypt.hash(req.body.password, 12);
    req.body.password = b_pass;
    var data = await admin.create(req.body);
    res.status(200).json({
        status: "data insert",
    })
}
exports.admin_login = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        var data = await admin.find({ "email": req.body.email });
        if (data.length == 1) {
            bcrypt.compare(req.body.password, data[0].password, async function (err, result) {
                if (result == true) {
                    await storage.setItem('login_admin', data[0].id);
                    res.status(200).json({
                        status: "login Success"
                    })
                } else {
                    res.status(200).json({
                        status: "Check your Email and Password"
                    })
                }

            })
        } else {
            res.status(200).json({
                status: "Check your Email and Password"
            })
        }
    } else {
        res.status(200).json({
            status: "user is already login"
        })
    }
}
exports.category_insert = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        req.body.image=req.file.originalname;
        var data = await category.create(req.body);
        res.status(200).json({
            status: "data insert",
            data
        })
    }
}
exports.category_select = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await category.find();
        res.status(200).json({
            data
        })
    }
}
exports.puzzle_insert = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        req.body.image=req.file.originalname;
        var data = await puzzle.create(req.body);
        res.status(200).json({
            status: "data insert",
        })
    }
}
exports.puzzle_select = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await puzzle.find();
        res.status(200).json({
            data
        })
    }
}
exports.puzzle_delete = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await puzzle.findByIdAndDelete(id);
        res.status(200).json({
            status:"puzzle Deleted..!"
        })
    }
}
exports.puzzle_update = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id
        var data = await puzzle.findByIdAndUpdate(id,req.body);
        res.status(200).json({
            status:"puzzle Updated..!"
        })
    }
}
// ======================================user=======================================

exports.user_insert = async (req, res) => {
    var b_pass = await bcrypt.hash(req.body.password, 12);
    req.body.password = b_pass;
    var data = await user.create(req.body);
    res.status(200).json({
        status: "data insert",
    })
}
exports.user_login = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        var data = await user.find({ "email": req.body.email });
        if (data.length == 1) {
            bcrypt.compare(req.body.password, data[0].password, async function (err, result) {
                if (result == true) {
                    await storage.setItem('login_user', data[0].id);
                    res.status(200).json({
                        status: "login Success"
                    })
                } else {
                    res.status(200).json({
                        status: "Check your Email and Password"
                    })
                }

            })
        } else {
            res.status(200).json({
                status: "Check your Email and Password"
            })
        }
    } else {
        res.status(200).json({
            status: "user is already login"
        })
    }
}
exports.category_selectUser = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await category.find();
        res.status(200).json({
            data
        })
    }
}
exports.puzzle_selectUser = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await puzzle.find({"category":id});
        res.status(200).json({
            data
        })
    }
}
exports.puzzle_single = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.query.id;
        var ans=req.query.ans;
        var data = await puzzle.findById(id);
        // console.log(data.answer);
        if(data.answer==ans){
            var Puzzle_data=await puzzle.findByIdAndUpdate(id,{win_id:user_status})
            res.status(200).json({
                status:"you Win That Puzzle..Yahhhh..!"
            })
        }else{
            res.status(200).json({
                status:"your answer is wrong..!"
            }) 
        }
    }
}
exports.puzzle_skip = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await puzzle.findByIdAndUpdate(id,{skip_id:user_status});
        res.status(200).json({
            status:"This Puzzle Skiped..!"
        })
    }
}
exports.puzzle_winn = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await puzzle.find({"win_id":user_status});
        res.status(200).json({
            data
        })
    }
}
exports.puzzle_Skip = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await puzzle.find({"skip_id":user_status});
        res.status(200).json({
            data
        })
    }
}
// ============================================log out===========================
exports.logout = async (req, res) => {
    await storage.clear();
    res.status(200).json({
        status: "logout success"
    })
}