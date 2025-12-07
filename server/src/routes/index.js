const express = require('express');
const router = express.Router();

const postsRoutes = require('./posts');
const communitiesRoutes = require('./communities');
const governanceRoutes = require('./governance');
const commentsRoutes = require('./comments');

router.use('/posts', postsRoutes);
router.use('/communities', communitiesRoutes);
router.use('/governance', governanceRoutes);
router.use('/comments', commentsRoutes);

module.exports = router;