const jwt = require('jsonwebtoken')

// lets the request through only if it has a valid token
const requireAuth = (req, res, next) => {
  // header looks like: Authorization: Bearer <token>
  const [type, token] = (req.headers.authorization || '').split(' ')

  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Please log in first' })
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch (err) {
    res.status(401).json({ error: 'Token is invalid or expired, log in again' })
  }
}

module.exports = requireAuth
