var express = require('express');
var router = express.Router();
const multer = require('multer');
var blog=require('../Controller/blogcontroller');

var storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'public/images');
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname);
    }
  })
  var upload = multer({ storage: storage })
/* GET home page. */
// router.post('/admin',blog.admin_insert);
router.post('/admin',blog.admin_login);
router.post('/category', upload.single('image'),blog.category_insert);
router.get('/category',blog.category_select);
router.post('/puzzle', upload.single('image'),blog.puzzle_insert);
router.get('/puzzle',blog.puzzle_select);
router.post('/puzzle/:id',blog.puzzle_update);
router.get('/puzzle/:id',blog.puzzle_delete);

router.post('/register',blog.user_insert);
router.post('/user',blog.user_login);
router.get('/categoryUser',blog.category_selectUser);
router.get('/puzzleUser/:id',blog.puzzle_selectUser);
router.get('/puzzle_single',blog.puzzle_single);
router.get('/puzzle_skip/:id',blog.puzzle_skip);
router.get('/puzzle_win',blog.puzzle_winn);
router.get('/puzzle_skip',blog.puzzle_Skip);

router.get('/logout',blog.logout);
module.exports = router;
