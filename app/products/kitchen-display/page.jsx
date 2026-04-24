export default function KitchenDisplaySystemPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section with Image */}
      <section className="relative overflow-hidden">
        {/* <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 z-10"></div> */}
        {/* <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-T0KIpjBnktY38pe4XwjekJy5RvFGei.png"
          alt="Kitchen Display System in action"
          className="w-full h-96 object-cover"
        /> */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="text-5xl font-bold mb-4 tracking-tight">KITCHEN DISPLAY SYSTEM</h1>
            <p className="text-xl font-light max-w-2xl mx-auto leading-relaxed">
              Revolutionary digital solution transforming restaurant operations through intelligent order management and
              real-time kitchen coordination
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Overview Section */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">Streamline Your Kitchen Operations</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Our Kitchen Display System (KDS) replaces traditional paper tickets with dynamic digital displays,
                creating a seamless workflow that enhances efficiency, reduces errors, and improves communication
                between front-of-house and kitchen staff.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                The dual-screen interface provides comprehensive order management capabilities alongside an intuitive
                token display system, ensuring every order is tracked, timed, and delivered with precision.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                  <div className="text-sm text-slate-600">Order Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">35%</div>
                  <div className="text-sm text-slate-600">Faster Service</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">60%</div>
                  <div className="text-sm text-slate-600">Less Waste</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                  <div className="text-sm text-slate-600">Real-time Updates</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Features Deep Dive */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-center text-slate-800 mb-16">Comprehensive Solution Features</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-blue-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Enhanced Customer Experience</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Digital displays provide real-time order status updates, reducing customer wait anxiety and improving
                satisfaction through transparent communication.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li>• Visual order progress tracking</li>
                <li>• Estimated completion times</li>
                <li>• Automated customer notifications</li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-green-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Waste Reduction Intelligence</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Advanced algorithms analyze order patterns and preparation times to minimize food waste through
                optimized cooking schedules and inventory management.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li>• Predictive cooking algorithms</li>
                <li>• Ingredient usage tracking</li>
                <li>• Automated waste reporting</li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-purple-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Multi-Order Processing</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Simultaneous handling of multiple orders with intelligent prioritization based on preparation time,
                order complexity, and customer wait times.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li>• Smart order queuing</li>
                <li>• Priority-based scheduling</li>
                <li>• Load balancing across stations</li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-red-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Zero Missed Orders</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Comprehensive tracking system ensures every order is accounted for with automated alerts, backup
                systems, and fail-safe mechanisms.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li>• Automated order verification</li>
                <li>• Missing order alerts</li>
                <li>• Backup data redundancy</li>
              </ul>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-yellow-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Paperless Operations</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Complete elimination of paper tickets and printing costs through digital order management, reducing
                environmental impact and operational expenses.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li>• Digital order tickets</li>
                <li>• Cloud-based storage</li>
                <li>• Eco-friendly operations</li>
              </ul>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-indigo-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Real-Time Communication</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Instant updates across all systems ensure seamless coordination between kitchen staff, servers, and
                management with live status synchronization.
              </p>
              <ul className="text-sm text-slate-500 space-y-2">
                <li>• Live status updates</li>
                <li>• Cross-platform synchronization</li>
                <li>• Instant notifications</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="mb-20">
          <div className="bg-slate-800 rounded-2xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-12 text-center">Technical Architecture</h2>

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-blue-400">System Components</h3>
                <div className="space-y-6">
                  <div className="border-l-4 border-blue-400 pl-6">
                    <h4 className="text-lg font-semibold mb-2">Order Management Interface</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Comprehensive dashboard displaying active orders with color-coded status indicators, preparation
                      timers, and detailed order specifications for efficient kitchen workflow management.
                    </p>
                  </div>
                  <div className="border-l-4 border-green-400 pl-6">
                    <h4 className="text-lg font-semibold mb-2">Token Display System</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Customer-facing display showing order numbers with dynamic status updates, estimated completion
                      times, and visual indicators for order readiness.
                    </p>
                  </div>
                  <div className="border-l-4 border-purple-400 pl-6">
                    <h4 className="text-lg font-semibold mb-2">Analytics Engine</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Advanced data processing system analyzing kitchen performance metrics, order patterns, and
                      operational efficiency for continuous improvement insights.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6 text-green-400">Performance Metrics</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-slate-700 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-400 mb-1">99.9%</div>
                    <div className="text-sm text-slate-300">System Uptime</div>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-400 mb-1">{"<"}50ms</div>
                    <div className="text-sm text-slate-300">Response Time</div>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <div className="text-2xl font-bold text-purple-400 mb-1">1000+</div>
                    <div className="text-sm text-slate-300">Orders/Hour</div>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <div className="text-2xl font-bold text-yellow-400 mb-1">24/7</div>
                    <div className="text-sm text-slate-300">Support</div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-lg font-semibold mb-4 text-yellow-400">Integration Capabilities</h4>
                  <div className="space-y-3 text-sm text-slate-300">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                      POS System Integration
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                      Inventory Management Systems
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                      Customer Mobile Apps
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                      Third-party Delivery Platforms
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Implementation Process */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-center text-slate-800 mb-16">Implementation Process</h2>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-slate-200"></div>

            <div className="space-y-12">
              {/* Step 1 */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8 text-right">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">System Assessment</h3>
                  <p className="text-slate-600">
                    Comprehensive evaluation of current kitchen operations, workflow analysis, and integration
                    requirements assessment.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  1
                </div>
                <div className="flex-1 pl-8"></div>
              </div>

              {/* Step 2 */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
                <div className="flex-1 pl-8">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Custom Configuration</h3>
                  <p className="text-slate-600">
                    Tailored system setup based on restaurant specifications, menu complexity, and operational
                    requirements.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8 text-right">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Staff Training</h3>
                  <p className="text-slate-600">
                    Comprehensive training program for kitchen and front-of-house staff on system operation and best
                    practices.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  3
                </div>
                <div className="flex-1 pl-8"></div>
              </div>

              {/* Step 4 */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                  4
                </div>
                <div className="flex-1 pl-8">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Go-Live Support</h3>
                  <p className="text-slate-600">
                    Dedicated support during system launch with real-time monitoring and immediate issue resolution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ROI Calculator */}
        <section className="mb-20">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
            <h2 className="text-4xl font-bold text-center mb-12">Return on Investment</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-4">6-12</div>
                <div className="text-xl mb-2">Months</div>
                <div className="text-sm opacity-90">Typical ROI Period</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-4">40%</div>
                <div className="text-xl mb-2">Cost Savings</div>
                <div className="text-sm opacity-90">Annual Operational Costs</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-4">25%</div>
                <div className="text-xl mb-2">Revenue Increase</div>
                <div className="text-sm opacity-90">Through Efficiency Gains</div>
              </div>
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Cost Reductions</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Eliminated paper and printing costs</li>
                  <li>• Reduced food waste through better planning</li>
                  <li>• Lower staff training and turnover costs</li>
                  <li>• Decreased order error corrections</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Revenue Increases</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Faster table turnover rates</li>
                  <li>• Improved customer satisfaction scores</li>
                  <li>• Enhanced operational capacity</li>
                  <li>• Better peak hour management</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">Transform Your Kitchen Today</h2>
            <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
              Join thousands of restaurants worldwide who have revolutionized their operations with our Kitchen Display
              System. Experience the future of restaurant management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200">
                Schedule Demo
              </button>
              <button className="border-2 border-slate-300 hover:border-slate-400 text-slate-700 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200">
                Request Quote
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
