'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    {
      name: 'Tours',
      href: '#',
      submenu: [
        { name: 'Domestic Tours', href: '/domestic-tours' },
        { name: 'International Tours', href: '/international-tours' },
      ],
    },
    { name: 'Transport Services', href: '/transport-services' },
    { name: 'Corporate Travel', href: '/corporate-travel' },
    { name: 'Car Rental', href: '/car-rental' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/LOGO_New Scenaric Travels.png"
              alt="New Scenaric Travels Logo"
              width={60}
              height={60}
              className="object-contain"
            />
            <span className="text-xl md:text-2xl font-bold text-gold-600">
              New Scenaric Travels
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.submenu ? (
                  <div className="relative">
                    <button className="px-4 py-2 text-gray-700 hover:text-gold-600 font-medium transition-colors flex items-center space-x-1">
                      <span>{link.name}</span>
                      <FiChevronDown className="text-sm" />
                    </button>
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100">
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className="block px-4 py-2 text-gray-700 hover:bg-gold-50 hover:text-gold-600 transition-colors first:rounded-t-lg last:rounded-b-lg"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className="px-4 py-2 text-gray-700 hover:text-gold-600 font-medium transition-colors"
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-gray-700 hover:text-gold-600 transition-colors"
          >
            {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200 mt-2">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.submenu ? (
                  <div className="py-2">
                    <div className="px-4 py-2 text-gray-700 font-medium">
                      {link.name}
                    </div>
                    {link.submenu.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-8 py-2 text-gray-600 hover:bg-gold-50 hover:text-gold-600 transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:bg-gold-50 hover:text-gold-600 transition-colors font-medium"
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

