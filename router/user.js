const express = require('express');
const router = express.Router();
const userController = require('../controller/user');
const { auth, isAdmin } = require('../middleware/auth');

router.post('/login', userController.login);
router.get('/me', auth, userController.getMe);
router.get('/', auth, isAdmin, userController.getUsers);
router.post('/', auth, isAdmin, userController.createUser);
router.delete('/:userId', auth, isAdmin, userController.deleteUser);

module.exports = router;