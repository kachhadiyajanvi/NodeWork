var express = require('express');
var router = express.Router();
var blog=require('../Controller/blogcontroller');
/* GET home page. */
// router.post('/admin',blog.admin_insert);
// router.get('/admin',blog.admin_select);
router.post('/admin',blog.admin_login);
router.post('/blog_admin/:id',blog.blog_updateAdmin);
router.get('/blog_admin',blog.blog_selectAdmin);
router.get('/blog_admin/:id',blog.blog_deleteAdmin);

router.post('/register',blog.user_insert);
router.post('/user',blog.user_login);

router.post('/category',blog.category_insert);
router.get('/category',blog.category_select);
router.post('/blog',blog.blog_insert);
router.get('/blog',blog.blog_select);
router.post('/blog/:id',blog.blog_update);
router.get('/blog/:id',blog.blog_delete);
router.get('/blog_like/:id',blog.blog_like);
router.post('/blog_comment/:id',blog.blog_comment);
router.get('/blog_comment/:id',blog.comment_select);
router.get('/blog_userWise/:id',blog.blogSelectUser);
router.get('/blog_status/:id',blog.blog_statusHandle);
router.get('/blogStatus',blog.blog_status);

router.get('/logout',blog.logout);
module.exports = router;
