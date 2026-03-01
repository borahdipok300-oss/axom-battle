// tournamentController.js

// Import necessary modules
const Tournament = require('../models/Tournament');
const User = require('../models/User');

// Create a new tournament
exports.createTournament = async (req, res) => {
    const { name, date, location } = req.body;
    try {
        const newTournament = new Tournament({ name, date, location });
        await newTournament.save();
        res.status(201).json({ message: 'Tournament created successfully!', tournament: newTournament });
    } catch (error) {
        res.status(500).json({ message: 'Failed to create tournament', error });
    }
};

// Get all tournaments
exports.getTournaments = async (req, res) => {
    try {
        const tournaments = await Tournament.find();
        res.status(200).json(tournaments);
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve tournaments', error });
    }
};

// Get a single tournament by ID
exports.getTournamentById = async (req, res) => {
    const { id } = req.params;
    try {
        const tournament = await Tournament.findById(id);
        if (!tournament) return res.status(404).json({ message: 'Tournament not found' });
        res.status(200).json(tournament);
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve tournament', error });
    }
};

// Update a tournament
exports.updateTournament = async (req, res) => {
    const { id } = req.params;
    const updatedData = req.body;
    try {
        const tournament = await Tournament.findByIdAndUpdate(id, updatedData, { new: true });
        if (!tournament) return res.status(404).json({ message: 'Tournament not found' });
        res.status(200).json({ message: 'Tournament updated successfully!', tournament });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update tournament', error });
    }
};

// Delete a tournament
exports.deleteTournament = async (req, res) => {
    const { id } = req.params;
    try {
        const tournament = await Tournament.findByIdAndDelete(id);
        if (!tournament) return res.status(404).json({ message: 'Tournament not found' });
        res.status(200).json({ message: 'Tournament deleted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete tournament', error });
    }
};