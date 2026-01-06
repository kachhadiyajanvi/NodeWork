var blog=require('../model/blog');
var comment=require('../model/comment');
var category=require('../model/category');
var user=require('../model/user');
var admin=require('../model/admin');
const bcrypt = require('bcrypt');
const storage = require('node-persist');
storage.init( /* options ... */);

exports.admin_insert = async (req, res) => {
    var b_pass = await bcrypt.hash(req.body.password, 12);
    req.body.password = b_pass;
    var data = await admin.create(req.body);
    res.status(200).json({
        status: "data insert",
    })
}
exports.admin_select = async (req, res) => {
    var data = await admin.find();
    res.status(200).json({
        data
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
exports.blog_selectAdmin = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await blog.find().populate('categories').populate('author');
        res.status(200).json({
            data
        })
    }
}
exports.blog_deleteAdmin = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await blog.findByIdAndDelete(id);
        res.status(200).json({
            status:"Blog Deleted..!"
        })
    }
}
exports.blog_updateAdmin = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await blog.findByIdAndUpdate(id,req.body);
        res.status(200).json({
            status:"Blog Updated..!"
        })
    }
}
exports.blogSelectUser = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await blog.find({"author":id}).populate('categories');
        res.status(200).json({
            data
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
exports.category_insert = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await category.create(req.body);
        res.status(200).json({
            status: "data insert",
        })
    }
}
exports.category_select = async (req, res) => {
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
exports.blog_insert = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        req.body.author=user_status;
        var data = await blog.create(req.body);
        res.status(200).json({
            status: "data insert",
        })
    }
}
exports.blog_select = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await blog.find({"author":user_status}).populate('categories').populate('author');
        res.status(200).json({
            data
        })
    }
}
exports.blog_delete = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await blog.findByIdAndDelete(id);
        res.status(200).json({
            status:"Blog Deleted..!"
        })
    }
}
exports.blog_update = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await blog.findByIdAndUpdate(id,req.body);
        res.status(200).json({
            status:"Blog Updated..!"
        })
    }
}
exports.blog_like = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id = req.params.id;
        var blogPost = await blog.findById(id);
        blogPost.likes = !blogPost.likes;
        await blog.findByIdAndUpdate(id, { likes: blogPost.likes });
        if (blogPost.likes) {
            res.status(200).json({
                status: "Your Blog Liked...!"
            })
        } else {
            res.status(200).json({
                status: "Your Blog Unliked...!"
            })
        }
    }
}

exports.blog_comment = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        req.body.user=user_status;
        req.body.blog_id=id;
        var data = await comment.create(req.body);
        res.status(200).json({
            status:"Your Blog Commented...!"
        })
    }
}
exports.comment_select=async(req,res)=>{
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data=await comment.find({blog_id:id}).populate('blog_id').populate('user');
        res.status(200).json({
            data
        })
    }
}
exports.blog_statusHandle = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var statusPost = await blog.findById(id);
        statusPost.status = !statusPost.status;
        await blog.findByIdAndUpdate(id, { status: statusPost.status });
        if (statusPost.status) {
            res.status(200).json({
                status: "Your Blog Published...!"
            })
        } else {
            res.status(200).json({
                status: "Your Blog Draft...!"
            })
        }
    }
}
exports.blog_status = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var status=req.params.status;
        var data = await blog.find({"status":status}).populate("author").populate("categories");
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