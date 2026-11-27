import { Link } from 'react-router-dom'
export default function Home() {
  return (
    <section className="page">
      <h1>Welcome to ShopLite</h1>
      <p>A tiny store to practise React Router DOM.</p>
      <Link to="/products" className="btn">
  Shop Now
</Link>
    </section>
  )
}
