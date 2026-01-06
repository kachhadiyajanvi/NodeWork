var express = require('express');
var router = express.Router();
var adminmodel=require('../controller/adminpanel');
/* GET home page. */
router.post('/admin',adminmodel.admin_insert);
router.get('/admin',adminmodel.admin_select);
router.post('/admin_login',adminmodel.admin_login);
router.post('/staff',adminmodel.staff_insert);
router.get('/staff',adminmodel.staff_select);
router.get('/staff/:id',adminmodel.staff_delete);
router.post('/staff/:id',adminmodel.staff_update);
router.post('/task',adminmodel.task_insert);
router.get('/task',adminmodel.task_select);
router.get('/task/:id',adminmodel.task_delete);
router.post('/task/:id',adminmodel.task_update);
router.get('/manage_task',adminmodel.manage_task);
router.post('/manage_task/:id',adminmodel.manage_task_assign);
router.get('/status',adminmodel.status_task);
router.get('/logout',adminmodel.logout);

router.post('/staff_login',adminmodel.staff_login);
router.get('/assign_task',adminmodel.assign_task);
router.get('/pending_task',adminmodel.pending_task);
router.post('/pending_taskdecline/:id',adminmodel.pending_to_decline);
router.post('/pending_task/:id',adminmodel.panding_to_dash);
router.get('/decline_task',adminmodel.decline_task);
router.get('/dashboard',adminmodel.accept_task);
router.post('/dashboard/:id',adminmodel.dash_to_compelete);
module.exports = router;
