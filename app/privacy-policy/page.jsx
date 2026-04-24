import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-4 py-6 sm:p-8 space-y-4 text-gray-700">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>

          <p>
            Sensible Connect built the Sensible Biz app as a Free app.
            This SERVICE is provided by Sensible Connect at no cost and is
            intended for use as is.
          </p>

          <p>
            This page is used to inform visitors regarding our policies with the
            collection, use, and disclosure of Personal Information if anyone
            decided to use our Service.
          </p>

          <p>
            If you choose to use our Service, then you agree to the collection
            and use of information in relation to this policy. The Personal
            Information that we collect is used for providing and improving the
            Service. We will not use or share your information with anyone
            except as described in this Privacy Policy.
          </p>

          <p>
            The terms used in this Privacy Policy have the same meanings as in
            our Terms and Conditions, which is accessible at Sensible Biz unless
            otherwise defined in this Privacy Policy.
          </p>

          <h2 className="font-semibold text-lg">Information Collection and Use</h2>

          <p>
            For a better experience, while using our Service, we may require
            you to provide us with certain personally identifiable information,
            including but not limited to Billing for retail outlets,
            restaurants & grocery shops. Manage real-time inventory with smart
            inventory solutions. Manage your franchisee business like a pro.
            Digital marketing tools from Sensible Biz is a catalyst to your
            brick & mortar outlet. Reporting app will give you key insights to
            build your business. Sensible AI tips is a game-changer for your
            business.
          </p>

          <p>
            The app does use third-party services that may collect information
            used to identify you.
          </p>

          <div>
            <p className="font-medium">
              Link to privacy policy of third party service providers used by
              the app:
            </p>
            <ul className="list-disc ml-6">
              <li>
                <a
                  href="https://www.google.com/policies/privacy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Google Play Services
                </a>
              </li>
            </ul>
          </div>

          <h2 className="font-semibold text-lg">Log Data</h2>

          <p>
            We want to inform you that whenever you use our Service, in a case
            of an error in the app we collect data and information (through
            third-party products) on your phone called Log Data. This Log Data
            may include information such as your device IP address, device
            name, operating system version, app configuration, time and date
            of use, and other statistics.
          </p>

          <h2 className="font-semibold text-lg">Cookies</h2>

          <p>
            Cookies are files with a small amount of data that are commonly used
            as anonymous unique identifiers. These are sent to your browser
            from the websites that you visit and are stored on your device.
          </p>

          <p>
            This Service does not use cookies explicitly. However, third-party
            code and libraries may use cookies to collect information and
            improve their services.
          </p>

          <h2 className="font-semibold text-lg">Service Providers</h2>

          <ul className="list-disc ml-6">
            <li>To facilitate our Service</li>
            <li>To provide the Service on our behalf</li>
            <li>To perform Service-related services</li>
            <li>To assist us in analyzing how our Service is used</li>
          </ul>

          <p>
            These third parties have access to your Personal Information only
            to perform assigned tasks and are obligated not to disclose or use
            it for any other purpose.
          </p>

          <h2 className="font-semibold text-lg">Security</h2>

          <p>
            We value your trust in providing us your Personal Information, but
            remember that no method of transmission over the internet or
            electronic storage is 100% secure.
          </p>

          <h2 className="font-semibold text-lg">Links to Other Sites</h2>

          <p>
            This Service may contain links to other sites. We strongly advise
            you to review the Privacy Policy of these websites as we have no
            control over their content or practices.
          </p>

          <h2 className="font-semibold text-lg">Children’s Privacy</h2>

          <p>
            These Services do not address anyone under the age of 13. We do not
            knowingly collect personally identifiable information from
            children under 13.
          </p>

          <h2 className="font-semibold text-lg">
            Changes to This Privacy Policy
          </h2>

          <p>
            We may update our Privacy Policy from time to time. Changes are
            effective immediately after they are posted on this page.
          </p>

          <h2 className="font-semibold text-lg">Location Information</h2>

          <p>
            Sensible Biz collects location information to enable specific
            business-related features of the app. This includes both
            <strong> foreground</strong> and
            <strong> background location access</strong>, depending on how the
            app is used.
          </p>

          <p className="font-medium">Types of Location Data Collected:</p>
          <ul className="list-disc ml-6">
            <li>Approximate location (network-based)</li>
            <li>Precise location (GPS-based), when permitted</li>
          </ul>

          <p className="font-medium">Purpose of Location Access:</p>
          <ul className="list-disc ml-6">
            <li>Track employee movement during field visits</li>
            <li>Verify attendance and work activity</li>
            <li>Enable background tracking for work-related tasks</li>
          </ul>

          <p>
            Background location access is used only for authorized employees
            and strictly for operational purposes. The app does not collect
            location data for advertising.
          </p>

          <p>
            <strong>Data Retention:</strong> Location data is stored securely
            only as long as necessary and deleted when no longer required.
          </p>

          <p>
            <strong>Data Sharing:</strong> We do not sell or share location
            data with third parties.
          </p>

          <p>
            <strong>User Control:</strong> Users can enable or disable location
            access via device settings.
          </p>

          <h2 className="font-semibold text-lg">Contact Us</h2>

          <p>
            If you have any questions or suggestions about our Privacy Policy,
            contact us at{' '}
            <a
              href="mailto:amrut.nerlikar@sensibleconnect.com"
              className="text-blue-600 underline"
            >
              amrut.nerlikar@sensibleconnect.com
            </a>
          </p>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center px-4 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
