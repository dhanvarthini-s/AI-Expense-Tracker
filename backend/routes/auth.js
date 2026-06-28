const router = require('express').Router();

const {
    register,
    login
} = require('../controllers/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/test', (req, res) => {
    res.send('Auth route working');
});


module.exports = router;