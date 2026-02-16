import Link from 'next/link'
import { FiMapPin, FiCalendar, FiGlobe, FiArrowRight } from 'react-icons/fi'

export const metadata = {
  title: 'International Tours - New Scenaric Travels',
  description: 'Explore the world with our premium international tour packages to exotic destinations.',
}

export default function InternationalTours() {
  const tours = [
    {
      id: 1,
      name: 'European Grand Tour',
      duration: '14 Days / 13 Nights',
      price: '₹3,31,917',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Explore the best of Europe with visits to iconic cities, historical landmarks, and cultural experiences.',
      highlights: ['Multiple Countries', 'Historic Sites', 'Cultural Immersion'],
    },
    {
      id: 2,
      name: 'Tropical Paradise',
      duration: '10 Days / 9 Nights',
      price: '₹2,07,417',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Relax in tropical destinations with pristine beaches, crystal-clear waters, and luxury resorts.',
      highlights: ['Beach Resorts', 'Water Activities', 'Island Hopping'],
    },
    {
      id: 3,
      name: 'Asian Adventure',
      duration: '12 Days / 11 Nights',
      price: '₹2,40,417',
      image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Discover the rich cultures, ancient temples, and modern cities of Asia.',
      highlights: ['Cultural Sites', 'Local Cuisine', 'Shopping'],
    },
    {
      id: 4,
      name: 'African Safari',
      duration: '15 Days / 14 Nights',
      price: '₹3,73,417',
      image: 'https://images.unsplash.com/photo-1526080676457-4544bf0ebba9?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Experience the wild beauty of Africa with game drives, wildlife viewing, and luxury lodges.',
      highlights: ['Wildlife Viewing', 'Game Drives', 'Luxury Lodges'],
    },
    {
      id: 5,
      name: 'Middle East Discovery',
      duration: '8 Days / 7 Nights',
      price: '₹1,82,517',
      image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Explore ancient civilizations, modern cities, and desert landscapes in the Middle East.',
      highlights: ['Historical Sites', 'Desert Tours', 'Modern Cities'],
    },
    {
      id: 6,
      name: 'Americas Explorer',
      duration: '18 Days / 17 Nights',
      price: '₹4,39,817',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Journey through North and South America, from bustling cities to natural wonders.',
      highlights: ['Natural Wonders', 'City Tours', 'Adventure Activities'],
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">International Tours</h1>
          <p className="text-xl text-gold-100 max-w-3xl mx-auto">
            Explore the world with our premium international tour packages to exotic destinations
          </p>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${tour.image})` }}
                  ></div>
                  <div className="absolute top-4 right-4 bg-gold-600 text-white px-4 py-2 rounded-lg font-semibold">
                    {tour.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tour.name}</h3>
                  <div className="flex items-center text-gray-600 mb-4 space-x-4">
                    <span className="flex items-center">
                      <FiCalendar className="mr-2" />
                      {tour.duration}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{tour.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tour.highlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gold-100 text-gold-700 rounded-full text-sm"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-gold-600 font-semibold hover:text-gold-700 transition-colors"
                  >
                    Book Now <FiArrowRight className="ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-gold-600 to-gold-700 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Explore the World?
          </h2>
          <p className="text-xl mb-8 text-gold-100">
            Contact us to customize your perfect international adventure
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-gold-600 hover:bg-gold-50">
            Plan Your Trip
          </Link>
        </div>
      </section>
    </div>
  )
}

