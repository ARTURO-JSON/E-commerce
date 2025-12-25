import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Home, ChevronDown, ChevronUp } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How do I place an order?',
      answer:
        'Simply browse our products, add items to your cart, and proceed to checkout. You can checkout as a guest or create an account for faster checkout in the future.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept Stripe and Paystack payments. You can pay with credit/debit cards, mobile money, and other supported payment methods through these platforms.',
    },
    {
      question: 'Do you offer free shipping?',
      answer:
        'Yes! We offer free shipping on all orders over $50. Orders below $50 may incur shipping charges based on your location.',
    },
    {
      question: 'How long does shipping take?',
      answer:
        'Standard shipping typically takes 5-7 business days. Express shipping options are available at checkout for faster delivery (2-3 business days).',
    },
    {
      question: 'Can I return or exchange items?',
      answer:
        'Yes, we offer a 30-day return policy. Items must be in original condition with tags attached. Please contact our customer service to initiate a return.',
    },
    {
      question: 'How do I track my order?',
      answer:
        'Once your order ships, you will receive a tracking number via email. You can also view your order status in your account dashboard under "My Orders".',
    },
    {
      question: 'Do you ship internationally?',
      answer:
        'Currently, we ship to select countries. Please check the shipping options at checkout to see if we deliver to your location.',
    },
    {
      question: 'How do I apply a coupon code?',
      answer:
        'During checkout, you will see a "Coupon Code" field in the order summary. Enter your code and click "Apply" to redeem your discount.',
    },
    {
      question: 'What if I receive a damaged item?',
      answer:
        'If you receive a damaged item, please contact us within 48 hours with photos of the damage. We will arrange for a replacement or full refund.',
    },
    {
      question: 'How do I create an account?',
      answer:
        'Click on "Sign In" in the header, then select "Sign Up" to create a new account. You can also create an account during checkout.',
    },
  ]

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6 sm:mb-8 transition-colors text-sm sm:text-base group"
      >
        <Home size={18} className="group-hover:-translate-x-0.5 transition-transform" />
        <span className="font-medium">Return to Home</span>
      </Link>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-600 mb-8 sm:mb-12">
          Find answers to common questions about shopping with us.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 text-sm sm:text-base pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-primary-600 flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                )}
              </button>
              {openIndex === index && (
                <div className="px-5 sm:px-6 pb-4 sm:pb-5">
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary-50 rounded-xl p-6 sm:p-8 border border-primary-200">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Still have questions?</h2>
          <p className="text-gray-700 mb-4">
            Can't find the answer you're looking for? Please contact our friendly customer service
            team.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}

export default FAQ

