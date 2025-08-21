const express = require('express');
const router = express.Router();
const recordController = require('../controller/record');
const { auth } = require('../middleware/auth');
const { delayMiddleware } = require('../middleware/delay');

router.get('/', auth, delayMiddleware, recordController.getRecords);

module.exports = router;