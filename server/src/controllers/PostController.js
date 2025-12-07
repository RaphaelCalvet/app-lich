const postService = require('../services/PostService');

class PostController {
    constructor(service) {
        this.service = service;
    }

    getPosts = async (req, res) => {
        try {
            const posts = await this.service.getAllPosts();
            res.status(200).json(posts);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erro ao buscar posts' });
        }
    };

    createPost = async (req, res) => {
        try {
            const newPost = await this.service.createNewPost(req.body);
            res.status(201).json(newPost);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    votePost = async (req, res) => {
        try {
            const { id } = req.params;
            const { voteType } = req.body; // 'up' ou 'down'

            if (!['up', 'down'].includes(voteType)) {
                return res.status(400).json({ error: "Tipo de voto inválido. Use 'up' ou 'down'." });
            }

            const updatedPost = await this.service.voteOnPost(id, voteType);

            if (!updatedPost) {
                return res.status(404).json({ error: "Post não encontrado." });
            }

            res.json(updatedPost);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Erro ao registrar voto." });
        }
    };
}

module.exports = new PostController(postService);