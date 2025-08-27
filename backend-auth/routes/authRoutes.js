const express = require('express');
const router = express.Router();
const {register, login, getUserById} = require('../controllers/authControllers');

router.post('/register', register);
router.post('/login', login);
router.get('/user/:userId', getUserById);

module.exports = router;