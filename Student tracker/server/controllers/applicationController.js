const Application = require('../models/Application');

// @desc    Get all applications for current user
// @route   GET /api/applications
// @access  Private
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.id }).sort({ appliedDate: -1 });
    res.status(200).json({
      success: true,
      data: applications,
    });
  } catch (error) {
    console.error('Get applications error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching applications',
    });
  }
};

// @desc    Add a new application
// @route   POST /api/applications
// @access  Private
const addApplication = async (req, res) => {
  try {
    const { companyName, role, appliedDate, status, notes } = req.body;

    if (!companyName) {
      return res.status(400).json({
        success: false,
        message: 'Company name is required',
      });
    }

    const application = await Application.create({
      userId: req.user.id,
      companyName,
      role,
      appliedDate,
      status,
      notes,
    });

    res.status(201).json({
      success: true,
      data: application,
    });
  } catch (error) {
    console.error('Add application error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while adding application',
    });
  }
};

// @desc    Update an application
// @route   PUT /api/applications/:id
// @access  Private
const updateApplication = async (req, res) => {
  try {
    let application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    // Verify ownership
    if (application.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this application',
      });
    }

    application = await Application.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    console.error('Update application error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while updating application',
    });
  }
};

// @desc    Delete an application
// @route   DELETE /api/applications/:id
// @access  Private
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    // Verify ownership
    if (application.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this application',
      });
    }

    await Application.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
      message: 'Application deleted successfully',
    });
  } catch (error) {
    console.error('Delete application error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting application',
    });
  }
};

module.exports = {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
};
