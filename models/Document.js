const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  fileUrl: {
    type: String,
    required: [true, 'File URL is required']
  },
  filename: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Report', 'Policy Brief', 'Research Paper', 'Guide', 'Other'],
    default: 'Other'
  },
  fileSize: {
    type: Number,
    default: 0
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Document', documentSchema);
