export default function Dashboard() {
  const username = localStorage.getItem('username') || 'Guest'
  return (
    <section className="page">
      <h1>Dashboard</h1>
      <p>Hi, {username}! Your orders and profile will appear here.</p>
    </section>
  )
}
