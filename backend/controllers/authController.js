const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const users = require('../models/users')

// read username and password from the request, only if both are text
const readInput = (body) => {
  const { username, password } = body || {}

  return {
    username: typeof username === 'string' ? username.trim() : '',
    password: typeof password === 'string' ? password : ''
  }
}

// POST /register
const register = async (req, res) => {
  const { username, password } = readInput(req.body)

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' })
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' })
  }

  // never save the real password, only its hash
  const hash = await bcrypt.hash(password, 10)

  if (users.find((user) => user.username === username)) {
    return res.status(409).json({ error: 'Username is already taken' })
  }

  users.push({ username, password: hash })
  res.status(201).json({ message: 'Registered, you can log in now' })
}

// POST /login
const login = async (req, res) => {
  const { username, password } = readInput(req.body)
  const user = users.find((u) => u.username === username)
  const passwordOk = user && (await bcrypt.compare(password, user.password))

  if (!passwordOk) {
    return res.status(401).json({ error: 'Wrong username or password' })
  }

  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '1h' })
  res.status(200).json({ username, token })
}

// GET /protected
const getProtected = (req, res) => {
  res.status(200).json({
    message: `Hello ${req.user.username}, this is the protected route`
  })
}

module.exports = { register, login, getProtected }
