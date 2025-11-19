const express = require('express');
const router = express.Router();
const { getDocuments, getDocument, uploadDocument, deleteDocument } = require('../controllers/documentController');
const { protect } = require('../middleware/auth');

router.get('/', getDocuments);
router.get('/:id', getDocument);
router.post('/', protect, uploadDocument);
router.delete('/:id', protect, deleteDocument);

module.exports = router;
