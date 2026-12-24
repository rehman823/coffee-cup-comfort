import ProductCard from './ProductCard'
import { products } from '../data/products'

const FeaturedProducts = () => {
  const featuredProducts = products.filter(product => product.featured)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Coffee
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hand-selected premium coffees that represent the best of what we offer. 
            Each bean tells a story of quality and craftsmanship.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts