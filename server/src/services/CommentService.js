const commentRepository = require('../repositories/CommentRepository');

class CommentService {
    constructor(repository) {
        this.repository = repository;
    }

    async getCommentsByPost(postId) {
        return await this.repository.findByPostId(postId);
    }

    async createComment(postId, data) {
        if (!data.content) throw new Error("Conteúdo do comentário é obrigatório");
        return await this.repository.create({ ...data, postId });
    }

    async likeComment(id) {
        return await this.repository.incrementLike(id);
    }
}

module.exports = new CommentService(commentRepository);