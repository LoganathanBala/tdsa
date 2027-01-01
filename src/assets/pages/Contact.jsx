import Header from "../inc/Header";
import Footer from "../inc/Footer";
import { useState } from "react";
import StarBorder from "../../components/StarBorder";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      return;
    }

    console.log("Form Data:", formData);
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      <Header />
      
      <div className="relative bg-blue-900 mt-24 bg-contain h-56 sm:h-[420px] sm:mt-28 sm:bg-cover">
        <div className="about-banner w-full "></div>
        <div className="relative min-h-[200px] flex justify-center items-center md:min-h-[400px] ">
          <h1 className="text-white text-2xl font-extrabold uppercase lg:text-5xl md:text-4xl text-shadow-lg/30">
            Contact Us
          </h1>
        </div>
      </div>

      <section
        id="contact"
        className="min-h-screen bg-gray-50 py-20 px-4"
      >
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold uppercase tracking-widest">
              Get In Touch
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
              Let's Work Together
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Have a project in mind? Send us a message.
              We would love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 bg-white rounded-2xl shadow-xl overflow-hidden">

            {/* Contact Information */}
            <div className="bg-blue-600 text-white p-10 md:p-12">
              <h3 className="text-3xl font-bold mb-5">
                Contact Information
              </h3>

              <p className="text-blue-100 mb-10">
                Feel free to contact us for any questions
                or project enquiries.
              </p>

              <div className="space-y-7">
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-blue-100">
                   trichydistrictsilambam@gmail.com
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-blue-100">
                    +91-9940569780
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p className="text-blue-100">
                    10/20, South Lakhsmipuram,
                    Manapparai, Tiruchirappalli, Tamil Nadu, India.
                    Postal Code: 621306.
                    
                  </p>
                </div>
              </div>

            </div>

            {/* Contact Form */}
            <div className="p-8 md:p-12">
              {submitted ? (
                <div className="text-center py-16">
                  <h3 className="text-2xl font-bold text-green-600">
                    Thank You!
                  </h3>
                  <p className="text-gray-500 mt-3">
                    Your message has been submitted.
                  </p>
                    
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-blue-600 font-semibold"
                  >
                    <StarBorder
                      color="#fff"
                      trailColor="#fff"
                      duration={4}
                      direction="clockwise"
                      stars={1}
                      trailLength={0.3}
                      thickness={1}
                      radius={12}
                      glow={0.6}
                      hover="lap"
                      sparkle={false}
                      clickPulse
                      className="rounded-md text-white font-bold text-lg"
                    >
                    Send Another Message
                    </StarBorder>
                  </button>
                  
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email address"
                        required
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone number"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Enter subject"
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      rows="5"
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-lg transition duration-300"
                  >
                    Send Message →
                  </button>

                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
    
  );
}
