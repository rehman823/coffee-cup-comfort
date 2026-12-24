import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="relative bg-hero text-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Premium Coffee
            <span className="block text-yellow-300">Roasted Fresh Daily</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Discover the world's finest coffee beans, expertly roasted and delivered to your door. 
            Experience the perfect cup every morning.
          </p>
          <div className="space-x-4">
            <Link
              to="/products"
              className="inline-block border-2 px-8 py-3 rounded-lg font-semibold"
            >
              Shop Now
            </Link>
            <Link
              to="/about"
              className="inline-block border-2 px-8 py-3 rounded-lg font-semibold"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero