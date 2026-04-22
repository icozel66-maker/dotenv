const express = require('express');
const { register, login } = require('../controllers/auth.js');
const auth = require('../middleware/auth.js'); // geçici
const router = express.Router();
router.post('/register', register);
router.post('/login', login);

// Test için korumalı bir endpoint
router.get('/test-auth', auth, (req, res) => {
    res.status(200).json({ message: "Middleware çalışıyor, kullanıcı ID'niz: " + req.userId });
});
module.exports = router;