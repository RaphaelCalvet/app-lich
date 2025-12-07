const express = require('express');
const router = express.Router();

const communityController = require('../controllers/CommunityController');

router.get('/', communityController.getAll);
router.post('/', communityController.create);
router.post('/:id/join', communityController.join);

module.exports = router;