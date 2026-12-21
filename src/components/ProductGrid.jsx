import ProductCard from '../ProductCard.jsx'

export function ProductGrid({ products, onOrder }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {products.map((kopi) => (
        <ProductCard key={kopi.id} kopi={kopi} onOrder={onOrder} />
      ))}
    </div>
  )
}
