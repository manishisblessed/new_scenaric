export const metadata = {
  title: 'Refund & Cancellation Policy - New Scenaric Travels',
  description: 'Refund and Cancellation Policy for New Scenaric Travels',
}

import { CONTACT } from '@/lib/constants'

export default function RefundCancellation() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Refund & Cancellation Policy</h1>
          <p className="text-xl text-gold-100">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. General Policy</h2>
            <p className="text-gray-700 mb-6">
              New Scenaric Travels understands that plans can change. This policy outlines our refund 
              and cancellation procedures for various services. Please review this policy carefully 
              before making a booking.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Tour Packages</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Cancellation by Customer:</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li><strong>30+ days before departure:</strong> Full refund minus processing fee (5% of total amount)</li>
              <li><strong>15-29 days before departure:</strong> 75% refund</li>
              <li><strong>7-14 days before departure:</strong> 50% refund</li>
              <li><strong>Less than 7 days before departure:</strong> No refund</li>
            </ul>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Cancellation by Company:</h3>
            <p className="text-gray-700 mb-6">
              If we cancel a tour due to circumstances beyond our control, you will receive a full 
              refund or the option to reschedule at no additional cost.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Car Rental</h2>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li><strong>48+ hours before rental start:</strong> Full refund</li>
              <li><strong>24-48 hours before rental start:</strong> 50% refund</li>
              <li><strong>Less than 24 hours:</strong> No refund</li>
              <li>Early return does not entitle you to a partial refund</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Transport Services</h2>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li><strong>24+ hours before service:</strong> Full refund</li>
              <li><strong>12-24 hours before service:</strong> 50% refund</li>
              <li><strong>Less than 12 hours:</strong> No refund</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Corporate Travel</h2>
            <p className="text-gray-700 mb-6">
              Cancellation policies for corporate travel are subject to individual agreements and 
              may vary based on the specific terms negotiated with your organization.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Refund Processing</h2>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Refunds will be processed to the original payment method</li>
              <li>Processing time: 7-14 business days</li>
              <li>Bank processing fees may apply and are non-refundable</li>
              <li>Refund requests must be submitted in writing via email or our contact form</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Special Circumstances</h2>
            <p className="text-gray-700 mb-4">
              In cases of medical emergencies, natural disasters, or other exceptional circumstances, 
              we may offer more flexible cancellation terms. Please contact us to discuss your situation.
            </p>
            <p className="text-gray-700 mb-6">
              Documentation may be required to support special circumstance claims.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. No-Show Policy</h2>
            <p className="text-gray-700 mb-6">
              If you fail to show up for a booked service without prior cancellation, no refund will 
              be provided. This applies to all services including tours, rentals, and transfers.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to Bookings</h2>
            <p className="text-gray-700 mb-6">
              Modifications to existing bookings may be subject to change fees and availability. 
              Please contact us as soon as possible to discuss changes to your booking.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact for Cancellations</h2>
            <p className="text-gray-700 mb-6">
              To cancel a booking or request a refund, please contact us:
            </p>
            <p className="text-gray-700">
              {CONTACT.companyName}<br />
              {CONTACT.address}<br />
              Email: <a href={`mailto:${CONTACT.email}`} className="text-gold-600 hover:text-gold-700">{CONTACT.email}</a><br />
              Phone: <a href={`tel:${CONTACT.phoneTel}`} className="text-gold-600 hover:text-gold-700">{CONTACT.phoneFormatted}</a><br />
              WhatsApp: <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-gold-600 hover:text-gold-700">{CONTACT.phoneFormatted}</a><br />
              <br />
              Please include your booking reference number in all communications.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

