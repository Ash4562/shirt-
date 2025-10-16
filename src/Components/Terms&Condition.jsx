import React from "react";
import { Helmet } from "react-helmet";

const Termscondition = () => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <Helmet>
        <title>Terms & Conditions | Luxivo</title>
        <meta
          name="description"
          content="Read Luxivo's Terms & Conditions, Refund & Return Policy, and Shipping Policy."
        />
      </Helmet>

      {/* Header with wave */}
      <div className="relative h-40 flex items-center justify-center bg-gray-600">
        <h1 className="text-3xl font-extrabold text-white">
          Terms & Conditions
        </h1>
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
        <p className="text-2xl font-medium text-black mb-8">
          Terms & Conditions
        </p>

        <div className="space-y-10">
          {/* Terms & Conditions */}
          <section>
            <h2 className="text-xl font-bold text-black mb-4">1. General</h2>
            <p className="text-gray-600">
              These Terms govern the sale of men’s clothing products offered by
              LUXIVO. <br />
              By placing an order, you agree to comply with these terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">2. Products</h2>
            <p className="text-gray-600">
              We strive to provide accurate descriptions, sizes, and images of
              our products. <br />
              However, minor variations in color, fabric, or size may occur.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              3. Orders & Payments
            </h2>
            <p className="text-gray-600">
              All orders are subject to availability and acceptance. <br />
              Payments must be made through approved methods before dispatch.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              4. Shipping & Delivery
            </h2>
            <p className="text-gray-600">
              We deliver to the address provided at checkout. <br />
              Delivery times may vary depending on location and logistics. <br />
              We are not responsible for delays caused by courier partners or
              unforeseen circumstances.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              5. Limitation of Liability
            </h2>
            <p className="text-gray-600">
              LUXIVO is not responsible for indirect, incidental, or
              consequential damages arising from product use.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              6. Governing Law
            </h2>
            <p className="text-gray-600">
              These Terms shall be governed by and construed in accordance with
              the laws of India. <br />
              Any disputes will be subject to the jurisdiction of courts in
              Sambhajinagar, Maharashtra.
            </p>
          </section>

          {/* Return & Refund Policy */}
          <section>
            <h2 className="text-xl font-bold text-black mb-4">
              7. Return & Refund Policy
            </h2>
            <p className="text-gray-600">
              Refunds will be credited to your original payment method within{" "}
              3-5 business days. <br />
              Replacement orders will be delivered within{" "}
              3-5 business days. <br />
              Returns can be initiated within{" "}
              7 days of receiving the order.
            </p>
          </section>

          {/* Contact Us */}
          {/* <section>
            <h2 className="text-xl font-bold text-black mb-4">7. Contact Us</h2>
            <p className="text-gray-600">
              For any queries: <br />
              📧{" "}
              <a
                href="mailto:luxivo@gmail.com"
                className="text-blue-500 hover:underline"
              >
                luxivo@gmail.com
              </a>{" "}
              | 📞{" "}
              <a
                href="tel:8956895685"
                className="text-blue-500 hover:underline"
              >
                8956895685
              </a>
            </p>
          </section> */}

          {/* Shipping Policy */}
          <section>
            <h2 className="text-xl font-bold text-black mb-4">
             8. Shipping Policy
            </h2>
            <p className="text-gray-600">
              Orders will be delivered within <strong>3-5 business days</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Termscondition;
