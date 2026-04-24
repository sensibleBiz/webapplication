import React from 'react'

  const features = [
    {
      title: "Online Order Placement",
      description: "Easy online ordering system"
    },
    {
      title: "Pickup & Drop Scheduling", 
      description: "Flexible scheduling options"
    },
    {
      title: "Real-Time Order Tracking",
      description: "Track your orders in real-time"
    },
    {
      title: "Service Cost Calculation",
      description: "Transparent pricing calculation"
    },
    {
      title: "Online Payments Integration",
      description: "Secure payment processing"
    },
    {
      title: "Customer & Staff Profiles",
      description: "Comprehensive user management"
    },
    {
      title: "Service Packages & Subscriptions",
      description: "Flexible service options"
    },
    {
      title: "Customizable Dashboard",
      description: "Personalized user experience"
    },
    {
      title: "Calendar View for Scheduling",
      description: "Visual scheduling interface"
    },
    {
      title: "Real-Time Data Access",
      description: "Instant data synchronization"
    },
    {
      title: "Mobile App Management",
      description: "Full mobile functionality"
    },
    {
      title: "Route & Delivery Management",
      description: "Optimized delivery routes"
    },
    {
      title: "In-App Invoicing & Reports Sharing",
      description: "Comprehensive reporting tools"
    },
    {
      title: "Productivity & Finance Reports",
      description: "Business analytics and insights"
    }
  ]

const LaundryApplication = () => {
  return (
        <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-S0SIDC4RWXK6Yp69dgBeY6PwjcApJu.png"
          alt="Modern laundromat with washing machines and professional staff"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-red-600 mb-4">
              LAUNDRY APPLICATION
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive laundry management solution with advanced features for seamless operations and customer satisfaction.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-100"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-blue-700 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Ready to Transform Your Laundry Business?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Join thousands of satisfied customers who have streamlined their laundry operations with our comprehensive solution.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                  Get Started Today
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                  Schedule Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="bg-gradient-to-r from-blue-600 to-red-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Active Businesses</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-blue-100">Orders Processed</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Uptime Guarantee</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Customer Support</div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Footer */}
      {/* <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold text-red-500 mb-4">Laundry Pro</h3>
              <p className="text-gray-300 mb-4">
                The most comprehensive laundry management solution for modern businesses. 
                Streamline operations, enhance customer experience, and grow your business.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <p>📧 info@laundrypro.com</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>📍 123 Business Ave, Suite 100</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Laundry Pro. All rights reserved.</p>
          </div>
        </div>
      </footer> */}
    </div>
  )
}

export default LaundryApplication
