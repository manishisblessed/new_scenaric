import Link from 'next/link'
import { FiTruck, FiShield, FiMapPin, FiClock } from 'react-icons/fi'

export const metadata = {
  title: 'Car Rental - New Scenaric Travels',
  description: 'Rent premium cars for your travel needs. Wide selection of vehicles available.',
}

export default function CarRental() {
  const vehicles = [
    {
      category: 'Economy',
      name: 'Compact Sedan',
      price: '$35/day',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      features: ['Fuel Efficient', '5 Seats', 'Automatic', 'AC'],
    },
    {
      category: 'Standard',
      name: 'Mid-Size Sedan',
      price: '$50/day',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      features: ['Comfortable', '5 Seats', 'Automatic', 'Premium Sound'],
    },
    {
      category: 'SUV',
      name: 'Premium SUV',
      price: '$85/day',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      features: ['Spacious', '7 Seats', '4WD', 'Luxury Interior'],
    },
    {
      category: 'Luxury',
      name: 'Premium Sedan',
      price: '$120/day',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      features: ['Premium', '5 Seats', 'Leather Seats', 'Advanced Tech'],
    },
    {
      category: 'Van',
      name: 'Passenger Van',
      price: '$95/day',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      features: ['Large Capacity', '12 Seats', 'Automatic', 'Spacious'],
    },
    {
      category: 'Convertible',
      name: 'Sports Convertible',
      price: '$150/day',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80',
      features: ['Sporty', '2 Seats', 'Manual/Auto', 'Premium'],
    },
  ]

  const benefits = [
    {
      icon: <FiShield className="w-6 h-6" />,
      title: 'Fully Insured',
      description: 'All vehicles come with comprehensive insurance coverage.',
    },
    {
      icon: <FiClock className="w-6 h-6" />,
      title: '24/7 Support',
      description: 'Round-the-clock assistance for your rental needs.',
    },
    {
      icon: <FiMapPin className="w-6 h-6" />,
      title: 'Multiple Locations',
      description: 'Pick up and drop off at convenient locations.',
    },
    {
      icon: <FiTruck className="w-6 h-6" />,
      title: 'Well Maintained',
      description: 'All vehicles are regularly serviced and in excellent condition.',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Car Rental</h1>
          <p className="text-xl text-gold-100 max-w-3xl mx-auto">
            Rent premium vehicles for your travel needs. Wide selection of cars available at competitive rates
          </p>
        </div>
      </section>

      {/* Vehicles Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Fleet
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our wide selection of well-maintained vehicles
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${vehicle.image})` }}
                  ></div>
                  <div className="absolute top-4 left-4 bg-gold-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    {vehicle.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-white text-gold-600 px-3 py-1 rounded-lg font-bold">
                    {vehicle.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{vehicle.name}</h3>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {vehicle.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-600 text-sm">
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="block w-full text-center btn-primary"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Rent With Us?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-100 text-gold-600 rounded-full mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-gold-600 to-gold-700 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Rent a Car?
          </h2>
          <p className="text-xl mb-8 text-gold-100">
            Contact us to book your vehicle or get a custom quote
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-gold-600 hover:bg-gold-50">
            Book Now
          </Link>
        </div>
      </section>
    </div>
  )
}

