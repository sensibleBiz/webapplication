import React from 'react'
// import ComingSoon from '../../../components/ComingSoonPage'
export default function GrocerySoftwarePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Billing Machine for Grocery Stores |{' '}
              <span className="text-blue-600">Smart POS Solutions</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Streamline your grocery store operations with our intelligent point-of-sale system designed specifically 
              for modern retail environments. Fast, reliable, and easy to use.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Image Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <img
                  src="/image/products/Grocery_Sensible.jpeg"
                  alt="Smiling grocery store employee using modern POS billing system with dual displays"
                  className="w-[400px] h-[500px] object-cover"
                />
                <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Why Choose Us?</h3>
                  <p className="text-gray-700">
                    Trusted by thousands of grocery stores for efficient billing and inventory management.
                  </p>
                </div>
              </div>
            </div>

            {/* Benefits Section */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 h-full">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Benefits</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Lightning-Fast Checkout</h4>
                      <p className="text-gray-700 text-sm">
                        Process transactions in seconds with intuitive interface and barcode scanning
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Real-Time Inventory Tracking</h4>
                      <p className="text-gray-700 text-sm">
                        Automatic stock updates with low-stock alerts and reorder notifications
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Comprehensive Reports</h4>
                      <p className="text-gray-700 text-sm">
                        Daily sales, profit margins, and business insights at your fingertips
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Multi-Payment Support</h4>
                      <p className="text-gray-700 text-sm">
                        Accept cash, cards, UPI, and digital wallets seamlessly
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Customer Management</h4>
                      <p className="text-gray-700 text-sm">
                        Build loyalty with customer profiles and purchase history tracking
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Section */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 h-full">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Services We Offer</h2>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">POS Hardware Setup</h4>
                    <p className="text-gray-700 text-sm">
                      Complete billing machine installation with dual displays, barcode scanners, and receipt printers
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Software Configuration</h4>
                    <p className="text-gray-700 text-sm">
                      {"Custom setup tailored to your store's products, pricing, and workflow requirements"}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Staff Training</h4>
                    <p className="text-gray-700 text-sm">
                      Comprehensive on-site training for your team to maximize efficiency
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">24/7 Technical Support</h4>
                    <p className="text-gray-700 text-sm">
                      Round-the-clock assistance to keep your operations running smoothly
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Cloud Backup & Security</h4>
                    <p className="text-gray-700 text-sm">
                      Automatic data backup with enterprise-grade security protection
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Detailed */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl font-bold text-blue-600">10+</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Years Experience</h3>
              <p className="text-gray-700">
                Decade of expertise in retail POS solutions
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl font-bold text-green-600">5K+</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Happy Clients</h3>
              <p className="text-gray-700">
                Trusted by grocery stores nationwide
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl font-bold text-purple-600">99%</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Uptime</h3>
              <p className="text-gray-700">
                Reliable system with minimal downtime
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl font-bold text-orange-600">24/7</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Support</h3>
              <p className="text-gray-700">
                Always available when you need us
              </p>
            </div>
          </div>

          <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Built for Indian Grocery Stores</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {`Our software understands the unique needs of Indian retail, from loose items and weight-based 
                  billing to multi-unit pricing and GST compliance. We've designed every feature with local 
                  grocery stores in mind.`}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-800">GST-compliant billing with automatic tax calculation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-800">Support for Hindi and regional languages</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-800">Integrated with popular payment gateways in India</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h4 className="text-2xl font-bold mb-4">Start Your Free Trial</h4>
                <p className="text-blue-100 mb-6">
                  Experience the difference with our 30-day free trial. No credit card required.
                </p>
                <button className="w-full bg-white text-blue-600 font-semibold py-3 px-6 rounded-xl hover:bg-blue-50 transition-colors">
                  Get Started Now
                </button>
                <p className="text-sm text-blue-200 mt-4 text-center">
                  Setup in under 2 hours • Free training included
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to run a modern grocery store efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-white rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Barcode Scanning</h3>
              <p className="text-gray-700">
                Quick product lookup with support for all standard barcode formats including EAN, UPC, and custom codes
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-white rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Inventory Management</h3>
              <p className="text-gray-700">
                Track stock levels, set reorder points, manage expiry dates, and get automated alerts
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-white rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Customer Loyalty</h3>
              <p className="text-gray-700">
                Built-in loyalty program with points, rewards, and personalized offers for repeat customers
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-white rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Multi-Store Management</h3>
              <p className="text-gray-700">
                Manage multiple locations from a single dashboard with centralized reporting and control
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-white rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sales Analytics</h3>
              <p className="text-gray-700">
                Detailed insights on sales trends, top products, peak hours, and profit margins
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-white rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Offline Mode</h3>
              <p className="text-gray-700">
                Continue billing even without internet connection. Data syncs automatically when online
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{"FAQ's"}</h2>
            <p className="text-lg text-gray-600">Questions & Answers</p>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                How long does installation take?
              </h3>
              <p className="text-gray-700">
                {`Our team can complete installation and setup within 2-3 hours. We'll also provide comprehensive 
                training to your staff on the same day.`}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Do I need internet connection?
              </h3>
              <p className="text-gray-700">
                While internet connection is recommended for real-time syncing and updates, our software works in 
                offline mode as well. All transactions are saved locally and synced when connection is restored.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What hardware do I need?
              </h3>
              <p className="text-gray-700">
                We provide complete POS hardware including touchscreen display, customer display, barcode scanner, 
                receipt printer, and cash drawer. You can also use your existing hardware if compatible.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Is my data secure?
              </h3>
              <p className="text-gray-700">
                Yes, we use bank-grade encryption for all data. Your information is backed up daily to secure 
                cloud servers with multiple redundancy layers.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What payment methods are supported?
              </h3>
              <p className="text-gray-700">
                Our system supports cash, all major credit/debit cards, UPI payments (PhonePe, Google Pay, Paytm), 
                and digital wallets. We integrate with leading payment gateways in India.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Can I manage inventory for multiple stores?
              </h3>
              <p className="text-gray-700">
                Yes, our multi-store feature allows you to manage inventory, view reports, and control operations 
                for all your locations from a single dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Grocery Store?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of successful grocery stores using our smart POS solution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-xl hover:bg-blue-50 transition-colors text-lg">
              Schedule a Demo
            </button>
            <button className="bg-blue-500 text-white font-semibold py-4 px-8 rounded-xl hover:bg-blue-400 transition-colors text-lg border-2 border-white">
              Contact Sales
            </button>
          </div>
          <p className="text-blue-200 mt-6">
            No credit card required • Free 30-day trial • Cancel anytime
          </p>
        </div>
      </section>
    </div>
  )
}