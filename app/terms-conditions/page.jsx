import Link from "next/link";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Terms and Conditions
          </h1>

          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                INTRODUCTION
              </h2>
              <p>
                <span>
                  &nbsp; &nbsp; Founded in 2016, Sensible Connect Solutions Pvt.
                  Ltd. has become a highly regarded entity involved in
                  manufacturing and wholesaling best series of Billing Machine,
                  POS Machine, Weighing Scale, Weighing Systems and many
                  more.&nbsp;
                </span>
              </p>
              <br />
              <p>
                <span>
                  &nbsp; &nbsp; These are widely acknowledged for their
                  application specific design, accurate dimension, high
                  performance, lightweight and durable finish standard.
                </span>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                SUBSCRIPTION
              </h2>
              <p>
                <p>
                  <span>
                    &nbsp; &nbsp; To use the support &amp; services provided by
                    the Sensible Connect Pvt Ltd you have to renew Subscription
                    every year. Subscriptions packages and price may also vary
                    with time.
                  </span>
                </p>
                <br />
                <p>
                  <span>
                    &nbsp; &nbsp; If your subscription has been expiered then
                    untill you do the payment/renew subscription, software
                    services will be terminated
                  </span>
                </p>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                PAYMENT
              </h2>
              <p>
                <p>
                  <span>
                    &nbsp; &nbsp; When you purchase a subscription, you must
                    provide us with complete and accurate payment information.If
                    we do not receive payment authorization or any authorization
                    is subsequently cancelled, we may immediately terminate or
                    suspend your access to your subscription.
                  </span>
                </p>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                SERVICES
              </h2>
              <p>
                We provide you our serives &amp; support 24*7 to you. When new
                update is available ,it will be informed you.
              </p>
            </section>
          </div>

          <div className="mt-8">
            <Link
              href="/home"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
