'use client'

import { useState } from 'react'
import Link from 'next/link'

import { CheckCircle, BarChart2, Users, Calendar, MessageCircle, Cloud, Lock, Zap, MapPin, Phone, Voicemail } from 'lucide-react'
import { CRM_LINK } from '@/utils/constant'

export default function CRMSoftwarePage() {
  const [activeTab, setActiveTab] = useState('features')
  const [expandedFaq, setExpandedFaq] = useState(null)

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to SensibleCRM</h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Streamline your customer relationships and boost your business growth with our powerful CRM solution.
        </p>
        <div className="space-x-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg text-lg transition duration-300">
          <Link href={CRM_LINK}>CRM Login</Link>
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg text-lg transition duration-300">
           <Link href="/contactus"> Get Demo Today </Link>
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<Users className="h-8 w-8 text-blue-600" />}
            title="Contact Management"
            description="Efficiently organize and manage your customer contacts in one place."
          />
          <FeatureCard
            icon={<BarChart2 className="h-8 w-8 text-blue-600" />}
            title="Sales Analytics"
            description="Gain valuable insights with powerful reporting and analytics tools."
          />
          <FeatureCard
            icon={<Calendar className="h-8 w-8 text-blue-600" />}
            title="Task Management"
            description="Stay on top of your tasks and appointments with our integrated calendar."
          />
          <FeatureCard
            icon={<MessageCircle className="h-8 w-8 text-blue-600" />}
            title="Communication Tools"
            description="Seamlessly communicate with your team and customers through integrated messaging."
          />
          <FeatureCard
            icon={<CheckCircle className="h-8 w-8 text-blue-600" />}
            title="Lead Tracking"
            description="Track and nurture leads through your sales pipeline with ease."
          />
          <FeatureCard
            icon={<BarChart2 className="h-8 w-8 text-blue-600" />}
            title="Custom Reports"
            description="Create tailored reports to meet your specific business needs."
          />
          <FeatureCard
            icon={<Phone className="h-8 w-8 text-blue-600" />}
            title="Autodialer"
            description="Increase call efficiency with our integrated autodialer system."
          />
          <FeatureCard
            icon={<Voicemail className="h-8 w-8 text-blue-600" />}
            title="IVR System"
            description="Streamline customer interactions with our advanced Interactive Voice Response system."
          />
          <FeatureCard
            icon={<MapPin className="h-8 w-8 text-blue-600" />}
            title="Location-Based Expenses"
            description="Track and manage expenses based on location for better financial control."
          />
          <FeatureCard
            icon={<Zap className="h-8 w-8 text-blue-600" />}
            title="AI-Powered Insights"
            description="Leverage artificial intelligence to gain deeper customer insights and predictions."
          />
          <FeatureCard
            icon={<Lock className="h-8 w-8 text-blue-600" />}
            title="Advanced Security"
            description="Protect your data with state-of-the-art security features and encryption."
          />
          <FeatureCard
            icon={<Cloud className="h-8 w-8 text-blue-600" />}
            title="Cloud Integration"
            description="Seamlessly integrate with popular cloud services for enhanced productivity."
          />
        </div>
      </section>

      {/* Information Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Why Choose SensibleCRM?</h2>
          <p className="text-lg mb-6">
            SensibleCRM is designed to help businesses of all sizes manage their customer relationships more effectively.
            Our cloud-based solution offers:
          </p>
          <ul className="text-left list-disc list-inside mb-8">
            <li>Intuitive user interface for easy adoption</li>
            <li>Scalable architecture to grow with your business</li>
            <li>Robust security measures to protect your data</li>
            <li>Integration with popular business tools</li>
            <li>Mobile access for on-the-go productivity</li>
            <li>Dedicated customer support team</li>
            <li>Advanced features like autodialer and IVR for improved communication</li>
            <li>Location-based expense tracking for better financial management</li>
            <li>AI-powered insights for data-driven decision making</li>
          </ul>
          <p className="text-lg mb-8">
            With SensibleCRM, you will have all the tools you need to build stronger customer relationships, increase sales,
            and drive business growth.
          </p>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-20 px-4 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-xl mb-8">
          Get a demo to see how we can help your business grow.
        </p>
        <div className="space-x-4">
          <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg text-lg transition duration-300">
          <Link href="/contactus"> Get Demo Today </Link>
          </button>
        </div>
      </section>
    </div>
  )
}




function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}


