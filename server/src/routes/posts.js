const express = require('express');
const router = express.Router();

const postController = require('../controllers/PostController');
const commentController = require('../controllers/CommentController');

router.get('/', postController.getPosts);
router.post('/', postController.createPost);
router.post('/:id/vote', postController.votePost);
router.get('/:postId/comments', commentController.getCommentsByPost);
router.post('/:postId/comments', commentController.createComment);

module.exports = router;