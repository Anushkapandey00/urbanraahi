const router = require('express').Router();
const weddingCtrl = require('../controllers/wedding.controller');
const { verifyToken, requireRole } = require('../middlewares/auth');

router.get('/', weddingCtrl.listWeddings);
router.post('/', verifyToken, requireRole('admin'), weddingCtrl.createWedding);
router.post('/book', verifyToken, weddingCtrl.bookWedding);

module.exports = router;
