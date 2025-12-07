const db = require('../config/database');

class PostRepository {
    async findAll() {
        const query = `
            SELECT p.*, u.wallet_address as author, c.name as community_name,
                   (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comments_count
            FROM posts p
                     LEFT JOIN users u ON p.user_id = u.id
                     LEFT JOIN communities c ON p.community_id = c.id
            ORDER BY p.created_at DESC
        `;
        const result = await db.query(query);
        return result.rows;
    }

    async create(postData) {
        const { userId, communityId, title, content, imageUrl } = postData;
        const query = `
            INSERT INTO posts (user_id, community_id, title, content, image_url, votes)
            VALUES ($1, $2, $3, $4, $5, 0)
                RETURNING *
        `;
        const values = [userId, communityId, title, content, imageUrl];
        const result = await db.query(query, values);
        return result.rows[0];
    }

    async updateVotes(id, value) {
        const query = `
      UPDATE posts 
      SET votes = votes + $2 
      WHERE id = $1 
      RETURNING *
    `;
        const result = await db.query(query, [id, value]);
        return result.rows[0];
    }
}

module.exports = new PostRepository();