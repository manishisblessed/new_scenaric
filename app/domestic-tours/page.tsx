import Link from 'next/link'
import { FiMapPin, FiCalendar, FiUsers, FiArrowRight } from 'react-icons/fi'

export const metadata = {
  title: 'Domestic Tours - New Scenaric Travels',
  description: 'Explore amazing domestic destinations with our carefully curated tour packages.',
}

export default function DomesticTours() {
  const tours = [
    {
      id: 1,
      name: 'Mountain Escape',
      duration: '5 Days / 4 Nights',
      price: '₹74,617',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Experience the breathtaking beauty of mountain ranges with guided tours and comfortable accommodations.',
      highlights: ['Scenic Views', 'Adventure Activities', 'Local Cuisine'],
    },
    {
      id: 2,
      name: 'Coastal Paradise',
      duration: '7 Days / 6 Nights',
      price: '₹1,07,817',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Relax on pristine beaches and enjoy water sports in this coastal getaway.',
      highlights: ['Beach Activities', 'Water Sports', 'Sunset Views'],
    },
    {
      id: 3,
      name: 'Cultural Heritage',
      duration: '4 Days / 3 Nights',
      price: '₹58,017',
      image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Discover rich cultural heritage, historical sites, and traditional experiences.',
      highlights: ['Historical Sites', 'Cultural Shows', 'Local Markets'],
    },
    {
      id: 4,
      name: 'Wildlife Safari',
      duration: '6 Days / 5 Nights',
      price: '₹99,417',
      image: 'https://images.unsplash.com/photo-1526080676457-4544bf0ebba9?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Get up close with wildlife in their natural habitat with expert guides.',
      highlights: ['Wildlife Viewing', 'Nature Walks', 'Photography'],
    },
    {
      id: 5,
      name: 'Desert Adventure',
      duration: '5 Days / 4 Nights',
      price: '₹82,917',
      image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Experience the magic of desert landscapes with camel rides and stargazing.',
      highlights: ['Desert Safari', 'Camel Rides', 'Stargazing'],
    },
    {
      id: 6,
      name: 'City Explorer',
      duration: '3 Days / 2 Nights',
      price: '₹41,417',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      description: 'Explore vibrant cities with guided tours of landmarks, museums, and local hotspots.',
      highlights: ['City Tours', 'Museums', 'Shopping'],
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Domestic Tours</h1>
          <p className="text-xl text-gold-100 max-w-3xl mx-auto">
            Discover the beauty of domestic destinations with our expertly crafted tour packages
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
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl mb-8 text-gold-100">
            We can create a customized tour package tailored to your preferences
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-gold-600 hover:bg-gold-50">
            Request Custom Package
          </Link>
        </div>
      </section>
    </div>
  )
}

