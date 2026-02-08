const Candidate = require('../models/Candidate');


// ADD CANDIDATE (ADMIN) 
exports.addCandidate = async (req, res) => {
  try {
    const { name, party } = req.body;

    const candidate = new Candidate({
      name,
      party,
      votes: 0
    });

    await candidate.save();

    res.status(201).json({
      message: 'Candidate added successfully',
      candidate
    });

  } catch (err) {
    res.status(500).json({ message: 'Error adding candidate' });
  }
};


//  GET ALL CANDIDATES (USER + ADMIN) 
exports.getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.status(200).json(candidates);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching candidates' });
  }
};


// UPDATE CANDIDATE (ADMIN) 
exports.updateCandidate = async (req, res) => {
  try {
    const { name, party } = req.body;

    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    candidate.name = name || candidate.name;
    candidate.party = party || candidate.party;

    await candidate.save();

    res.status(200).json({
      message: 'Candidate updated successfully',
      candidate
    });

  } catch (err) {
    res.status(500).json({ message: 'Error updating candidate' });
  }
};


// DELETE CANDIDATE (ADMIN)
exports.deleteCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    await candidate.deleteOne();

    res.status(200).json({
      message: 'Candidate deleted successfully'
    });

  } catch (err) {
    res.status(500).json({ message: 'Error deleting candidate' });
  }
};
