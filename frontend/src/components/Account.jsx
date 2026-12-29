import { useState } from 'react'
import AuthForm from './AuthForm'
import ProtectedPanel from './ProtectedPanel'

function Account() {
  // stay logged in after a page refresh
  const [token, setToken] = useState(localStorage.getItem('token'))

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  return (
    <div className="account">
      {token ? (
        <ProtectedPanel token={token} onLogout={handleLogout} />
      ) : (
        <AuthForm onLogin={handleLogin} />
      )}
    </div>
  )
}

export default Account
