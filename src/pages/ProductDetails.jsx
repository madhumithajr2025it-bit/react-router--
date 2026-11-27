import { useParams } from 'react-router-dom'

const products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Headphones', price: 2000 },
  { id: 3, name: 'Smart Watch', price: 3000 }
]

export default function ProductDetails() {
  const { id } = useParams()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  if (!product) {
    return <h2>Product Not Found</h2>
  }

  return (
    <section className="page">
      <h1>{product.name}</h1>
      <p>Product ID: {product.id}</p>
      <h3>Price: ₹{product.price}</h3>
    </section>
  )
}