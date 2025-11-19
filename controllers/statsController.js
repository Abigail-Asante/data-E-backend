const Blog = require('../models/Blog');
const Document = require('../models/Document');
const Contact = require('../models/Contact');
const Stats = require('../models/Stats');

// @desc    Get dashboard statistics
// @route   GET /api/stats
// @access  Private
exports.getStats = async (req, res) => {
  try {
    const [
      totalBlogs,
      publishedBlogs,
      unpublishedBlogs,
      totalDocuments,
      totalMessages,
      unreadMessages,
      statsDoc
    ] = await Promise.all([
      Blog.countDocuments(),
      Blog.countDocuments({ published: true }),
      Blog.countDocuments({ published: false }),
      Document.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ read: false }),
      Stats.findOne() || Stats.create({ totalVisits: 0 })
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        totalBlogs,
        publishedBlogs,
        unpublishedBlogs,
        totalDocuments,
        totalMessages,
        unreadMessages,
        totalVisits: statsDoc.totalVisits || 0
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};
