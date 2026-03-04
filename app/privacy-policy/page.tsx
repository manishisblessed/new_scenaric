export const metadata = {
  title: 'Privacy Policy - New Scenaric Travels',
  description: 'Privacy Policy for New Scenaric Travels',
}

import { CONTACT } from '@/lib/constants'

export default function PrivacyPolicy() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-gold-100">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 mb-6">
              New Scenaric Travels ("we," "our," or "us") is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
              when you visit our website or use our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
            <p className="text-gray-700 mb-4">We may collect information about you in various ways:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Personal information such as name, email address, phone number, and mailing address</li>
              <li>Payment information including credit card details</li>
              <li>Travel preferences and booking history</li>
              <li>Information you provide when contacting us or filling out forms</li>
              <li>Automatically collected data such as IP address, browser type, and usage patterns</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Process and manage your bookings and reservations</li>
              <li>Communicate with you about your travel arrangements</li>
              <li>Send you promotional materials and updates (with your consent)</li>
              <li>Improve our services and website experience</li>
              <li>Comply with legal obligations and protect our rights</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Information Sharing</h2>
            <p className="text-gray-700 mb-6">
              We may share your information with third parties in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>With travel service providers to fulfill your bookings</li>
              <li>With payment processors to handle transactions</li>
              <li>When required by law or to protect our legal rights</li>
              <li>With your explicit consent</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Security</h2>
            <p className="text-gray-700 mb-6">
              We implement appropriate technical and organizational measures to protect your personal 
              information against unauthorized access, alteration, disclosure, or destruction. However, 
              no method of transmission over the internet is 100% secure.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Rights</h2>
            <p className="text-gray-700 mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Access and receive a copy of your personal data</li>
              <li>Rectify inaccurate or incomplete information</li>
              <li>Request deletion of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Withdraw consent at any time</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Cookies</h2>
            <p className="text-gray-700 mb-6">
              Our website uses cookies to enhance your browsing experience. You can control cookie 
              preferences through your browser settings.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Contact Us</h2>
            <p className="text-gray-700 mb-6">
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <p className="text-gray-700">
              {CONTACT.companyName}<br />
              {CONTACT.address}<br />
              Email: <a href={`mailto:${CONTACT.email}`} className="text-gold-600 hover:text-gold-700">{CONTACT.email}</a><br />
              Phone: <a href={`tel:${CONTACT.phoneTel}`} className="text-gold-600 hover:text-gold-700">{CONTACT.phoneFormatted}</a><br />
              WhatsApp: <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-gold-600 hover:text-gold-700">{CONTACT.phoneFormatted}</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

