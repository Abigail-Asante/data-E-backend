const multer = require('multer');
const Blog = require('../models/Blog');
const { uploadToCloudinary } = require('../utils/cloudinary');

const upload = multer({ dest: 'uploads/' });

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
exports.getBlogs = async (req, res) => {
  try {
    const { published } = req.query;
    const filter = published === 'true' ? { published: true } : {};

    const blogs = await Blog.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      count: blogs.length,
      data: blogs
    });
  } catch (error) {
    console.error('Get blogs error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get single blog
// @route   GET /api/blogs/:id
// @access  Public
exports.getBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        status: 'error',
        message: 'Blog not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: blog
    });
  } catch (error) {
    console.error('Get blog error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};

// @desc    Create new blog
// @route   POST /api/blogs
// @access  Private
exports.createBlog = [
  upload.single('image'),
  async (req, res) => {
    try {
      const { title, content, category, author, published } = req.body;

      let imageUrl = '';
      if (req.file) {
        imageUrl = await uploadToCloudinary(req.file.path, 'blogs', 'image');
      }

      const blog = await Blog.create({
        title,
        content,
        category,
        author: author || 'Admin',
        imageUrl,
        published: published === 'true'
      });

      res.status(201).json({
        status: 'success',
        data: blog
      });
    } catch (error) {
      console.error('Create blog error:', error);
      res.status(500).json({
        status: 'error',
        message: error.message || 'Error creating blog'
      });
    }
  }
];

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private
exports.updateBlog = [
  upload.single('image'),
  async (req, res) => {
    try {
      const blog = await Blog.findById(req.params.id);
      
      if (!blog) {
        return res.status(404).json({
          status: 'error',
          message: 'Blog not found'
        });
      }

      const { title, content, category, author, published } = req.body;

      if (title) blog.title = title;
      if (content) blog.content = content;
      if (category) blog.category = category;
      if (author) blog.author = author;
      if (published !== undefined) blog.published = published === 'true';

      if (req.file) {
        blog.imageUrl = await uploadToCloudinary(req.file.path, 'blogs', 'image');
      }

      await blog.save();

      res.status(200).json({
        status: 'success',
        data: blog
      });
    } catch (error) {
      console.error('Update blog error:', error);
      res.status(500).json({
        status: 'error',
        message: error.message || 'Error updating blog'
      });
    }
  }
];

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        status: 'error',
        message: 'Blog not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    console.error('Delete blog error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Server error'
    });
  }
};
