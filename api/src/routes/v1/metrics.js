const express = require('express');
const router = express.Router();
const AuthMiddleware = require('../../middleware/auth');

// Placeholder routes - following same pattern as auth
router.get('/', AuthMiddleware.authenticate, (req, res) => {
    res.json({ success: true, data: { message: 'metrics endpoint ready' } });
});

module.exports = router;
