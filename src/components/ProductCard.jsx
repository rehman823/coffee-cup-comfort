import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900">
            <Link to={`/product/${product.id}`} className="hover:text-coffee-700">
              {product.name}
            </Link>
          </h3>
          <span className="text-lg font-bold text-coffee-600">${product.price}</span>
        </div>
        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
        <p className="text-sm text-gray-700 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-xs bg-coffee-100 text-coffee-800 px-2 py-1 rounded">
            {product.roastLevel}
          </span>
          <button onClick={handleAddToCart}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard