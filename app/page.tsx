import Link from 'next/link'
import { FiMapPin, FiNavigation, FiTruck, FiBriefcase, FiShield, FiStar } from 'react-icons/fi'

export default function Home() {
  const services = [
    {
      icon: <FiMapPin className="w-8 h-8" />,
      title: 'Domestic & International Tours',
      description: 'Explore breathtaking destinations with our carefully curated tour packages.',
      href: '/domestic-tours',
    },
    {
      icon: <FiTruck className="w-8 h-8" />,
      title: 'Car & Bus Rental',
      description: 'Reliable and comfortable vehicles for all your travel needs.',
      href: '/car-rental',
    },
    {
      icon: <FiBriefcase className="w-8 h-8" />,
      title: 'Corporate Travel',
      description: 'Streamlined business travel solutions for companies of all sizes.',
      href: '/corporate-travel',
    },
    {
      icon: <FiNavigation className="w-8 h-8" />,
      title: 'Airport Transfers',
      description: 'Hassle-free airport pickup and drop services.',
      href: '/transport-services',
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: 'Customized Packages',
      description: 'Tailored travel experiences designed just for you.',
      href: '/contact',
    },
  ]

  const features = [
    {
      icon: <FiStar className="w-6 h-6" />,
      title: 'Premium Service',
      description: 'World-class travel experiences',
    },
    {
      icon: <FiShield className="w-6 h-6" />,
      title: 'Trusted & Reliable',
      description: 'Your safety is our priority',
    },
    {
      icon: <FiMapPin className="w-6 h-6" />,
      title: 'Global Reach',
      description: 'Destinations worldwide',
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gold-50 via-white to-gold-50 pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.0&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Discover Your Next
            <span className="block text-gold-600">Adventure</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Premium tour, travel & transport services tailored to create unforgettable experiences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/domestic-tours" className="btn-primary">
              Explore Tours
            </Link>
            <Link href="/contact" className="btn-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gold-600 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-gold-50 border border-gold-100 hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-500 text-white rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive travel solutions designed to meet all your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-gold-600 mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  href={service.href}
                  className="text-gold-600 font-semibold hover:text-gold-700 transition-colors inline-flex items-center"
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-gold-600 to-gold-700 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-gold-100">
            Contact us today and let us create the perfect travel experience for you
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-gold-600 hover:bg-gold-50">
            Contact Us Now
          </Link>
        </div>
      </section>
    </>
  )
}

