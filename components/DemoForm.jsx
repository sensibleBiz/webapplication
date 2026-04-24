'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

export default function DemoForm() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [error, setError] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!phoneNumber) {
      setError(true)
      return
    }
    // Handle form submission
  }

  return (
    <div className="flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-lg p-6 relative">
        {/* Close Button */}
        <button className="absolute right-4 top-4 text-gray-500 hover:text-gray-700">
          <X className="w-6 h-6" />
          <span className="sr-only">Close</span>
        </button>

        {/* Form Content */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-semibold text-gray-900">
              Book your free demo now!
            </h2>
            <p className="text-gray-600">
              Fill in your details and our team will get you started.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <span className="flex items-center">
                    <img
                      src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMjUgMTUwIj48cGF0aCBmaWxsPSIjZjkzIiBkPSJNMCAwaDIyNXYxNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCA1MGgyMjV2NTBIMHoiLz48cGF0aCBmaWxsPSIjMTI4ODA3IiBkPSJNMCAxMDBoMjI1djUwSDB6Ii8+PGNpcmNsZSBjeD0iMTEyLjUiIGN5PSI3NSIgcj0iMjAiIGZpbGw9IiMwMDhkIi8+PC9zdmc+"
                      alt="Indian flag"
                      className="w-6 h-4 mr-2"
                    />
                  </span>
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value)
                    setError(false)
                  }}
                  placeholder="Mobile number"
                  className="w-full pl-14 pr-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {error && (
                <p className="mt-1 text-sm text-red-500">
                  Phone number cannot be empty
                </p>
              )}
            </div>

            <div className="flex items-start">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label className="ml-2 text-sm text-gray-600">
                I agree to have read all the{' '}
                <a href="#" className="text-blue-600 hover:underline">
                  privacy terms
                </a>{' '}
                and allow QueueBuster or using my information for official purposes.
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-900 text-white rounded-md py-3 px-4 hover:bg-gray-800 transition-colors"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

