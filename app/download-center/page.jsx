'use client'
import { Download, FileText, Monitor, Search, Package, ImageIcon } from "lucide-react"
import firebase_app from "@/firebase/config";
import { collection, getFirestore, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function DownloadCenter() {
const db = getFirestore(firebase_app);
const [softwareItems,setSoftwareItems]=useState([])
const [documentItems,setDocumentItems]=useState([])
    useEffect(() => {
      const unsubscribe = onSnapshot(collection(db, "DOWNLOAD_CENTER"), (querySnapshot) => {
        const fetchedData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setSoftwareItems(fetchedData.filter((item)=>item.type=="SOFTWARE"))    
        setDocumentItems(fetchedData.filter((item)=>item.type!="SOFTWARE"))
      });
    
      return () => unsubscribe(); // Clean up the subscription
    }, []);
//   const softwareItems = [
//     {
//       name: "ProManager Suite",
//       version: "v3.2.1",
//       description: "Complete business management solution with CRM and inventory tracking",
//       features: ["New dashboard design", "Enhanced reporting", "Mobile app support"],
//       size: "125 MB",
//       updated: "2024-01-15",
//     },
//     {
//       name: "DataSync Pro",
//       version: "v2.8.0",
//       description: "Advanced data synchronization and backup tool for enterprises",
//       features: ["Real-time sync", "Cloud integration", "Security improvements"],
//       size: "89 MB",
//       updated: "2024-01-10",
//     },
//     {
//       name: "DesignStudio",
//       version: "v1.5.3",
//       description: "Professional graphic design software with AI-powered features",
//       features: ["AI image enhancement", "New templates", "Performance boost"],
//       size: "256 MB",
//       updated: "2024-01-08",
//     },
//   ]

//   const documentItems = [
//     {
//       name: "Product Brochure 2024",
//       type: "PDF",
//       description: "Complete overview of our software solutions and services",
//       size: "2.3 MB",
//       category: "Marketing",
//     },
//     {
//       name: "Installation Guide",
//       type: "PDF",
//       description: "Step-by-step installation instructions for all software products",
//       size: "1.8 MB",
//       category: "Technical",
//     },
//     {
//       name: "Dealer Application Form",
//       type: "PDF",
//       description: "Application form for becoming an authorized dealer partner",
//       size: "0.5 MB",
//       category: "Partnership",
//     },
//     {
//       name: "Company Banner Pack",
//       type: "ZIP",
//       description: "High-resolution banners and logos for marketing materials",
//       size: "15.2 MB",
//       category: "Marketing",
//     },
//   ]

//   const resourceItems = [
//     {
//       name: "API Documentation",
//       type: "HTML",
//       description: "Complete API reference and integration examples",
//       size: "3.1 MB",
//       category: "Developer",
//     },
//     {
//       name: "Video Tutorials",
//       type: "MP4",
//       description: "Getting started tutorials and advanced feature guides",
//       size: "245 MB",
//       category: "Training",
//     },
//     {
//       name: "Sample Projects",
//       type: "ZIP",
//       description: "Example projects and templates to get you started quickly",
//       size: "45 MB",
//       category: "Templates",
//     },
//   ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* <header className="bg-cyan-600 text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Package className="h-8 w-8" />
              <span className="text-xl font-bold">TechCorp</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="hover:text-amber-300 transition-colors">
                Home
              </a>
              <a href="#software" className="hover:text-amber-300 transition-colors">
                Software
              </a>
              <a href="#documents" className="hover:text-amber-300 transition-colors">
                Documents
              </a>
              <a href="#resources" className="hover:text-amber-300 transition-colors">
                Resources
              </a>
              <a href="#" className="hover:text-amber-300 transition-colors">
                Support
              </a>
            </nav>
          </div>
        </div>
      </header> */}

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-50 to-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Download Center</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Access our latest software releases, documentation, and resources. Everything you need to get started and
            stay updated.
          </p>
          {/* <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search downloads..."
              className="w-full pl-10 h-12 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none px-3"
            />
          </div> */}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Software Section */}
        <section id="software" className="mb-16">
          <div className="flex items-center mb-8">
            <Monitor className="h-8 w-8 text-cyan-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">Software</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softwareItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{item?.name}</h3>
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {item?.version}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{item?.description}</p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-sm text-gray-900 mb-2">Latest Features:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {item?.features?.map((feature, idx) => (
                          <li key={idx} className="flex items-center">
                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Size: {item?.size}</span>
                      <span>Updated: {item?.updated}</span>
                    </div>
                     <Link href={item?.downloadLink} target="_blank" className="pt-16">
                    <button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-medium py-2 px-4 rounded-md transition-colors flex items-center justify-center">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </button>
                     </Link>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Documents Section */}
        <section id="documents" className="mb-16">
          <div className="flex items-center mb-8">
            <FileText className="h-8 w-8 text-cyan-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">Documents</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documentItems?.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{item?.name}</h3>
                    <span className="border border-gray-300 text-gray-700 text-xs font-medium px-2.5 py-0.5 rounded">
                      {item?.type}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{item?.description}</p>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {item?.category}
                      </span>
                      <span className="text-sm text-gray-600">{item?.size}</span>
                    </div>
                      <Link href={item?.downloadLink} target="_blank">
                    <button className="w-full bg-transparent border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-md transition-colors flex items-center justify-center">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </button>
                      </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Resources Section */}
        {/* <section id="resources" className="mb-16">
          <div className="flex items-center mb-8">
            <ImageIcon className="h-8 w-8 text-cyan-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">Resources</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resourceItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <span className="border border-gray-300 text-gray-700 text-xs font-medium px-2.5 py-0.5 rounded">
                      {item.type}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{item.description}</p>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {item.category}
                      </span>
                      <span className="text-sm text-gray-600">{item.size}</span>
                    </div>
                    <button className="w-full bg-transparent border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-md transition-colors flex items-center justify-center">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section> */}
      </div>
      
    </div>
  )
}
