import { useSearchParams } from 'react-router-dom'

export default function ProductSearch() {
  const [searchParams, setSearchParams] = useSearchParams()

  const search = searchParams.get('search') || ''

  function handleSearch(event) {
    setSearchParams({ search: event.target.value })
  }

  const products = ['Laptop', 'Headphones', 'Smart Watch', 'Mobile']

  const filteredProducts = products.filter((product) =>
    product.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="page">
      <h1>Search Products</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={handleSearch}
      />

      <h3>Results:</h3>

      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <p key={product}>{product}</p>
        ))
      ) : (
        <p>No products found</p>
      )}
    </section>
  )
}