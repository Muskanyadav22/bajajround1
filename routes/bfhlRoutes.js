const express = require('express');
const router = express.Router();
const bfhlController = require('../controllers/bfhlController');

//Rotes for health and bfhl
router.get('/health', bfhlController.getHealth);
router.post('/bfhl', bfhlController.handleBfhl);

module.exports = router;