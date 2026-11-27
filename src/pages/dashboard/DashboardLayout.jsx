import { Outlet, Link, useNavigate } from 'react-router-dom'

export default function DashboardLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('isLoggedIn')
    navigate('/login')
  }

  return (
    <section className="page">
      <h1>Dashboard</h1>

      <nav>
        <Link to="/dashboard">Overview</Link>
        {' | '}
        <Link to="/dashboard/profile">Profile</Link>
        {' | '}
        <Link to="/dashboard/settings">Settings</Link>
      </nav>

      <br />

      <button onClick={handleLogout}>
        Logout
      </button>

      <hr />

      <Outlet />
    </section>
  )
}