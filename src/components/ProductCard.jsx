export default function ProductCard({ product }) {
  return (
    <div className="card">
      <div className="emoji">{product.emoji}</div>
      <h3>{product.name}</h3>
      <p className="muted">{product.category}</p>
      <p className="price">₹{product.price.toLocaleString('en-IN')}</p>
    </div>
  )
}
