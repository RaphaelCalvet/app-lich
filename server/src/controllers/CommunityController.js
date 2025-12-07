const communityService = require('../services/CommunityService');

class CommunityController {
    constructor(service) {
        this.service = service;
    }

    getAll = async (req, res) => {
        try {
            const communities = await this.service.getAllCommunities();
            res.json(communities);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    create = async (req, res) => {
        try {
            const newCommunity = await this.service.createCommunity(req.body);
            res.status(201).json(newCommunity);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    join = async (req, res) => {
        try {
            const result = await this.service.joinCommunity(req.params.id);
            res.json(result);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };
}

module.exports = new CommunityController(communityService);