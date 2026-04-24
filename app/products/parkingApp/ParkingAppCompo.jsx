'use client';
import { PARKING_WEBAPP_URL, SENSIBLE_MOBILE_NO } from '@/utils/constant'
import { Camera, FileSpreadsheet, Printer, Search, Mail, FileDown, Smartphone, Cpu, QrCode, CreditCard, MessageSquare, Settings, Wifi } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react';
import ParkingReadMore from './ParkingReadMore';

const mainFeatures = [
    {
      icon: <Camera className="w-12 h-12 text-blue-600" />,
      title: "Smart Vehicle Entry",
      description: "Automatic number plate recognition system for quick and accurate vehicle entry",
      image: "/placeholder.svg?height=200&width=300"
    },
    {
      icon: <Smartphone className="w-12 h-12 text-blue-600" />,
      title: "Mobile App Integration",
      description: "Complete parking management in your pocket with our powerful mobile application",
      image: "/placeholder.svg?height=200&width=300"
    },
    {
      icon: <QrCode className="w-12 h-12 text-blue-600" />,
      title: "QR Code Payments",
      description: "Contactless and quick payments using QR code technology",
      image: "/placeholder.svg?height=200&width=300"
    }
  ]
  
  const features = [
    {
      icon: <FileSpreadsheet className="w-8 h-8 text-blue-600" />,
      title: "Reports on Mobile App",
      description: "Access detailed parking reports directly from your mobile device"
    },
    {
      icon: <Cpu className="w-8 h-8 text-blue-600" />,
      title: "Hardware Compatibility",
      description: "Compatible with various parking hardware systems and equipment"
    },
    {
      icon: <Printer className="w-8 h-8 text-blue-600" />,
      title: "Flexible Printing Options",
      description: "Support for 2-inch and 3-inch printer formats"
    },
    {
      icon: <Search className="w-8 h-8 text-blue-600" />,
      title: "Advanced Search & Filters",
      description: "Powerful category filters and search functionality"
    },
    {
      icon: <Mail className="w-8 h-8 text-blue-600" />,
      title: "Daily Summaries",
      description: "Automated daily reports via Email & WhatsApp"
    },
    {
      icon: <FileDown className="w-8 h-8 text-blue-600" />,
      title: "Data Management",
      description: "Easy data import and export to Excel"
    },
    {
      icon: <CreditCard className="w-8 h-8 text-blue-600" />,
      title: "Monthly Passes",
      description: "Create and manage monthly passes with SMS integration"
    },
    {
      icon: <Settings className="w-8 h-8 text-blue-600" />,
      title: "Custom Pricing",
      description: "Flexible pricing options tailored to your needs"
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-blue-600" />,
      title: "WhatsApp Integration",
      description: "Direct communication through WhatsApp"
    },
    {
      icon: <Wifi className="w-8 h-8 text-blue-600" />,
      title: "RFID Integration",
      description: "Seamless integration with RFID technology"
    }
  ]
const ParkingAppCompo = () => {
    const [showMore,setShowMore] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      
    <div className="relative h-[500px] overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://firebasestorage.googleapis.com/v0/b/uvpixcel.appspot.com/o/Website-Images-Live%2Fparking.jpg?alt=media&token=8299918a-8bc2-418f-ac44-83a8efed768e" 
          alt="Modern parking lot" 
          className="w-full h-full object-cover"
        />
   
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-2 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to <span className="text-blue-400 ">Park Sense</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl">
            The Complete Smart Parking Management Solution for Modern Cities
          </p>

          <div className="space-x-4 mt-10">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg text-lg transition duration-300">
          <Link href={PARKING_WEBAPP_URL}>Admin Login</Link>
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg text-lg transition duration-300">
           <Link href="/contactus"> Get Demo Today </Link>
          </button>
        </div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <section className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mainFeatures.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl"
            >
              {/* <img 
                src={feature.image} 
                alt={feature.title}
                className="w-full h-48 object-cover"
              /> */}
              <div className="p-6">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Comprehensive Features
          </h2>
          <p className="text-gray-600 mt-4">
            Everything you need to manage your parking facility efficiently
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-md p-6 transition-all duration-300 hover:shadow-lg border border-gray-100"
            >
              <div className="flex items-center mb-4">
                {feature.icon}
                <h3 className="text-lg font-semibold text-gray-900 ml-3">{feature.title}</h3>
              </div>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
          
      <div className="mt-10 flex justify-center" >
        <button
        onClick={()=>setShowMore(!showMore)}
              className="mt-5 mb-5 p-2 rounded-md text-white bg-[#154275]"
            >
            { !showMore ? "Read More":"Show Less"}
            </button>
        </div>
        {showMore && <ParkingReadMore/>}
      <section className="relative mb-20 overflow-hidden rounded-2xl">
        <div className="absolute inset-0">
          {/* <img 
            src="/placeholder.svg?height=400&width=1200" 
            alt="Parking management system" 
            className="w-full h-full object-cover"
          /> */}
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative text-center text-white p-12">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Transform Your Parking Management?
          </h2>
          <p className="text-gray-200 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied users who have modernized their parking operations with Park Sense
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* <Link href="/home#enquiry">
          <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
              Request Demo
            </button>

          </Link> */}
            
            <Link href={`https://wa.me/${SENSIBLE_MOBILE_NO}`}>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors duration-300">
              Contact Sales
            </button>
            </Link>
         
          </div>
        </div>
      </section>
    </div>

   
  </div>
  )
}

export default ParkingAppCompo