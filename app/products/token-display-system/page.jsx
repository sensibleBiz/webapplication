export default function TokenDisplaySystemPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Digital Background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        {/* Digital Binary Pattern Overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-8 left-8 text-cyan-400 text-xs font-mono leading-relaxed">
        
          </div>
        
        </div>

        {/* Vertical Light Beams */}
        {/* <div className="absolute inset-0">
          <div className="absolute top-0 left-20 w-px h-full bg-gradient-to-b from-cyan-400 via-transparent to-transparent opacity-60"></div>
          <div className="absolute top-0 left-40 w-px h-full bg-gradient-to-b from-blue-300 via-transparent to-transparent opacity-40"></div>
          <div className="absolute top-0 right-32 w-px h-full bg-gradient-to-b from-teal-400 via-transparent to-transparent opacity-50"></div>
          <div className="absolute top-0 right-48 w-px h-full bg-gradient-to-b from-cyan-300 via-transparent to-transparent opacity-30"></div>
        </div> */}

        {/* Hero Content */}
        <div className="relative z-10 px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-wide">TOKEN DISPLAY SYSTEM</h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto leading-relaxed">
            Advanced queue management solution designed to streamline customer service operations with intelligent token
            generation, real-time tracking, and comprehensive reporting capabilities.
          </p>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* System Overview Section */}
        <div className="bg-card rounded-xl shadow-lg p-8 mb-12 border border-border">
          <h2 className="text-3xl font-bold text-primary mb-6">System Overview</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-card-foreground text-lg leading-relaxed mb-6">
                Our Token Display System revolutionizes queue management by providing a comprehensive digital solution
                that eliminates traditional waiting line frustrations. The system integrates seamlessly with existing
                infrastructure while offering advanced features for modern business environments.
              </p>
              <p className="text-muted text-base leading-relaxed">
                Built with scalability in mind, the system supports multiple departments, custom workflows, and
                real-time analytics to optimize customer service delivery across various industries including
                healthcare, banking, retail, and government services.
              </p>
            </div>
            <div className="bg-secondary/10 rounded-lg p-6 border border-secondary/20">
              <h3 className="text-xl font-semibold text-secondary mb-4">Key Benefits</h3>
              <ul className="space-y-3 text-card-foreground">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Reduces perceived waiting time by up to 35%</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Improves staff efficiency and customer satisfaction</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Provides valuable analytics for operational optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Scalable architecture supports business growth</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Core Features Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Core Features & Capabilities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Auto Token Generation */}
            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-secondary rounded-sm"></div>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Auto Token Generation</h3>
              <p className="text-muted leading-relaxed">
                Intelligent token creation with customizable numbering systems, automatic sequencing, and
                department-specific prefixes for organized queue management.
              </p>
            </div>

            {/* Custom Numbering */}
            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-accent rounded-sm"></div>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Custom Token Prefix/Numbering</h3>
              <p className="text-muted leading-relaxed">
                Flexible configuration options allowing businesses to implement their own numbering schemes, department
                codes, and priority classifications.
              </p>
            </div>

            {/* Department Management */}
            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-chart-2/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-chart-2 rounded-sm"></div>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Department/Counter-Wise Allocation</h3>
              <p className="text-muted leading-relaxed">
                Advanced routing system that directs customers to appropriate departments and counters based on service
                type and availability.
              </p>
            </div>

            {/* Display Integration */}
            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-chart-3/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-chart-3 rounded-sm"></div>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Token Display Integration</h3>
              <p className="text-muted leading-relaxed">
                Seamless integration with LED displays, TV screens, and digital signage for clear visibility and
                real-time status updates.
              </p>
            </div>

            {/* Queue Management */}
            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-chart-4 rounded-sm"></div>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Advanced Queue Management</h3>
              <p className="text-muted leading-relaxed">
                Intelligent queue optimization with priority handling, estimated wait times, and dynamic load balancing
                across service counters.
              </p>
            </div>

            {/* Multi-Counter Support */}
            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-chart-5/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-chart-5 rounded-sm"></div>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Multi-Counter Support</h3>
              <p className="text-muted leading-relaxed">
                Comprehensive support for multiple service counters with individual staff interfaces and centralized
                management capabilities.
              </p>
            </div>
          </div>
        </div>

        {/* Advanced Features Section */}
        <div className="bg-card rounded-xl shadow-lg p-8 mb-12 border border-border">
          <h2 className="text-3xl font-bold text-primary mb-8">Advanced Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">Print Token with Item Details</h3>
                  <p className="text-muted leading-relaxed">
                    Generate detailed token receipts including service information, estimated wait time, counter
                    assignments, and QR codes for mobile tracking.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">Real-Time Status Updates</h3>
                  <p className="text-muted leading-relaxed">
                    Live tracking of token status with automatic updates for pending, in-progress, and served states
                    across all connected displays and mobile devices.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-chart-2 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">Daily Token Reports</h3>
                  <p className="text-muted leading-relaxed">
                    Comprehensive analytics dashboard with daily, weekly, and monthly reports including service metrics,
                    peak hours analysis, and performance insights.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-chart-3 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">SMS Notification System</h3>
                  <p className="text-muted leading-relaxed">
                    Optional SMS alerts for customers with notifications for token generation, queue progress updates,
                    and service readiness alerts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-chart-4 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">Mobile Integration</h3>
                  <p className="text-muted leading-relaxed">
                    Mobile-responsive web interface allowing customers to check queue status, estimated wait times, and
                    receive notifications on their smartphones.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-chart-5 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">Staff Management Tools</h3>
                  <p className="text-muted leading-relaxed">
                    Dedicated staff interfaces with counter management, customer calling systems, and performance
                    tracking for optimized service delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="bg-card rounded-xl shadow-lg p-8 mb-12 border border-border">
          <h2 className="text-3xl font-bold text-primary mb-8">Technical Specifications</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">System Requirements</h3>
              <ul className="space-y-2 text-muted text-sm">
                <li>• Windows 10/11 or Linux Server</li>
                <li>• Minimum 4GB RAM, 8GB Recommended</li>
                <li>• Network connectivity (LAN/WiFi)</li>
                <li>• USB ports for printer integration</li>
                <li>• Display output (HDMI/VGA)</li>
              </ul>
            </div>

            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Supported Hardware</h3>
              <ul className="space-y-2 text-muted text-sm">
                <li>• Thermal receipt printers</li>
                <li>• LED display boards</li>
                <li>• LCD/LED TV screens</li>
                <li>• Touch screen kiosks</li>
                <li>• Audio announcement systems</li>
              </ul>
            </div>

            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Integration Options</h3>
              <ul className="space-y-2 text-muted text-sm">
                <li>• REST API for third-party systems</li>
                <li>• Database connectivity (MySQL, PostgreSQL)</li>
                <li>• SMS gateway integration</li>
                <li>• Active Directory authentication</li>
                <li>• Cloud deployment support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Company Information */}

      </div>
    </div>
  )
}
