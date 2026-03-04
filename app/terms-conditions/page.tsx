export const metadata = {
  title: 'Terms & Conditions - New Scenaric Travels',
  description: 'Terms and Conditions for New Scenaric Travels',
}

import { CONTACT } from '@/lib/constants'

export default function TermsConditions() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-xl text-gold-100">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 mb-6">
              By accessing and using the New Scenaric Travels website and services, you accept and 
              agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Services</h2>
            <p className="text-gray-700 mb-6">
              New Scenaric Travels provides tour, travel, and transport services including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Domestic and international tour packages</li>
              <li>Car and bus rental services</li>
              <li>Corporate travel solutions</li>
              <li>Airport transfers and transport services</li>
              <li>Customized travel packages</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Booking and Payment</h2>
            <p className="text-gray-700 mb-4">When making a booking:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>All bookings are subject to availability</li>
              <li>Prices are subject to change without notice until booking is confirmed</li>
              <li>Payment terms will be specified at the time of booking</li>
              <li>Full payment may be required to confirm certain bookings</li>
              <li>We accept various payment methods as specified during checkout</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Cancellation and Refunds</h2>
            <p className="text-gray-700 mb-6">
              Cancellation and refund policies vary by service type. Please refer to our 
              <a href="/refund-cancellation" className="text-gold-600 hover:text-gold-700"> Refund & Cancellation Policy</a> 
              for detailed information.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Travel Documents</h2>
            <p className="text-gray-700 mb-6">
              It is your responsibility to ensure you have valid travel documents including passports, 
              visas, and any required health certificates. We are not liable for any issues arising from 
              invalid or missing travel documents.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Travel Insurance</h2>
            <p className="text-gray-700 mb-6">
              We strongly recommend that you obtain comprehensive travel insurance to cover cancellation, 
              medical expenses, and other unforeseen circumstances.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-700 mb-6">
              To the maximum extent permitted by law, New Scenaric Travels shall not be liable for any 
              indirect, incidental, special, or consequential damages arising from the use of our services 
              or inability to use our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Force Majeure</h2>
            <p className="text-gray-700 mb-6">
              We are not liable for any failure to perform our obligations due to circumstances beyond 
              our reasonable control, including natural disasters, pandemics, government actions, or 
              other force majeure events.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Intellectual Property</h2>
            <p className="text-gray-700 mb-6">
              All content on this website, including text, graphics, logos, and images, is the property 
              of New Scenaric Travels and is protected by copyright and other intellectual property laws.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Modifications</h2>
            <p className="text-gray-700 mb-6">
              We reserve the right to modify these Terms and Conditions at any time. Changes will be 
              effective immediately upon posting on our website.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contact Information</h2>
            <p className="text-gray-700 mb-6">
              For questions about these Terms and Conditions, please contact us:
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

