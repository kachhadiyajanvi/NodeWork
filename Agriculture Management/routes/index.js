var express = require('express');
var router = express.Router();
var product=require('../controller/e_commerce');
/* GET home page. */
// router.post('/admin',product.admin_insert);
// router.get('/admin',product.admin_select);
router.post('/admin',product.admin_login);
router.post('/category',product.category_insert);
router.get('/category',product.category_select);
router.post('/product',product.product_insert);
router.get('/product',product.product_select);
router.get('/product/:id',product.product_delete);
router.post('/product/:id',product.product_update);

router.post('/register',product.user_insert);
router.post('/user',product.user_login);
router.get('/ViewProduct',product.productSelect); 
router.get('/ViewProduct/:id',product.SingleProductSelect); 
router.get('/add_cart/:id',product.Add_cart);
router.get('/cart',product.cart);
router.get('/cart_delete/:id',product.delete_cart);

router.get('/bill',product.bill_generate);

router.get('/logout',product.logout);

module.exports = router;
