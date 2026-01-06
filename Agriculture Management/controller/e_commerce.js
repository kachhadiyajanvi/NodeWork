var admin=require('../model/admin');
var user=require('../model/user');
var category=require('../model/category');
var product=require('../model/product');
var cart=require('../model/cart');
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
exports.category_insert = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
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
exports.product_insert = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await product.create(req.body);
        res.status(200).json({
            status: "data insert",
        })
    }
}
exports.product_select = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await product.find().populate('category');
        res.status(200).json({
            data
        })
    }
}
exports.product_delete = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await product.findByIdAndDelete(id);
        res.status(200).json({
            status:"data Deleted..!"
        })
    }
}
exports.product_update = async (req, res) => {
    var user_status = await storage.getItem('login_admin');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await product.findByIdAndUpdate(id,req.body);
        res.status(200).json({
            status:"Data Updated...!"
        })
    }
}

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
exports.productSelect = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await product.find().populate('category');
        res.status(200).json({
            data
        })
    }
}
exports.SingleProductSelect = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await product.findById(id).populate('category');
        res.status(200).json({
            data
        })
    }
}
exports.Add_cart = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        req.body.product_id=id;
        req.body.user=user_status;
        req.body.add=1;
        var data = await cart.create(req.body);
        res.status(200).json({
            status:"Product Added.. !",
            data
        })
    }
}
exports.cart = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await cart.find().populate('product_id').populate('user');
        res.status(200).json({
            data
        })
    }
}
exports.delete_cart = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await cart.findByIdAndDelete(id);
        res.status(200).json({
            status:"Your Product Removed..!"
        })
    }
}
exports.bill_generate = async (req, res) => {
    var user_status = await storage.getItem('login_user');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await cart.find({ user: user_status }).populate('product_id');
        var totalPrice = data.reduce((acc, item) => acc + item.product_id.price, 0);
        res.status(200).json({
            totalPrice: totalPrice,
            cartItems: data
        });
        
    }
}
// ============================================log out===========================
exports.logout = async (req, res) => {
    await storage.clear();
    res.status(200).json({
        status: "logout success"
    })
}