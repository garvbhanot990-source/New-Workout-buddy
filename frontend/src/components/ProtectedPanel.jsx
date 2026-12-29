import { useState } from 'react'

function ProtectedPanel({ token, onLogout }) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const openProtected = async () => {
    setMessage('')
    setError('')

    try {
      // send the stored token with the request
      const res = await fetch('/protected', {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error)
        return
      }

      setMessage(data.message)
    } catch (err) {
      setError('Could not reach the server')
    }
  }

  return (
    <div className="workout-form">
      <h3>You are logged in</h3>
      <button onClick={openProtected}>Open protected route</button>
      <button className="link-btn" onClick={onLogout}>Logout</button>

      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}
    </div>
  )
}

export default ProtectedPanel
