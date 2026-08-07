const Skill = require('../models/Skill');

// @desc    Get all skills for current user
// @route   GET /api/skills
// @access  Private
const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: skills,
    });
  } catch (error) {
    console.error('Get skills error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching skills',
    });
  }
};

// @desc    Add a new skill
// @route   POST /api/skills
// @access  Private
const addSkill = async (req, res) => {
  try {
    const { skillName, level, category } = req.body;

    if (!skillName) {
      return res.status(400).json({
        success: false,
        message: 'Skill name is required',
      });
    }

    const skill = await Skill.create({
      userId: req.user.id,
      skillName,
      level,
      category,
    });

    res.status(201).json({
      success: true,
      data: skill,
    });
  } catch (error) {
    console.error('Add skill error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while adding skill',
    });
  }
};

// @desc    Update a skill
// @route   PUT /api/skills/:id
// @access  Private
const updateSkill = async (req, res) => {
  try {
    let skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      });
    }

    // Verify ownership
    if (skill.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this skill',
      });
    }

    skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: skill,
    });
  } catch (error) {
    console.error('Update skill error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while updating skill',
    });
  }
};

// @desc    Delete a skill
// @route   DELETE /api/skills/:id
// @access  Private
const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      });
    }

    // Verify ownership
    if (skill.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this skill',
      });
    }

    await Skill.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
      message: 'Skill deleted successfully',
    });
  } catch (error) {
    console.error('Delete skill error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting skill',
    });
  }
};

module.exports = {
  getSkills,
  addSkill,
  updateSkill,
  deleteSkill,
};
