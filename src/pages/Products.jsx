import { Link } from 'react-router-dom'

export default function Products() {
  const products = [
    { id: 1, name: 'Laptop', price: 50000 },
    { id: 2, name: 'Headphones', price: 2000 },
    { id: 3, name: 'Smart Watch', price: 3000 }
  ]

  return (
    <section className="page">
      <h1>Our Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>

          <Link to={`/products/${product.id}`}>
            View Details
          </Link>

          <hr />
        </div>
      ))}
    </section>
  )
}