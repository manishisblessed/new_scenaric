import Link from 'next/link'
import Image from 'next/image'
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms-conditions' },
    { name: 'Refund & Cancellation Policy', href: '/refund-cancellation' },
    { name: 'FAQs', href: '/faqs' },
  ]

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Domestic Tours', href: '/domestic-tours' },
    { name: 'International Tours', href: '/international-tours' },
    { name: 'Transport Services', href: '/transport-services' },
    { name: 'Corporate Travel', href: '/corporate-travel' },
    { name: 'Car Rental', href: '/car-rental' },
    { name: 'Contact Us', href: '/contact' },
  ]

  const services = [
    { name: 'Domestic & International Tours', href: '/domestic-tours' },
    { name: 'Car & Bus Rental', href: '/car-rental' },
    { name: 'Corporate Travel', href: '/corporate-travel' },
    { name: 'Airport Transfers', href: '/transport-services' },
    { name: 'Customized Packages', href: '/contact' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <Image
                src="/LOGO_New Scenaric Travels.png"
                alt="New Scenaric Travels Logo"
                width={50}
                height={50}
                className="object-contain"
              />
              <span className="text-xl font-bold text-gold-400">
                New Scenaric Travels
              </span>
            </Link>
            <p className="text-sm mb-4">
              Your trusted partner for premium travel experiences. We offer world-class tour, travel, and transport services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <FiLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-sm hover:text-gold-400 transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FiMapPin className="text-gold-400 mt-1 flex-shrink-0" />
                <span className="text-sm">
                  Your Address Here<br />
                  City, State, ZIP Code
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="text-gold-400 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-sm hover:text-gold-400 transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="text-gold-400 flex-shrink-0" />
                <a href="mailto:info@newscenarictravels.com" className="text-sm hover:text-gold-400 transition-colors">
                  info@newscenarictravels.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Links & Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-gold-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <p className="text-sm text-center md:text-right">
              © {currentYear} New Scenaric Travels. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

