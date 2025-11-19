const Contact = require('../models/Contact');
const { sendContactEmail } = require('../utils/email');

// @desc    Send contact message
// @route   POST /api/contact
// @access  Public
exports.sendMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide name, email, and message'
      });
    }

    const contact = await Contact.create({
      name,
      email,
      subject: subject || 'No subject',
      message
    });

    // Send email notification
    try {
      await sendContactEmail(name, email, subject || 'No subject', message);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the request if email fails
    }

    res.status(201).json({
      status: 'success',
      data: contact,
      message: 'Message sent successfully'
    });
  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get all messages
// @route   GET /api/contact/messages
// @access  Private
exports.getMessages = async (req, res) => {
  try {
    const messages = await Contact.find({}).sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      count: messages.length,
      data: messages
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};

// @desc    Mark message as read
// @route   PATCH /api/contact/:id
// @access  Private
exports.markAsRead = async (req, res) => {
  try {
    const { read } = req.body;
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { read },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({
        status: 'error',
        message: 'Message not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: message
    });
  } catch (error) {
    console.error('Update message error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};

// @desc    Delete message
// @route   DELETE /api/contact/:id
// @access  Private
exports.deleteMessage = async (req, res) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({
        status: 'error',
        message: 'Message not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Message deleted successfully'
    });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};
