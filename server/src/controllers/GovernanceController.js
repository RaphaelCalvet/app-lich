const governanceService = require('../services/GovernanceService');

class GovernanceController {
    constructor() {
        this.repository = require('../repositories/GovernanceRepository');
    }

    getAllProposals = async (req, res) => {
        try {
            const proposals = await this.repository.findAll();
            res.json(proposals);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    createProposal = async (req, res) => {
        try {
            const newProposal = await this.repository.create(req.body);
            res.status(201).json(newProposal);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    vote = async (req, res) => {
        try {
            const { id } = req.params;
            const { voteType } = req.body;

            if (!['for', 'against'].includes(voteType)) {
                return res.status(400).json({ error: "Tipo de voto inválido" });
            }

            const updatedProposal = await this.repository.registerVote(id, voteType);
            res.json(updatedProposal);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
}

module.exports = new GovernanceController();