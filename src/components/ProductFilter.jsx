const ProductFilter = ({ filters, onFilterChange }) => {
  const categories = ['All', 'Single Origin', 'Blend', 'Dark Roast', 'Premium', 'Espresso', 'Decaf']
  const roastLevels = ['All', 'Light', 'Medium', 'Medium-Dark', 'Dark']

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-lg font-semibold mb-4">Filter Products</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-coffee-500 focus:border-coffee-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Roast Level
          </label>
          <select
            value={filters.roastLevel}
            onChange={(e) => onFilterChange({ ...filters, roastLevel: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-coffee-500 focus:border-coffee-500"
          >
            {roastLevels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Price Range: $0 - ${filters.maxPrice}
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={filters.maxPrice}
          onChange={(e) => onFilterChange({ ...filters, maxPrice: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>
    </div>
  )
}

export default ProductFilter