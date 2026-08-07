const Certificate = require('../models/Certificate');

// @desc    Get all certificates for current user
// @route   GET /api/certificates
// @access  Private
const getCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: certificates,
    });
  } catch (error) {
    console.error('Get certificates error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching certificates',
    });
  }
};

// @desc    Add a new certificate
// @route   POST /api/certificates
// @access  Private
const addCertificate = async (req, res) => {
  try {
    const { title, provider, completionDate, certificateLink } = req.body;

    if (!title || !provider) {
      return res.status(400).json({
        success: false,
        message: 'Title and provider are required',
      });
    }

    const certificate = await Certificate.create({
      userId: req.user.id,
      title,
      provider,
      completionDate,
      certificateLink,
    });

    res.status(201).json({
      success: true,
      data: certificate,
    });
  } catch (error) {
    console.error('Add certificate error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while adding certificate',
    });
  }
};

// @desc    Update a certificate
// @route   PUT /api/certificates/:id
// @access  Private
const updateCertificate = async (req, res) => {
  try {
    let certificate = await Certificate.findById(req.params.id);

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found',
      });
    }

    // Verify ownership
    if (certificate.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this certificate',
      });
    }

    certificate = await Certificate.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: certificate,
    });
  } catch (error) {
    console.error('Update certificate error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while updating certificate',
    });
  }
};

// @desc    Delete a certificate
// @route   DELETE /api/certificates/:id
// @access  Private
const deleteCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id);

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found',
      });
    }

    // Verify ownership
    if (certificate.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this certificate',
      });
    }

    await Certificate.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
      message: 'Certificate deleted successfully',
    });
  } catch (error) {
    console.error('Delete certificate error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting certificate',
    });
  }
};

module.exports = {
  getCertificates,
  addCertificate,
  updateCertificate,
  deleteCertificate,
};
