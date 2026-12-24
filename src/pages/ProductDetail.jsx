import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const ProductDetail = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  
  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/products" className="text-coffee-600 hover:text-coffee-700">
            ← Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setQuantity(1)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/products" className="text-coffee-600 hover:text-coffee-700 mb-6 inline-block">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {product.name}
          </h1>
          
          <div className="flex items-center mb-4">
            <span className="text-3xl font-bold text-coffee-600 mr-4">
              ${product.price}
            </span>
            <span className="bg-coffee-100 text-coffee-800 px-3 py-1 rounded-full text-sm">
              {product.category}
            </span>
          </div>

          <p className="text-gray-700 mb-6 text-lg leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Roast Level</h3>
              <p className="text-gray-600">{product.roastLevel}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Origin</h3>
              <p className="text-gray-600">{product.origin}</p>
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="flex items-center space-x-4 mb-6">
              <label className="font-semibold text-gray-900">Quantity:</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="border border-gray-300 rounded px-3 py-2 focus:ring-coffee-500 focus:border-coffee-500"
              >
                {[1, 2, 3, 4, 5].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-50 border-2 bg-coffee-600 text-black py-3 px-6 rounded-lg font-semibold hover:bg-coffee-700 transition-colors mb-4"
            >
              Add to Cart
            </button>

            <div className="text-sm text-gray-600">
              <p>✓ Free shipping on orders over $50</p>
              <p>✓ Freshly roasted within 48 hours</p>
              <p>✓ 30-day satisfaction guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail