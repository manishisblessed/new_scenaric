import Link from 'next/link'
import { FiTruck, FiMapPin, FiClock, FiShield } from 'react-icons/fi'

export const metadata = {
  title: 'Transport Services - New Scenaric Travels',
  description: 'Reliable and comfortable transport services including airport transfers, bus rentals, and more.',
}

export default function TransportServices() {
  const services = [
    {
      icon: <FiTruck className="w-8 h-8" />,
      title: 'Airport Transfers',
      description: 'Hassle-free airport pickup and drop services. Our professional drivers ensure timely and comfortable transfers.',
      features: ['24/7 Availability', 'Flight Tracking', 'Meet & Greet', 'Luggage Assistance'],
    },
    {
      icon: <FiMapPin className="w-8 h-8" />,
      title: 'City Transfers',
      description: 'Comfortable and reliable city-to-city transfers for your convenience.',
      features: ['Point-to-Point Service', 'Multiple Stops', 'Flexible Timing', 'Professional Drivers'],
    },
    {
      icon: <FiTruck className="w-8 h-8" />,
      title: 'Bus Rental',
      description: 'Rent buses for group travel, corporate events, or special occasions.',
      features: ['Various Sizes', 'Luxury Options', 'Group Discounts', 'Event Planning'],
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: 'Corporate Transport',
      description: 'Dedicated transport solutions for corporate clients and business travelers.',
      features: ['Fleet Management', 'Scheduled Services', 'Executive Vehicles', 'Account Management'],
    },
  ]

  const benefits = [
    {
      icon: <FiClock className="w-6 h-6" />,
      title: 'Punctual Service',
      description: 'We value your time and ensure timely arrivals.',
    },
    {
      icon: <FiShield className="w-6 h-6" />,
      title: 'Safe & Secure',
      description: 'All vehicles are well-maintained and drivers are certified.',
    },
    {
      icon: <FiTruck className="w-6 h-6" />,
      title: 'Fleet Variety',
      description: 'Choose from sedans, SUVs, vans, buses, and luxury vehicles.',
    },
    {
      icon: <FiMapPin className="w-6 h-6" />,
      title: 'Wide Coverage',
      description: 'Services available across multiple cities and regions.',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Transport Services</h1>
          <p className="text-xl text-gold-100 max-w-3xl mx-auto">
            Reliable and comfortable transport solutions for all your travel needs
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Transport Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive transport solutions tailored to your requirements
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <div className="text-gold-600 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-gold-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Transport Services?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow"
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
            Need Transport Services?
          </h2>
          <p className="text-xl mb-8 text-gold-100">
            Contact us to book your transport or get a custom quote
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-gold-600 hover:bg-gold-50">
            Book Now
          </Link>
        </div>
      </section>
    </div>
  )
}

