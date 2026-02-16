import Link from 'next/link'
import { FiBriefcase, FiUsers, FiDollarSign, FiBarChart, FiShield, FiClock } from 'react-icons/fi'

export const metadata = {
  title: 'Corporate Travel - New Scenaric Travels',
  description: 'Streamlined corporate travel solutions for businesses of all sizes.',
}

export default function CorporateTravel() {
  const services = [
    {
      icon: <FiBriefcase className="w-8 h-8" />,
      title: 'Business Travel Management',
      description: 'End-to-end travel management solutions for your business needs.',
      features: ['Travel Policy Compliance', 'Cost Optimization', 'Reporting & Analytics', 'Duty of Care'],
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: 'Group Travel',
      description: 'Organize seamless group travel for conferences, meetings, and events.',
      features: ['Group Bookings', 'Event Coordination', 'Customized Itineraries', 'Dedicated Support'],
    },
    {
      icon: <FiDollarSign className="w-8 h-8" />,
      title: 'Travel Expense Management',
      description: 'Streamlined expense tracking and reporting for your travel budget.',
      features: ['Automated Reporting', 'Budget Control', 'Invoice Management', 'Analytics Dashboard'],
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: '24/7 Travel Support',
      description: 'Round-the-clock assistance for your business travelers.',
      features: ['Emergency Support', 'Travel Assistance', 'Itinerary Changes', 'Concierge Services'],
    },
  ]

  const benefits = [
    {
      icon: <FiBarChart className="w-6 h-6" />,
      title: 'Cost Savings',
      description: 'Optimize travel expenses with negotiated rates and bulk discounts.',
    },
    {
      icon: <FiClock className="w-6 h-6" />,
      title: 'Time Efficiency',
      description: 'Streamlined booking process saves time for your team.',
    },
    {
      icon: <FiShield className="w-6 h-6" />,
      title: 'Risk Management',
      description: 'Comprehensive travel risk management and duty of care.',
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: 'Dedicated Account Manager',
      description: 'Personalized service with a dedicated account manager.',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Corporate Travel Solutions</h1>
          <p className="text-xl text-gold-100 max-w-3xl mx-auto">
            Streamlined business travel solutions designed to save time and reduce costs
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Corporate Travel Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions tailored for businesses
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
              Benefits for Your Business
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
            Ready to Optimize Your Corporate Travel?
          </h2>
          <p className="text-xl mb-8 text-gold-100">
            Contact us to discuss your business travel needs and get a customized solution
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-gold-600 hover:bg-gold-50">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}

