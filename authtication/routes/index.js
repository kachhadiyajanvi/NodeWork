var express = require('express');
const multer = require('multer');
var router = express.Router();
var user=require('../controller/Usercontroller');
var auth=require('../middleware/auth');
var storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'public/images')
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
  })
  var upload = multer({ storage: storage })

router.post('/',upload.single('image'),user.insert);
router.get('/',auth.check_token,user.data_select);
router.get('/logout',user.logout);
router.get('/delete/:id',user.data_delete);
router.post('/login',user.login);
router.post('/update/:id',user.data_update);    
router.post('/verify',user.verifyOTP);
module.exports = router;
