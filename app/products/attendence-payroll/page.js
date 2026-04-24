"use client"

import Link from "next/link"
import { CheckCircle, Clock, CreditCard, Users, Shield, BarChart3, Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "antd"

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}


      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-br from-teal-500 to-emerald-700 text-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="flex flex-col space-y-6">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-white mr-2"></div>
                New Integration with BioMax
              </div>

              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                Streamline Attendance Tracking with BioMax
              </h1>

              <p className="text-lg md:text-xl text-white/80">
                Powerful biometric attendance system integrated with your POS software for effortless employee
                management.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-white text-teal-600 hover:bg-white/90">
                  Request Demo
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white/10"
                >
                  Learn More
                </Button>
              </div>
            </div>

            {/* Right Column - Device Image */}
            <div className="flex justify-center">
              <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center">
              <img
                  src="/image/payroll/biomax.png"
                  alt="BioMax Attendance System"
                  className="object-contain"
                  width={300}
                  height={300}
                />
                {/* <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/biomax-mInYR9w0YcTU2hd2gHIbqEpm9A5wYA.png"
                  alt="BioMax Attendance System"
                  width={300}
                  height={300}
                  className="object-contain"
                /> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-12 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-teal-600">99%</p>
              <p className="text-gray-600">Accuracy Rate</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-teal-600">50%</p>
              <p className="text-gray-600">Time Saved</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-teal-600">1000+</p>
              <p className="text-gray-600">Businesses</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-teal-600">24/7</p>
              <p className="text-gray-600">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-16 md:py-24 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-teal-100 rounded-full px-4 py-1.5 text-sm font-medium text-teal-600 mb-4">
              <div className="w-2 h-2 rounded-full bg-teal-600 mr-2"></div>
              Key Features
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Complete Attendance Management</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our POS system integrates with BioMax to provide a comprehensive solution for all your attendance tracking
              needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Biometric Authentication</h3>
              <p className="text-gray-600">
                Secure fingerprint scanning ensures accurate employee identification and prevents buddy punching.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <Clock className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Real-time Tracking</h3>
              <p className="text-gray-600">
                Monitor clock-ins, clock-outs, and breaks in real-time directly from your POS dashboard.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <CreditCard className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">POS Integration</h3>
              <p className="text-gray-600">
                Seamlessly connects with your existing POS system for unified business management.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Multi-user Support</h3>
              <p className="text-gray-600">
                Manage unlimited employees with individual profiles, roles, and access permissions.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Data</h3>
              <p className="text-gray-600">
                Advanced encryption and security protocols protect sensitive employee information.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Detailed Reports</h3>
              <p className="text-gray-600">
                Generate comprehensive attendance reports for payroll, compliance, and performance analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-teal-100 rounded-full px-4 py-1.5 text-sm font-medium text-teal-600 mb-4">
                <div className="w-2 h-2 rounded-full bg-teal-600 mr-2"></div>
                Powerful Dashboard
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Complete Visibility Into Your Workforce</h2>
              <p className="text-lg text-gray-600 mb-8">
                Get real-time insights into employee attendance, working hours, breaks, and more. Make data-driven
                decisions to optimize your workforce management.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="text-gray-600">Real-time attendance tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="text-gray-600">Customizable reports and analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="text-gray-600">Automated alerts for late arrivals or absences</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="text-gray-600">Seamless integration with payroll systems</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="relative w-full h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-2xl">
              <img
                 src="/image/payroll/sensiblePayroll.png"
                 alt="Dashboard Preview"
                  className="object-contain"
                />
                {/* <Image
                  src="/placeholder.svg?height=800&width=1200"
                  alt="Dashboard Preview"
                  fill
                  className="object-cover"
                /> */}
              </div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-teal-500 rounded-lg"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-500 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="w-full py-16 md:py-24 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-teal-100 rounded-full px-4 py-1.5 text-sm font-medium text-teal-600 mb-4">
              <div className="w-2 h-2 rounded-full bg-teal-600 mr-2"></div>
              Simple Process
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Getting started with BioMax is quick and easy. Follow these simple steps:
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Connection Line */}
            {/* <div className="absolute top-24 left-1/2 w-[calc(100%-80px)] h-0.5 bg-teal-200 -translate-x-1/2 hidden md:block"></div> */}

            <div className="grid md:grid-cols-3 gap-12">
              <div className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 relative z-10">
                  1
                </div>
                <h3 className="text-xl font-bold mb-3">Connect</h3>
                <p className="text-gray-600">
                  Connect the BioMax device to your existing POS system using our simple plug-and-play setup.
                </p>
              </div>

              <div className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 relative z-10">
                  2
                </div>
                <h3 className="text-xl font-bold mb-3">Configure</h3>
                <p className="text-gray-600">
                  Set up employee profiles, work schedules, and attendance policies through your POS dashboard.
                </p>
              </div>

              <div className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 relative z-10">
                  3
                </div>
                <h3 className="text-xl font-bold mb-3">Manage</h3>
                <p className="text-gray-600">
                  Start tracking attendance, generating reports, and optimizing your workforce management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="w-full py-16 md:py-24 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="relative w-full h-[350px] md:h-[450px]">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-emerald-700 rounded-2xl transform rotate-3"></div>
                <div className="absolute inset-0 bg-white rounded-2xl transform -rotate-3 flex items-center justify-center p-8">
                <img
                  src="/image/payroll/biomax.png"
                  alt="BioMax Attendance System"
                  width={300}
                  height={300}
                  className="object-contain"
                />
                  {/* <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/biomax-mInYR9w0YcTU2hd2gHIbqEpm9A5wYA.png"
                    alt="BioMax Attendance System"
                    width={300}
                    height={300}
                    className="object-contain"
                  /> */}
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="inline-flex items-center bg-teal-100 rounded-full px-4 py-1.5 text-sm font-medium text-teal-600 mb-4">
                <div className="w-2 h-2 rounded-full bg-teal-600 mr-2"></div>
                Business Benefits
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Transform Your Workforce Management</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Reduce Payroll Errors</h3>
                    <p className="text-gray-600">
                      Accurate time tracking eliminates manual entry errors and ensures precise payroll calculations.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Improve Accountability</h3>
                    <p className="text-gray-600">
                      Biometric verification prevents buddy punching and ensures employees are present when scheduled.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Streamline Operations</h3>
                    <p className="text-gray-600">
                      Unified POS and attendance system reduces administrative overhead and simplifies management.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Enhance Compliance</h3>
                    <p className="text-gray-600">
                      Maintain accurate records for labor law compliance and audit requirements.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {/* <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-teal-100 rounded-full px-4 py-1.5 text-sm font-medium text-teal-600 mb-4">
              <div className="w-2 h-2 rounded-full bg-teal-600 mr-2"></div>
              Customer Stories
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Businesses of all sizes trust BioMax for their attendance management needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="flex-1">
                  <h3 className="font-bold">Sarah Johnson</h3>
                  <p className="text-sm text-gray-500">Restaurant Owner</p>
                </div>
                <div className="flex text-yellow-400">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>
              </div>
              <p className="text-gray-600">
                "Integrating BioMax with our POS system has completely transformed our employee management. Payroll
                processing is faster, more accurate, and we've eliminated time theft issues."
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="flex-1">
                  <h3 className="font-bold">Michael Chen</h3>
                  <p className="text-sm text-gray-500">Retail Store Manager</p>
                </div>
                <div className="flex text-yellow-400">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>
              </div>
              <p className="text-gray-600">
                "The BioMax integration has saved us countless hours of administrative work. The biometric system is
                reliable, and having attendance data directly in our POS system makes reporting effortless."
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="flex-1">
                  <h3 className="font-bold">Priya Sharma</h3>
                  <p className="text-sm text-gray-500">HR Director</p>
                </div>
                <div className="flex text-yellow-400">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>
              </div>
              <p className="text-gray-600">
                "As an HR professional, I appreciate how BioMax has simplified our attendance tracking. The accuracy of
                the biometric system and the detailed reporting capabilities have been game-changers for our business."
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section id="contact" className="w-full py-16 md:py-24 bg-gradient-to-br from-teal-500 to-emerald-700 text-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Streamline Your Attendance Management?</h2>
            <p className="text-xl text-white/80 mb-8">Get started with BioMax integration for your POS system today.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-teal-600 hover:bg-white/90 text-lg px-8 py-6">
                Schedule a Demo
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10 text-lg px-8 py-6"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="w-full py-12 bg-gray-900 text-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 font-bold text-xl mb-4">
                <span className="text-teal-400">POS</span>
                <span>Solutions</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Integrated POS and Attendance Solutions for Modern Businesses. Our BioMax integration helps businesses
                streamline operations and improve workforce management.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#features" className="text-gray-400 hover:text-teal-400">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#how-it-works" className="text-gray-400 hover:text-teal-400">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="#benefits" className="text-gray-400 hover:text-teal-400">
                    Benefits
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="text-gray-400 hover:text-teal-400">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contact Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@possolutions.com</li>
                <li>Phone: +1 (123) 456-7890</li>
                <li>Address: 123 Business Ave, Suite 100, New York, NY 10001</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} POS Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer> */}
    </div>
  )
}

