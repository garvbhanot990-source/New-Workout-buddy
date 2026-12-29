const express = require('express')
const { register, login, getProtected } = require('../controllers/authController')
const requireAuth = require('../middleware/requireAuth')

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.get('/protected', requireAuth, getProtected)

module.exports = router
