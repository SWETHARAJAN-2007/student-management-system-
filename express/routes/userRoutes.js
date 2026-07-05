const express = require('express');
const router = express.Router();

const { createUser, viewUsers } = require('../controllers/userController');

router.post('/add', createUser);
router.get('/all', viewUsers);

module.exports = router;