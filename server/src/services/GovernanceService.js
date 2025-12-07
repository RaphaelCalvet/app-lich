const governanceRepository = require('../repositories/GovernanceRepository');

class GovernanceService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAllProposals() {
        return await this.repository.findAll();
    }

    async createProposal(data) {
        if (!data.title || !data.description) {
            throw new Error("Título e descrição são obrigatórios");
        }
        const expiresAt = data.expiresAt || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
        return await this.repository.create({ ...data, expiresAt });
    }

    async vote(id, voteType) {
        if (!['for', 'against'].includes(voteType)) {
            throw new Error("Voto inválido");
        }
        return await this.repository.registerVote(id, voteType);
    }
}

module.exports = new GovernanceService(governanceRepository);