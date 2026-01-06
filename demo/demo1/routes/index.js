var express = require('express');
var router = express.Router();
const all_page_data = require("../controller/all")
const multer = require('multer');

// var storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'public/images')
//   },
//   filename: function (req, file, cb) {
//     cb(null, file.originalname)
//   }
// })
// var upload = multer({ storage: storage })

router.get('/',all_page_data.show);
router.post('/',all_page_data.create);
router.get('/dashbord',all_page_data.dashbord);
router.post('/update/:id',all_page_data.update);
router.post('/delete/:id',all_page_data.delete);

module.exports = router;
