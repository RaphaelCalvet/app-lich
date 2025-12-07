const express = require('express');
const router = express.Router();

const commentController = require('../controllers/CommentController');

router.post('/:id/like', commentController.likeComment);

module.exports = router;