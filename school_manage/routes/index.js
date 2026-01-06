var express = require('express');
var router = express.Router();
var school=require('../Controller/schoolpanel');
/* GET home page. */
router.post('/school',school.school_insert);
router.get('/school',school.school_select);
router.post('/schoolLogin',school.school_login);
router.post('/staff',school.staff_insert);
router.get('/staff',school.staff_select);
router.get('/staff/:id',school.staff_delete);
router.post('/staff/:id',school.staff_update);
router.post('/standard',school.std_insert);
router.get('/standard',school.std_select);
router.post('/division',school.div_insert);
router.get('/division',school.div_select);
router.post('/student',school.student_insert);
router.get('/student',school.student_select);
router.get('/studentStdDiv',school.studentStdDiv);
router.get('/AllResult',school.student_result);
router.post('/AllResultStd',school.studentResultStdDiv);
router.post('/ResultTop3',school.viewTop3);

router.post('/staffLogin',school.staff_login);
router.get('/StaffWiseStudent',school.student_staff);
router.get('/ViewResult',school.view_result);
router.post('/ViewResult/:id',school.add_result);
router.post('/ViewResultUpdate/:id',school.update_result);
router.get('/studentWiseStudent/:id',school.viewResultStudent);

router.post('/result',school.result);

router.get('/logout',school.logout);
module.exports = router;
