import { useState } from 'react'

function AuthForm({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  const isLogin = mode === 'login'

  const switchMode = () => {
    setMode(isLogin ? 'register' : 'login')
    setError('')
    setMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    setMessage('')

    try {
      const res = await fetch(isLogin ? '/login' : '/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error)
      } else if (isLogin) {
        onLogin(data.token)
      } else {
        setMode('login')
        setPassword('')
        setMessage(data.message)
      }
    } catch (err) {
      setError('Could not reach the server')
    }

    setSending(false)
  }

  return (
    <form className="workout-form" onSubmit={handleSubmit}>
      <h3>{isLogin ? 'Login' : 'Register'}</h3>

      <label htmlFor="username">Username:</label>
      <input
        id="username"
        type="text"
        autoComplete="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <label htmlFor="password">Password:</label>
      <input
        id="password"
        type="password"
        autoComplete={isLogin ? 'current-password' : 'new-password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" disabled={sending}>{isLogin ? 'Login' : 'Register'}</button>
      <button type="button" className="link-btn" onClick={switchMode}>
        {isLogin ? 'New here? Register' : 'Have an account? Login'}
      </button>

      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}
    </form>
  )
}

export default AuthForm
