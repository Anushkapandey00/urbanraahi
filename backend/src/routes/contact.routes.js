const router = require('express').Router();
const contactCtrl = require('../controllers/contact.controller');
const { verifyToken, requireRole } = require('../middlewares/auth');

router.post('/', contactCtrl.createContact);
router.get('/', verifyToken, requireRole('admin'), contactCtrl.getContacts);

module.exports = router;
