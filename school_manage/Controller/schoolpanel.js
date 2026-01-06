var school = require('../model/school');
var staff = require('../model/staff');
var standard = require('../model/standard');
var division = require('../model/division');
var student = require('../model/student');
var result = require('../model/result');
const bcrypt = require('bcrypt');
const storage = require('node-persist');
storage.init( /* options ... */);

exports.school_insert = async (req, res) => {
    var b_pass = await bcrypt.hash(req.body.password, 12);
    req.body.password = b_pass;
    var data = await school.create(req.body);
    res.status(200).json({
        status: "data insert",
    })
}
exports.school_select = async (req, res) => {
    var data = await school.find();
    res.status(200).json({
        data
    })
}
exports.school_login = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        var data = await school.find({ "email": req.body.email });
        if (data.length == 1) {
            bcrypt.compare(req.body.password, data[0].password, async function (err, result) {
                if (result == true) {
                    await storage.setItem('login_school', data[0].id);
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
exports.staff_insert = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var b_pass = await bcrypt.hash(req.body.password, 12);
        req.body.password = b_pass;
        var data = await staff.create(req.body);
        res.status(200).json({
            status: "data insert",
        })
    }
}
exports.staff_select = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await staff.find();
        res.status(200).json({
            data
        })
    }
}
exports.staff_delete = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id = req.params.id;
        var data = await staff.findByIdAndDelete(id);
        res.status(200).json({
            status: "data deleted..!"
        })
    }
}
exports.staff_update = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id = req.params.id;
        var data = await staff.findByIdAndUpdate(id, req.body);
        res.status(200).json({
            status: "data updated..!"
        })
    }
}
exports.std_insert = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await standard.create(req.body);
        res.status(200).json({
            status: "data insert",
        })
    }
}
exports.div_insert = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await division.create(req.body);
        res.status(200).json({
            status: "data insert",
        })
    }
}
exports.div_select = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await division.find().populate('std_id').populate('staff_id');
        res.status(200).json({
            data
        })
    }
}
exports.std_select = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await standard.find();
        res.status(200).json({
            data
        })
    }
}
exports.student_insert = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await student.create(req.body);
        res.status(200).json({
            status: "data insert",
        })
    }
}
exports.student_select = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await student.find().populate('std_id').populate('division_id');
        res.status(200).json({
            data
        })
    }
}
exports.studentStdDiv = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        const standard = req.query.standard;
        const division = req.query.division;
        if (!standard || !division) {
            return res.status(400).json({
                error: "Both 'standard' and 'division' query parameters are required."
            });
        }
        var data = await student.find({ "std_id": standard, "division_id": division })
            .populate('std_id').populate('division_id');
        res.status(200).json({
            data
        })
    }
}
exports.student_result = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await result.find().populate('std_id').populate('division_id').populate('student_id');
        res.status(200).json({
            data
        })
    }
}
exports.studentResultStdDiv = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var standard=req.body.standard;
        var division=req.body.division;
        var data = await result.find({std_id:standard,division_id:division}).populate('std_id').populate('division_id').populate('student_id');
        res.status(200).json({
            data
        })
    }
}
exports.viewTop3 = async (req, res) => {
    var user_status = await storage.getItem('login_school');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var standard=req.body.standard;
        var data = await result.find({std_id:standard}).sort({per:-1}).limit(3).populate('std_id').populate('division_id').populate('student_id');
        res.status(200).json({
            data
        })
    }
}
//======================================== staff ===============================================
exports.staff_login = async (req, res) => {
    var user_status = await storage.getItem('login_staff');
    if (user_status == undefined) {
        var data = await staff.find({ "email": req.body.email });
        if (data.length == 1) {
            bcrypt.compare(req.body.password, data[0].password, async function (err, result) {
                if (result == true) {
                    await storage.setItem('login_staff', data[0].id);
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
exports.student_staff = async (req, res) => {
    var user_status = await storage.getItem('login_staff');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await division.find({ staff_id: user_status });
        if (data.length == 1) {
            var s_data = await student.find({ division_id: data[0].id });
            res.status(200).json({
                s_data
            })
        } else {
            res.status(200).json({
                status: "student Or Division Not Provided"
            })
        }
    }
}
exports.add_result = async (req, res) => {
    var user_status = await storage.getItem('login_staff');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var student_id = req.params.id;
        try {
            var total = parseInt(req.body.sub1) + parseInt(req.body.sub2) + parseInt(req.body.sub3) + parseInt(req.body.sub4) + parseInt(req.body.sub5);
            if (req.body.sub1 >= 35 && req.body.sub2 >= 35 && req.body.sub3 >= 35 && req.body.sub4 >= 35 && req.body.sub5 >= 35) {
                per = (total / 500) * 100;
            } else {
                per = 0;
            }
            var min = Math.min(req.body.sub1, req.body.sub2, req.body.sub3, req.body.sub4, req.body.sub5);
            var max = Math.max(req.body.sub1, req.body.sub2, req.body.sub3, req.body.sub4, req.body.sub5);
            var result_status = per >= 40 ? "Pass" : "Fail";
            var data = await result.create({
                division_id: req.body.division_id,
                std_id: req.body.std_id,
                student_id: student_id,
                sub1: req.body.sub1,
                sub2: req.body.sub2,
                sub3: req.body.sub3,
                sub4: req.body.sub4,
                sub5: req.body.sub5,
                total: total,
                min: min,
                max: max,
                per: per.toFixed(2),
                result_status: result_status,
            });
            res.status(200).json({
                status: "Result Insert"
            });
        } catch (error) {
            res.status(500).json({
                error: error.message
            });
        }
    }

}
exports.update_result = async (req, res) => {
    var user_status = await storage.getItem('login_staff');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id = req.params.id;
        try {
            var total = parseInt(req.body.sub1) + parseInt(req.body.sub2) + parseInt(req.body.sub3) + parseInt(req.body.sub4) + parseInt(req.body.sub5);
            if (req.body.sub1 >= 35 && req.body.sub2 >= 35 && req.body.sub3 >= 35 && req.body.sub4 >= 35 && req.body.sub5 >= 35) {
                per = (total / 500) * 100;
            } else {
                per = 0;
            }
            var min = Math.min(req.body.sub1, req.body.sub2, req.body.sub3, req.body.sub4, req.body.sub5);
            var max = Math.max(req.body.sub1, req.body.sub2, req.body.sub3, req.body.sub4, req.body.sub5);
            var result_status = per >= 40 ? "Pass" : "Fail";
            var data = await result.findByIdAndUpdate(id, {
                sub1: req.body.sub1,
                sub2: req.body.sub2,
                sub3: req.body.sub3,
                sub4: req.body.sub4,
                sub5: req.body.sub5,
                total: total,
                min: min,
                max: max,
                per: per.toFixed(2),
                result_status: result_status
            });
            res.status(200).json({
                status: "Result Update"
            });
        } catch (error) {
            res.status(500).json({
                error: error.message
            });
        }
    }

}

exports.view_result = async (req, res) => {
    var user_status = await storage.getItem('login_staff');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var data = await division.find({ staff_id: user_status });
        if (data.length == 1) {
            var s_data = await result.find({ division_id: data[0].id }).populate("student_id").populate("std_id").populate("division_id");
            res.status(200).json({
                s_data
            })
        } else {
            res.status(200).json({
                status: "student Or Division Not Provided"
            })
        }
    }
  
}
exports.viewResultStudent = async (req, res) => {
    var user_status = await storage.getItem('login_staff');
    if (user_status == undefined) {
        res.status(200).json({
            status: "Login Your Account..!"
        })
    } else {
        var id=req.params.id;
        var data = await result.find({student_id:id}).populate("student_id").populate("std_id").populate("division_id");
        res.status(200).json({
            data
        })
    }
}

// ======================================student panel==================================
exports.result = async (req, res) => {
    var student=req.body.student_id;
    var standard=req.body.standard;
    var division=req.body.division;
    var data = await result.find({std_id:standard,division_id:division,student_id:student}).populate('std_id').populate('division_id').populate('student_id');
    res.status(200).json({
        data
    })
}
//========================================log out=====================================================
exports.logout = async (req, res) => {
    await storage.clear();
    res.status(200).json({
        status: "logout success"
    })
}
