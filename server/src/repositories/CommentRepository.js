const db = require('../config/database');

class CommentRepository {
    async findByPostId(postId) {
        const query = 'SELECT * FROM comments WHERE post_id = $1 ORDER BY created_at ASC';
        const result = await db.query(query, [postId]);
        return result.rows;
    }

    async create(data) {
        const { postId, author, text, image } = data;
        const query = `
      INSERT INTO comments (post_id, author_wallet, content, image_url, likes)
      VALUES ($1, $2, $3, $4, 0)
      RETURNING *
    `;
        const result = await db.query(query, [postId, author, text, image]);
        return result.rows[0];
    }

    async incrementLike(id) {
        const query = 'UPDATE comments SET likes = likes + 1 WHERE id = $1 RETURNING *';
        const result = await db.query(query, [id]);
        return result.rows[0];
    }
}

module.exports = new CommentRepository();