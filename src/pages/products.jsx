import { useState, useMemo } from 'react'
import ProductCard from '../components/ProductCard'
import ProductFilter from '../components/ProductFilter'
import { products } from '../data/products'

const Products = () => {
  const [filters, setFilters] = useState({
    category: 'All',
    roastLevel: 'All',
    maxPrice: 100
  })

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const categoryMatch = filters.category === 'All' || product.category === filters.category
      const roastMatch = filters.roastLevel === 'All' || product.roastLevel === filters.roastLevel
      const priceMatch = product.price <= filters.maxPrice
      
      return categoryMatch && roastMatch && priceMatch
    })
  }, [filters])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Coffee Collection
        </h1>
        <p className="text-lg text-gray-600">
          Explore our carefully curated selection of premium coffee beans from around the world.
        </p>
      </div>

      <ProductFilter filters={filters} onFilterChange={setFilters} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">
            No products found matching your criteria. Try adjusting your filters.
          </p>
        </div>
      )}
    </div>
  )
}

export default Products