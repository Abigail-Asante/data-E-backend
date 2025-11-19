const multer = require('multer');
const Document = require('../models/Document');
const { uploadToCloudinary } = require('../utils/cloudinary');

const upload = multer({ dest: 'uploads/' });

// @desc    Get all documents
// @route   GET /api/documents
// @access  Public
exports.getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({}).sort({ uploadedAt: -1 });

    res.status(200).json({
      status: 'success',
      count: documents.length,
      data: documents
    });
  } catch (error) {
    console.error('Get documents error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get single document
// @route   GET /api/documents/:id
// @access  Public
exports.getDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: document
    });
  } catch (error) {
    console.error('Get document error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};

// @desc    Upload document
// @route   POST /api/documents
// @access  Private
exports.uploadDocument = [
  upload.single('file'),
  async (req, res) => {
    try {
      const { title, description, category } = req.body;

      if (!req.file) {
        return res.status(400).json({
          status: 'error',
          message: 'No file uploaded'
        });
      }

      const fileUrl = await uploadToCloudinary(req.file.path, 'documents', 'raw');

      const document = await Document.create({
        title,
        description: description || '',
        fileUrl,
        filename: req.file.originalname || 'document.pdf',
        category: category || 'Other',
        fileSize: req.file.size
      });

      res.status(201).json({
        status: 'success',
        data: document
      });
    } catch (error) {
      console.error('Upload document error:', error);
      res.status(500).json({
        status: 'error',
        message: error.message || 'Error uploading document'
      });
    }
  }
];

// @desc    Delete document
// @route   DELETE /api/documents/:id
// @access  Private
exports.deleteDocument = async (req, res) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Document deleted successfully'
    });
  } catch (error) {
    console.error('Delete document error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};
