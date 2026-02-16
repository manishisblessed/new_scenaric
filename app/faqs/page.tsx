'use client'

import { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'What services does New Scenaric Travels offer?',
      answer: 'We offer a comprehensive range of travel services including domestic and international tours, car and bus rental, corporate travel solutions, airport transfers, and customized travel packages tailored to your needs.',
    },
    {
      question: 'How do I book a tour or service?',
      answer: 'You can book our services through our website by visiting the relevant service page and clicking "Book Now", or you can contact us directly via phone or email. Our team will assist you in planning your perfect trip.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept various payment methods including credit cards, debit cards, bank transfers, and other secure payment options. Payment terms will be specified at the time of booking.',
    },
    {
      question: 'Can I customize my travel package?',
      answer: 'Absolutely! We specialize in creating customized travel experiences. Contact us with your preferences, budget, and travel dates, and our team will design a personalized package just for you.',
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'Our cancellation policy varies by service type. Generally, cancellations made 30+ days in advance receive a full refund minus processing fees. Please refer to our Refund & Cancellation Policy page for detailed information.',
    },
    {
      question: 'Do you provide travel insurance?',
      answer: 'While we strongly recommend travel insurance, we can assist you in obtaining comprehensive travel insurance coverage. Please discuss your insurance needs with our team when booking.',
    },
    {
      question: 'What documents do I need for international travel?',
      answer: 'For international travel, you typically need a valid passport, appropriate visas, and sometimes health certificates. It is your responsibility to ensure all documents are valid. We can provide guidance on requirements for specific destinations.',
    },
    {
      question: 'Do you offer group discounts?',
      answer: 'Yes, we offer special rates for group bookings. The discount varies based on group size and travel dates. Contact us with your group details for a customized quote.',
    },
    {
      question: 'What types of vehicles are available for rental?',
      answer: 'Our fleet includes economy sedans, standard sedans, SUVs, luxury vehicles, passenger vans, and convertibles. All vehicles are well-maintained and regularly serviced.',
    },
    {
      question: 'How far in advance should I book?',
      answer: 'We recommend booking as early as possible, especially for peak travel seasons and popular destinations. For international tours, booking 2-3 months in advance is advisable. However, we can often accommodate last-minute bookings subject to availability.',
    },
    {
      question: 'Do you provide 24/7 customer support?',
      answer: 'Yes, we offer 24/7 customer support for all our services. Our team is available to assist you with any questions, changes, or emergencies during your travels.',
    },
    {
      question: 'What happens if my flight is delayed?',
      answer: 'If you have booked airport transfer services with us, we monitor flight schedules and adjust pickup times accordingly. Please ensure you provide your flight details when booking.',
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-r from-gold-600 to-gold-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gold-100 max-w-3xl mx-auto">
            Find answers to common questions about our services
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  {openIndex === index ? (
                    <FiChevronUp className="text-gold-600 flex-shrink-0" size={24} />
                  ) : (
                    <FiChevronDown className="text-gold-600 flex-shrink-0" size={24} />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4 text-gray-700 border-t border-gray-100">
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gold-50 border border-gold-200 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h2>
            <p className="text-gray-700 mb-6">
              Our team is here to help. Contact us for personalized assistance.
            </p>
            <a
              href="/contact"
              className="btn-primary inline-block"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

