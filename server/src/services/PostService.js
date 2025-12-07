const postRepository = require('../repositories/PostRepository');

class PostService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAllPosts() {
        return await this.repository.findAll();
    }

    async createNewPost(data) {
        if (!data.title || !data.content) {
            throw new Error("Título e conteúdo são obrigatórios.");
        }
        return await this.repository.create(data);
    }

    async voteOnPost(postId, voteType) {
        const value = voteType === 'up' ? 1 : -1;

        return await this.repository.updateVotes(postId, value);
    }
}

module.exports = new PostService(postRepository);