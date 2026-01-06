var express = require('express');
var router = express.Router();
var con=require('../Controller/usercontroller');
/* GET home page. */
router.post('/', con.insert);
router.get('/',con.select_user);
router.post('/staff',con.insert_staff);
router.get('/staff',con.select_staff);

module.exports = router;
