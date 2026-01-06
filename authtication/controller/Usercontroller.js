    var usermodel=require('../Model/Usermodel');
    const bcrypt = require('bcrypt');
    const storage = require('node-persist');
    var jwt = require('jsonwebtoken');
    storage.init( /* options ... */ );
    var nodemailer = require('nodemailer');
    const otpStorage = {};
    var transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
        user: 'janukachhadiya1@gmail.com',
        pass: 'bvwp hpjr vaks agxn'
        }
    });
    exports.insert = async (req, res) => {
        var b_pass = await bcrypt.hash(req.body.password, 12);
        req.body.password = b_pass;
        
        if (req.file && req.file.originalname) {
            req.body.image = req.file.originalname;
        }
        
        var otp = Math.floor(100000 + Math.random() * 900000); // Random 6-digit number
        otpStorage[req.body.email] = otp;
        var mailOptions = {
        from: 'janukachhadiya1@gmail.com',
        to: req.body.email,
        subject: 'OTP for Account Verification',
        text: 'Your OTP (One Time Password) for account verification is: ' + otp
    };
    transporter.sendMail(mailOptions, function(error, info){
        if (error) {
        console.log(error);
        } else {
        console.log('Email sent: ' + info.response);
        }
    });
        var data = await usermodel.create(req.body);
        res.status(200).json({
            status: "data insert",
            data,
        })
    }
    exports.verifyOTP = async (req, res) => {
        const { email, otp } = req.body;
        if (!otpStorage.hasOwnProperty(email)) {
            return res.status(400).json({ status: "OTP not found" });
        }

        const storedOTP = otpStorage[email];
        if (otp === storedOTP.toString()) {
            delete otpStorage[email];
            return res.status(200).json({ status: "OTP verified successfully" });
        } else {
            return res.status(400).json({ status: "Invalid OTP" });
        }
    }
    exports.data_select=async (req,res) =>{
        var data= await usermodel.find();
        res.status(200).json({
            data,
                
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
                        var token = jwt.sign({ id: data[0].id},'cdmi');
                        res.status(200).json({
                            status:"login Success",
                            token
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