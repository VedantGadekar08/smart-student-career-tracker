const StudyLog = require('../models/StudyLog');

// @desc    Get all study logs for current user
// @route   GET /api/studylogs
// @access  Private
const getStudyLogs = async (req, res) => {
  try {
    const studyLogs = await StudyLog.find({ userId: req.user.id }).sort({ date: -1 });
    res.status(200).json({
      success: true,
      data: studyLogs,
    });
  } catch (error) {
    console.error('Get study logs error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching study logs',
    });
  }
};

// @desc    Add a new study log
// @route   POST /api/studylogs
// @access  Private
const addStudyLog = async (req, res) => {
  try {
    const { subject, hours, date, notes } = req.body;

    if (!subject || !hours) {
      return res.status(400).json({
        success: false,
        message: 'Subject and hours are required',
      });
    }

    const studyLog = await StudyLog.create({
      userId: req.user.id,
      subject,
      hours,
      date,
      notes,
    });

    res.status(201).json({
      success: true,
      data: studyLog,
    });
  } catch (error) {
    console.error('Add study log error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while adding study log',
    });
  }
};

// @desc    Delete a study log
// @route   DELETE /api/studylogs/:id
// @access  Private
const deleteStudyLog = async (req, res) => {
  try {
    const studyLog = await StudyLog.findById(req.params.id);

    if (!studyLog) {
      return res.status(404).json({
        success: false,
        message: 'Study log not found',
      });
    }

    // Verify ownership
    if (studyLog.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this study log',
      });
    }

    await StudyLog.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
      message: 'Study log deleted successfully',
    });
  } catch (error) {
    console.error('Delete study log error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting study log',
    });
  }
};

module.exports = {
  getStudyLogs,
  addStudyLog,
  deleteStudyLog,
};
