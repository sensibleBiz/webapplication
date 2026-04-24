import Link from 'next/link'

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Shipping Policy</h1>
          
          <p><strong>Shipping & Delivery Policy</strong></p>
          <p className="mb-4"><strong>Last updated on March 8th 2024</strong></p>
          
          <p className="mb-4">
            For domestic buyers, orders are shipped through registered domestic courier
            companies and Transport only.
          </p>
          
          <p className="mb-4">
            Orders are shipped within 0-7 days or as per the delivery date agreed
            at the time of order confirmation and delivering of the shipment subject to Courier Company & Transport norms.
          </p>
          
          <p className="mb-4">
            <strong>SENSIBLE CONNECT SOLUTIONS PRIVATE LIMITED</strong> is not liable for any delay in delivery by the courier company
            / Transport authorities and only guarantees to hand over the consignment to the courier company or Transport authorities
            within 0-7 days from the date of the order and payment or as per the delivery date agreed at the time of order confirmation.
          </p>
          
          <p className="mb-4">
            Delivery of all orders will be to the address provided by the buyer. Delivery of our services will
            be confirmed on your mail ID as specified during registration. For any issues in utilizing
            our services you may contact us on email <strong>info@sensibleconnect.com</strong>.
          </p>
          
          <br />
          <div className="mt-8">
            <Link 
              href="/"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}