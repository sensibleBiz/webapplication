import { CheckCircle, Scale, Monitor, BarChart3, Users, Package, Receipt } from "lucide-react"

export default function POSScalePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">POS & Scale System</h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">Smart Weight-Based Point of Sale Solution</p>
            <p className="text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
              Revolutionary software that integrates with precision hardware scales to automatically calculate
              quantities based on unit weight. Perfect for grocery stores, delis, and bulk item retailers.
            </p>
            <button className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl">
              Get Started Today
            </button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Weight-Based Counting Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our intelligent system calculates exact piece counts by dividing total weight by pre-configured unit
              weights
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 border-2 border-blue-100 hover:border-blue-300 transition-colors rounded-lg bg-white shadow-sm">
              <div className="pt-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">1. Set Unit Weight</h3>
                <p className="text-gray-600">
                  Configure the weight of individual items in your product master database
                </p>
              </div>
            </div>

            <div className="text-center p-6 border-2 border-green-100 hover:border-green-300 transition-colors rounded-lg bg-white shadow-sm">
              <div className="pt-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Scale className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">2. Weigh Items</h3>
                <p className="text-gray-600">Place items on the integrated precision scale to get total weight</p>
              </div>
            </div>

            <div className="text-center p-6 border-2 border-purple-100 hover:border-purple-300 transition-colors rounded-lg bg-white shadow-sm">
              <div className="pt-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">3. Auto Calculate</h3>
                <p className="text-gray-600">
                  System automatically calculates: Total Weight ÷ Unit Weight = Piece Count
                </p>
              </div>
            </div>
          </div>

          {/* Product Image */}
          {/* <div className="text-center">
            <img
              src="/images/pos-system.png"
              alt="POS & Scale System with touchscreen and weight scale"
              className="mx-auto max-w-2xl w-full h-auto rounded-lg shadow-2xl"
            />
          </div> */}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Complete Software & Hardware Solution</h2>
            <p className="text-xl text-gray-600">
              Everything you need for efficient weight-based point of sale operations
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Software Features */}
            <div className="p-8 border-2 border-blue-200 bg-blue-50 rounded-lg shadow-sm">
              <div className="pb-6">
                <h2 className="text-2xl font-bold text-blue-800 flex items-center gap-3">
                  <Monitor className="w-8 h-8" />
                  Software Features
                </h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Product Master</h4>
                    <p className="text-blue-700">
                      Comprehensive database with unit weights, pricing, and product details
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Client Master</h4>
                    <p className="text-blue-700">Customer management system with purchase history and preferences</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Barcode & Receipt Printer Integration</h4>
                    <p className="text-blue-700">Seamless printing of labels and receipts with automatic formatting</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Dynamic Reports</h4>
                    <p className="text-blue-700">
                      Real-time analytics on sales, inventory, and weight-based transactions
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hardware Features */}
            <div className="p-8 border-2 border-green-200 bg-green-50 rounded-lg shadow-sm">
              <div className="pb-6">
                <h2 className="text-2xl font-bold text-green-800 flex items-center gap-3">
                  <Scale className="w-8 h-8" />
                  Hardware Features
                </h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-green-900">Touch Screen Interface</h4>
                    <p className="text-green-700">Intuitive touchscreen display for easy operation and navigation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-green-900">1 x Serial Port</h4>
                    <p className="text-green-700">
                      Dedicated serial connection for scale communication and data transfer
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-green-900">4 x USB Ports</h4>
                    <p className="text-green-700">
                      Multiple USB connections for peripherals, scanners, and storage devices
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-green-900">Barcode Printer Support</h4>
                    <p className="text-green-700">
                      Compatible with various barcode label printers for product labeling
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-green-900">Receipt Printer Support</h4>
                    <p className="text-green-700">Thermal receipt printing with customizable formats and layouts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Our POS & Scale System?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Precision Accuracy</h3>
              <p className="text-gray-600">Eliminate counting errors with automated weight-based calculations</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Faster Checkout</h3>
              <p className="text-gray-600">Speed up transactions with instant piece count calculations</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Easy Training</h3>
              <p className="text-gray-600">Intuitive interface requires minimal staff training</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Receipt className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Complete Integration</h3>
              <p className="text-gray-600">Seamless connection between software, scale, and printers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      {/* <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold">SENSIBLE CONNECT</h2>
            </div>
            <p className="text-gray-300 text-lg">Empowering Markets</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div>
              <h3 className="text-xl font-semibold mb-2">Contact Information</h3>
              <p className="text-gray-300">Mobile: 080 4764 2980</p>
              <p className="text-gray-300">Email: info@sensibleconnect.com</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Get Started</h3>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl">
                Request Demo
              </button>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  )
}
