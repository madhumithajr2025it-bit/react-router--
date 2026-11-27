// TODO (Step 4): Replace every <a href="..."> with <NavLink to="...">
//   - import { NavLink } from 'react-router-dom'
//   - add the `end` prop on the Home link
// Plain <a> tags reload the whole page. Check the Network tab before and after.
import { NavLink } from 'react-router-dom'
export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">ShopLite</span>
      <div className="links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/login">Login</NavLink>
      </div>
    </nav>
  )
}
