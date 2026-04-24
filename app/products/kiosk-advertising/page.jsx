export default function AdvertisingKioskPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-red-600">ADVERTISING</span>
                <br />
                <span className="text-orange-500">KIOSK</span>
              </h1>
              <p className="text-xl text-gray-600 mt-6 leading-relaxed">
                Transform your commercial space with cutting-edge digital advertising solutions that captivate audiences
                and drive engagement through immersive visual experiences.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium">
                  Digital Signage
                </div>
                <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium">
                  Interactive Display
                </div>
                <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                  Smart Technology
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/image/products/Advert_Kiosk_Sensible.jpeg"
                alt="Modern advertising kiosk displaying coffee advertisement in a contemporary mall setting"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Operation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is an Advertising Kiosk Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What is an Advertising Kiosk?</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-orange-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                An advertising kiosk is a sophisticated digital display system designed to deliver targeted marketing
                content in high-traffic commercial environments. These standalone units combine advanced display
                technology with intelligent content management systems to create compelling visual experiences that
                capture attention and influence consumer behavior.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Unlike traditional static signage, advertising kiosks offer dynamic content capabilities, allowing
                businesses to update messaging in real-time, schedule campaigns, and deliver personalized experiences
                based on audience demographics and environmental factors.
              </p>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Key Components</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                    High-resolution LED/LCD display panels
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    Integrated media player and processing unit
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Weather-resistant enclosure system
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                    Remote content management capabilities
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-2xl">
                <div className="text-4xl font-bold text-red-600 mb-2">85%</div>
                <div className="text-gray-800 font-medium">Increased Brand Recall</div>
                <div className="text-sm text-gray-600 mt-1">Compared to traditional static advertising</div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl">
                <div className="text-4xl font-bold text-blue-600 mb-2">3.2x</div>
                <div className="text-gray-800 font-medium">Higher Engagement</div>
                <div className="text-sm text-gray-600 mt-1">Digital vs. print advertising effectiveness</div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
                <div className="text-4xl font-bold text-green-600 mb-2">24/7</div>
                <div className="text-gray-800 font-medium">Continuous Operation</div>
                <div className="text-sm text-gray-600 mt-1">Automated content delivery and monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Technical Specifications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced engineering meets commercial-grade reliability in every advertising kiosk solution
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-red-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Display Technology</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>Resolution:</span>
                  <span className="font-medium">4K Ultra HD</span>
                </div>
                <div className="flex justify-between">
                  <span>Brightness:</span>
                  <span className="font-medium">2,500+ nits</span>
                </div>
                <div className="flex justify-between">
                  <span>Viewing Angle:</span>
                  <span className="font-medium">178° H/V</span>
                </div>
                <div className="flex justify-between">
                  <span>Lifespan:</span>
                  <span className="font-medium">100,000+ hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Color Gamut:</span>
                  <span className="font-medium">72% NTSC</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-blue-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">System Performance</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>Processor:</span>
                  <span className="font-medium">ARM Cortex-A78</span>
                </div>
                <div className="flex justify-between">
                  <span>Memory:</span>
                  <span className="font-medium">8GB DDR4</span>
                </div>
                <div className="flex justify-between">
                  <span>Storage:</span>
                  <span className="font-medium">128GB eMMC</span>
                </div>
                <div className="flex justify-between">
                  <span>Connectivity:</span>
                  <span className="font-medium">WiFi 6, 4G/5G</span>
                </div>
                <div className="flex justify-between">
                  <span>OS:</span>
                  <span className="font-medium">Android 12</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-green-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Environmental</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>IP Rating:</span>
                  <span className="font-medium">IP65</span>
                </div>
                <div className="flex justify-between">
                  <span>Temperature:</span>
                  <span className="font-medium">-20°C to 60°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Humidity:</span>
                  <span className="font-medium">10% to 90%</span>
                </div>
                <div className="flex justify-between">
                  <span>Power:</span>
                  <span className="font-medium">150W-300W</span>
                </div>
                <div className="flex justify-between">
                  <span>Certification:</span>
                  <span className="font-medium">CE, FCC, RoHS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications and Use Cases */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Applications & Use Cases</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Versatile advertising solutions tailored for diverse commercial environments and marketing objectives
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Retail Environments</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-4 h-4 bg-red-600 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Shopping Malls & Centers</h4>
                    <p className="text-gray-700">
                      Strategic placement in high-traffic corridors, food courts, and entrance areas to maximize brand
                      exposure and influence purchasing decisions during peak shopping hours.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-4 h-4 bg-orange-600 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Department Stores</h4>
                    <p className="text-gray-700">
                      In-store promotional displays that can be updated instantly to reflect seasonal campaigns, flash
                      sales, and new product launches without physical signage replacement.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-4 h-4 bg-blue-600 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Supermarkets & Grocery</h4>
                    <p className="text-gray-700">
                      End-cap displays and checkout area installations that promote special offers, seasonal products,
                      and cross-selling opportunities to increase basket value.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Transportation Hubs</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-4 h-4 bg-purple-600 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Airports & Terminals</h4>
                    <p className="text-gray-700">
                      Gate areas, baggage claim zones, and concourse installations targeting travelers with
                      location-specific and time-sensitive advertising content.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-4 h-4 bg-green-600 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Train & Bus Stations</h4>
                    <p className="text-gray-700">
                      Platform and waiting area displays that engage commuters during transit times with relevant local
                      business promotions and service announcements.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-4 h-4 bg-indigo-600 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Metro & Subway Systems</h4>
                    <p className="text-gray-700">
                      Underground and platform installations designed for urban commuters, featuring weather-resistant
                      technology and high-brightness displays for various lighting conditions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-red-600 mb-2">Hotels</div>
              <div className="text-gray-700">Lobby & conference areas</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-orange-600 mb-2">Hospitals</div>
              <div className="text-gray-700">Waiting rooms & corridors</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">Universities</div>
              <div className="text-gray-700">Student centers & libraries</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-green-600 mb-2">Offices</div>
              <div className="text-gray-700">Corporate lobbies & cafeterias</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits and ROI */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Business Benefits & ROI</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Measurable impact on brand awareness, customer engagement, and revenue generation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-red-400">Cost Efficiency</h3>
              <p className="text-gray-300 mb-4">
                Eliminate recurring printing costs and reduce campaign deployment time from weeks to minutes. Update
                content remotely across multiple locations simultaneously.
              </p>
              <div className="text-2xl font-bold text-white">65% Cost Reduction</div>
              <div className="text-sm text-gray-400">vs. traditional print campaigns</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-orange-400">Enhanced Targeting</h3>
              <p className="text-gray-300 mb-4">
                Deliver personalized content based on time of day, weather conditions, demographic data, and real-time
                analytics to maximize relevance and impact.
              </p>
              <div className="text-2xl font-bold text-white">4.2x Higher</div>
              <div className="text-sm text-gray-400">conversion rates with targeted content</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-blue-400">Real-time Analytics</h3>
              <p className="text-gray-300 mb-4">
                Comprehensive performance tracking including impression counts, engagement metrics, and audience
                demographics for data-driven optimization.
              </p>
              <div className="text-2xl font-bold text-white">Real-time</div>
              <div className="text-sm text-gray-400">performance insights & reporting</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-green-400">Brand Consistency</h3>
              <p className="text-gray-300 mb-4">
                Maintain uniform brand messaging across all locations with centralized content management and automated
                quality control systems.
              </p>
              <div className="text-2xl font-bold text-white">100%</div>
              <div className="text-sm text-gray-400">brand compliance across locations</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-purple-400">Flexibility</h3>
              <p className="text-gray-300 mb-4">
                Adapt campaigns instantly to market conditions, inventory levels, or promotional opportunities without
                physical infrastructure changes.
              </p>
              <div className="text-2xl font-bold text-white">Instant</div>
              <div className="text-sm text-gray-400">campaign updates & scheduling</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-indigo-400">Environmental Impact</h3>
              <p className="text-gray-300 mb-4">
                Reduce paper waste, transportation emissions, and physical material consumption while maintaining
                high-impact advertising presence.
              </p>
              <div className="text-2xl font-bold text-white">90%</div>
              <div className="text-sm text-gray-400">reduction in material waste</div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Implementation Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From consultation to deployment, our comprehensive approach ensures seamless integration and optimal
              performance
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-600 via-orange-500 to-blue-600"></div>

            <div className="space-y-12">
              <div className="flex gap-8">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div className="pt-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Site Assessment & Planning</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Comprehensive evaluation of installation locations including foot traffic analysis, power
                    infrastructure assessment, network connectivity requirements, and environmental considerations. Our
                    team conducts detailed site surveys to optimize placement for maximum visibility and engagement.
                  </p>
                </div>
              </div>

              <div className="flex gap-8">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div className="pt-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Custom Configuration</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Tailored hardware specifications based on specific environmental requirements, viewing distances,
                    and content types. Configuration includes display calibration, content management system setup, and
                    integration with existing marketing technology stacks.
                  </p>
                </div>
              </div>

              <div className="flex gap-8">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  3
                </div>
                <div className="pt-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Professional Installation</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Certified technicians handle complete installation including structural mounting, electrical
                    connections, network configuration, and system commissioning. All installations comply with local
                    building codes and safety regulations.
                  </p>
                </div>
              </div>

              <div className="flex gap-8">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  4
                </div>
                <div className="pt-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Content Strategy & Launch</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Development of initial content library, campaign scheduling, and performance benchmarking.
                    Comprehensive training for marketing teams on content management platform usage and best practices
                    for digital advertising effectiveness.
                  </p>
                </div>
              </div>

              <div className="flex gap-8">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  5
                </div>
                <div className="pt-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Ongoing Support & Optimization</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    24/7 remote monitoring, proactive maintenance scheduling, performance analytics reporting, and
                    continuous optimization recommendations. Regular software updates and security patches ensure
                    long-term reliability and effectiveness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
