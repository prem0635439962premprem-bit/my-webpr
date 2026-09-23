const express = require('express');
const router = express.Router();
const ctrl = require('../controller/auth_controller');

router.get('/', (req, res) => {
    res.status(200).json({ message: 'hello' });
});

router.post('/login', ctrl.login);
router.post('/register', ctrl.register);
router.put('/edit/:user_id', ctrl.edit );
router.delete('/delete/:user_id', ctrl.delete);

module.exports = router;


