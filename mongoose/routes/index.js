var express = require('express');
var router = express.Router();
 
var user=require("../controller/Usercontroller");
/* GET home page. */
router.get('/',user.data_select);
router.get('/delete/:id',user.data_delete);
router.post('/',user.insert);
router.post('/update/:id',user.data_update);


module.exports = router;
