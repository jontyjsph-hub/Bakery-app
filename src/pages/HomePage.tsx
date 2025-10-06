import { ArrowRight, Cake, Coffee, Croissant, Star } from 'lucide-react';
import { Product, Testimonial } from '../types';
import ProductCard from '../components/ProductCard';

interface HomePageProps {
  featuredProducts: Product[];
  testimonials: Testimonial[];
  onAddToCart: (product: Product) => void;
  onNavigate: (page: string) => void;
}

export default function HomePage({
  featuredProducts,
  testimonials,
  onAddToCart,
  onNavigate,
}: HomePageProps) {
  return (
    <div>
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Welcome to Sweet Haven
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Where every bite is a moment of pure happiness
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate('menu')}
              className="bg-amber-600 text-white px-8 py-4 rounded-full hover:bg-amber-500 transition-all hover:scale-105 font-bold text-lg shadow-2xl flex items-center gap-2"
            >
              Order Now
              <ArrowRight size={20} />
            </button>
            <button
              onClick={() => onNavigate('menu')}
              className="bg-white text-amber-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-all hover:scale-105 font-bold text-lg shadow-2xl"
            >
              See Menu
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cake size={40} className="text-amber-900" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Custom Cakes
              </h3>
              <p className="text-gray-600 mb-4">
                Personalized cakes for your special moments, crafted with love and attention to detail
              </p>
              <button
                onClick={() => onNavigate('menu')}
                className="text-amber-900 font-semibold hover:text-amber-700 transition-colors"
              >
                Learn More →
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Croissant size={40} className="text-amber-900" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Fresh Daily
              </h3>
              <p className="text-gray-600 mb-4">
                Everything baked fresh every morning using premium ingredients and traditional methods
              </p>
              <button
                onClick={() => onNavigate('about')}
                className="text-amber-900 font-semibold hover:text-amber-700 transition-colors"
              >
                Our Story →
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee size={40} className="text-amber-900" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Coffee & More
              </h3>
              <p className="text-gray-600 mb-4">
                Premium coffee and beverages to perfectly complement your treats
              </p>
              <button
                onClick={() => onNavigate('menu')}
                className="text-amber-900 font-semibold hover:text-amber-700 transition-colors"
              >
                View Menu →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Bestselling Treats
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most loved creations, handcrafted with the finest ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => onNavigate('menu')}
              className="bg-amber-900 text-white px-8 py-3 rounded-full hover:bg-amber-800 transition-all hover:scale-105 font-semibold inline-flex items-center gap-2"
            >
              View All Products
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-rose-50 via-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-amber-600 to-amber-800 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Special Offer This Week!
            </h2>
            <p className="text-xl mb-6">
              Get 20% off on all seasonal cakes and desserts
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onNavigate('menu')}
                className="bg-white text-amber-900 px-8 py-3 rounded-full hover:bg-gray-100 transition-all hover:scale-105 font-bold"
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of happy customers who love our treats
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.customerImage}
                    alt={testimonial.customerName}
                    className="w-16 h-16 rounded-full object-cover border-4 border-amber-200"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">
                      {testimonial.customerName}
                    </h4>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="text-amber-500 fill-current"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm italic">
                  "{testimonial.review}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
