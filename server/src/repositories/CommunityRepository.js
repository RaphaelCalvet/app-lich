const db = require('../config/database');

class CommunityRepository {
    async findAll() {
        const query = 'SELECT * FROM communities ORDER BY members_count DESC';
        const result = await db.query(query);
        return result.rows;
    }

    async create(data) {
        const { name, description, ownerAddress } = data;
        const query = `
      INSERT INTO communities (name, description, owner_address, members_count)
      VALUES ($1, $2, $3, 1)
      RETURNING *
    `;
        const result = await db.query(query, [name, description, ownerAddress]);
        return result.rows[0];
    }

    async incrementMemberCount(id) {
        const query = 'UPDATE communities SET members_count = members_count + 1 WHERE id = $1 RETURNING *';
        const result = await db.query(query, [id]);
        return result.rows[0];
    }
}

module.exports = new CommunityRepository();