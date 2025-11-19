const express = require('express');
const router = express.Router();
const { sendMessage, getMessages, markAsRead, deleteMessage } = require('../controllers/contactController');
const { protect } = require('../middleware/auth');

router.post('/', sendMessage);
router.get('/messages', protect, getMessages);
router.patch('/:id', protect, markAsRead);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
