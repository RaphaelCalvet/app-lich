const commentRepository = require('../repositories/CommentRepository');

class CommentController {
    getCommentsByPost = async (req, res) => {
        try {
            const { postId } = req.params;
            const comments = await commentRepository.findByPostId(postId);
            res.json(comments);
        } catch (error) {
            res.status(500).json({ error: "Erro ao buscar comentários" });
        }
    };

    createComment = async (req, res) => {
        try {
            const { postId } = req.params;
            const comment = await commentRepository.create({ ...req.body, postId });
            res.status(201).json(comment);
        } catch (error) {
            res.status(400).json({ error: "Erro ao criar comentário" });
        }
    };

    likeComment = async (req, res) => {
        try {
            const { id } = req.params;
            const updated = await commentRepository.incrementLike(id);
            res.json(updated);
        } catch (error) {
            res.status(500).json({ error: "Erro ao curtir" });
        }
    };
}

module.exports = new CommentController();