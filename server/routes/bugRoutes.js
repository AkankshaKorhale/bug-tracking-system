const express = require('express');
const {
  getBugs,
  getStats,
  getBugById,
  createBug,
  updateBug,
  deleteBug,
} = require('../controllers/bugController');
const validateBug = require('../middleware/validateBug');

const router = express.Router();

router.get('/', getBugs);
router.get('/stats', getStats); // must be declared before "/:id"
router.post('/', validateBug(false), createBug);
router.get('/:id', getBugById);
router.put('/:id', validateBug(true), updateBug);
router.patch('/:id', validateBug(true), updateBug);
router.delete('/:id', deleteBug);

module.exports = router;
