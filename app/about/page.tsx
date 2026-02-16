import { FiUsers, FiTarget, FiAward, FiHeart } from 'react-icons/fi'

export const metadata = {
  title: 'About Us - New Scenaric Travels',
  description: 'Learn about New Scenaric Travels - your trusted partner for premium travel experiences.',
}

export default function About() {
  const values = [
    {
      icon: <FiHeart className="w-8 h-8" />,
      title: 'Customer First',
      description: 'Your satisfaction is our top priority. We go above and beyond to ensure every journey exceeds expectations.',
    },
    {
      icon: <FiTarget className="w-8 h-8" />,
      title: 'Excellence',
      description: 'We strive for excellence in every service we provide, maintaining the highest standards of quality.',
    },
    {
      icon: <FiAward className="w-8 h-8" />,
      title: 'Trust & Reliability',
      description: 'Years of experience and thousands of satisfied customers make us a trusted name in travel.',
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: 'Expert Team',
      description: 'Our knowledgeable team of travel experts is dedicated to creating memorable experiences for you.',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About New Scenaric Travels</h1>
          <p className="text-xl text-gold-100 max-w-3xl mx-auto">
            Your trusted partner for premium travel experiences
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 text-lg">
                <p>
                  New Scenaric Travels was founded with a vision to transform the way people experience travel. 
                  We believe that every journey should be extraordinary, filled with unforgettable moments and seamless experiences.
                </p>
                <p>
                  With years of expertise in the travel industry, we have built a reputation for excellence, 
                  reliability, and customer satisfaction. Our team of travel enthusiasts is dedicated to 
                  curating the perfect travel experiences tailored to your preferences.
                </p>
                <p>
                  From domestic getaways to international adventures, corporate travel solutions to luxury 
                  car rentals, we offer comprehensive services that cater to all your travel needs.
                </p>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.0&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-100 text-gold-600 rounded-full mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-500 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Extensive Experience
                </h3>
                <p className="text-gray-600">
                  Years of industry experience with a proven track record of customer satisfaction.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-500 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Customized Solutions
                </h3>
                <p className="text-gray-600">
                  Tailored travel packages designed to match your unique preferences and budget.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-500 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  24/7 Support
                </h3>
                <p className="text-gray-600">
                  Round-the-clock customer support to assist you whenever you need help.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-500 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Best Prices
                </h3>
                <p className="text-gray-600">
                  Competitive pricing without compromising on quality or service standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

