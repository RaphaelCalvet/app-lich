const communityRepository = require('../repositories/CommunityRepository');

class CommunityService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAllCommunities() {
        return await this.repository.findAll();
    }

    async createCommunity(data) {
        if (!data.name) throw new Error("O nome da comunidade é obrigatório.");
        return await this.repository.create(data);
    }

    async joinCommunity(id) {
        return await this.repository.incrementMemberCount(id);
    }
}

module.exports = new CommunityService(communityRepository);