const db = require('../config/database');

class GovernanceRepository {
    async findAll() {
        const query = `
      SELECT *, 
      CASE WHEN expires_at > NOW() THEN 'Ativo' ELSE 'Encerrado' END as status_calculated
      FROM proposals 
      ORDER BY created_at DESC
    `;
        const result = await db.query(query);
        return result.rows;
    }

    async create(data) {
        const { title, description, author, expiresAt } = data;
        const query = `
      INSERT INTO proposals (title, description, author, expires_at, votes_for, votes_against)
      VALUES ($1, $2, $3, $4, 0, 0)
      RETURNING *
    `;
        const result = await db.query(query, [title, description, author, expiresAt]);
        return result.rows[0];
    }

    async registerVote(id, voteType) {
        const column = voteType === 'for' ? 'votes_for' : 'votes_against';
        const safeColumn = voteType === 'for' ? 'votes_for' : 'votes_against';

        const query = `UPDATE proposals SET ${safeColumn} = ${safeColumn} + 1 WHERE id = $1 RETURNING *`;
        const result = await db.query(query, [id]);
        return result.rows[0];
    }
}

module.exports = new GovernanceRepository();