import Hero from '../components/Hero'
import FeaturedProducts from '../components/FeaturedProducts'

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
      
      {/* About Section */}
      <section className="py-16 bg-gray-100">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Crafted with Passion
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                For over two decades, we've been dedicated to sourcing the finest coffee beans 
                from around the world. Our master roasters bring out the unique characteristics 
                of each origin, creating unforgettable flavors in every cup.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-coffee-600">500+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-coffee-600">20+</div>
                  <div className="text-sm text-gray-600">Coffee Origins</div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop"
                alt="Coffee roasting"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      {/* <section className="py-16 bg-coffee-800 text-white"> */}
      <section className="py-16 bg-gray-100 text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg mb-8">
            Get the latest updates on new coffee arrivals, brewing tips, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="focus:outline-none focus:ring-0 border-2 flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-coffee-500"
            />
            <button className="bg-red-500 px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home