import React from "react";
import { Helmet } from "react-helmet";

const PrivacyPolicy = () => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <Helmet>
        <title>Privacy Policy & Terms | Luxivo</title>
        <meta
          name="description"
          content="Read Luxivo's Privacy Policy, Terms & Conditions, Return & Refund, and Shipping Policy to understand how we collect, use, and protect your personal information."
        />
      </Helmet>

      {/* Header with wave */}
      <div className="relative h-40 flex items-center justify-center bg-gray-600">
        <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
        <svg
          className="absolute bottom-0 w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#000000"
            fillOpacity="1"
            d="M0,128L60,112C120,96,240,64,360,80C480,96,600,160,720,186.7C840,213,960,203,1080,170.7C1200,139,1320,85,1380,58.7L1440,32L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Body Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 bg-white shadow-md -mt-10 relative z-10 rounded-lg font-sans">
        <p className="text-2xl font-medium text-black mb-8">Privacy Policy</p>

        <div className="space-y-10">
          {/* Business Information */}
          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              Business Information
            </h2>
            <p className="text-gray-600">
              <strong>Business Name:</strong> LUXIVO <br />
              <strong>Managed by:</strong> Vicky Shailesh Pidiyar <br />
              <strong>Contact:</strong> 8956895685 |{" "}
              <a
                href="mailto:luxivo@gmail.com"
                className="text-blue-500 hover:underline"
              >
                luxivo@gmail.com
              </a>{" "}
              <br />
              <strong>Address:</strong> Chikalthana, Sambhajinagar – 431001
            </p>
          </section>

          {/* Intro Paragraph */}
          <section>
            <p className="text-gray-700 mb-6">
              At <strong>LUXIVO</strong>, we respect your privacy and are
              committed to protecting your personal information. This Privacy
              Policy explains how we collect, use, and safeguard your data when
              you interact with us.
            </p>

            <h2 className="text-xl font-bold text-black mb-4">
              1. Information We Collect
            </h2>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>
                Personal details such as name, email, phone number, and shipping
                address.
              </li>
              <li>Payment information when you purchase our products.</li>
              <li>
                Browsing activity and preferences when you use our website or
                social platforms.
              </li>
            </ul>
          </section>

          {/* Rest same */}
          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>To process and deliver your orders.</li>
              <li>To communicate order updates, promotions, and offers.</li>
              <li>
                To improve our services, products, and customer experience.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              3. Sharing of Information
            </h2>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>We do not sell or rent customer data.</li>
              <li>
                Information may be shared with trusted third parties (payment
                processors, courier partners) only for order fulfillment.
              </li>
              <li>We may disclose information if required by law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              4. Data Security
            </h2>
            <p className="text-gray-600">
              We use appropriate technical and organizational measures to
              protect your data from unauthorized access, misuse, or disclosure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              5. Your Rights
            </h2>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>
                You can request access, correction, or deletion of your personal
                data.
              </li>
              <li>You may unsubscribe from promotional emails anytime.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">6. Contact Us</h2>
            <p className="text-gray-600">
              For any privacy concerns, reach us at: <br />
              📧{" "}
              <a
                href="mailto:luxivo@gmail.com"
                className="text-blue-500 hover:underline"
              >
                luxivo@gmail.com
              </a>{" "}
              | 📞 8956895685
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
