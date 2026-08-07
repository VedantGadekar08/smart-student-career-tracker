const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getCertificates,
  addCertificate,
  updateCertificate,
  deleteCertificate,
} = require('../controllers/certificateController');

// All routes are protected
router.use(auth);

// @route   GET /api/certificates
// @desc    Get all certificates for current user
// @access  Private
router.get('/', getCertificates);

// @route   POST /api/certificates
// @desc    Add a new certificate
// @access  Private
router.post('/', addCertificate);

// @route   PUT /api/certificates/:id
// @desc    Update a certificate
// @access  Private
router.put('/:id', updateCertificate);

// @route   DELETE /api/certificates/:id
// @desc    Delete a certificate
// @access  Private
router.delete('/:id', deleteCertificate);

module.exports = router;
