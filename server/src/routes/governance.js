const express = require('express');
const router = express.Router();

const governanceController = require('../controllers/GovernanceController');

router.get('/', governanceController.getAllProposals);
router.post('/', governanceController.createProposal);
router.post('/:id/vote', governanceController.vote);

module.exports = router;