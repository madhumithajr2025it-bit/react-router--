import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  function handleLogin() {
    localStorage.setItem('isLoggedIn', 'true')
    navigate('/dashboard')
  }

  return (
    <section className="page">
      <h1>Login</h1>

      <p>Welcome to ShopLite!</p>

      <button onClick={handleLogin}>
        Login
      </button>
    </section>
  )
}