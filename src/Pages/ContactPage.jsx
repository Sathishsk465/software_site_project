import React, { useEffect, useRef, useState } from "react";
import "./ContactPage.css";

const ContactPage = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const contactCards = [
    {
      title: "Phone",
      value: "+91 98765 43210",
      icon: "📞",
    },
    {
      title: "Address",
      value: "123, Tech Street, Chennai, India",
      icon: "🏢",
    },
    {
      title: "Email",
      value: "contact@softtech.com",
      icon: "✉️",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-gray-50 py-20 px-6 md:px-16 lg:px-24 transition-all duration-700 ${
        isVisible ? "contact-show" : "contact-hidden"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
          Contact Us
        </h2>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactCards.map((card, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition-all"
            >
              <div className="text-5xl mb-4">{card.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-700">{card.value}</p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-16">
          <h3 className="text-2xl font-semibold mb-6 text-center">
            Send Us a Message
          </h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <input
              type="text"
              placeholder="Subject"
              className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 md:col-span-2"
            />
            <textarea
              placeholder="Your Message"
              rows="6"
              className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 md:col-span-2"
            ></textarea>
            <button
              type="submit"
              className="md:col-span-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Map */}
        <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="Company Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.625305736196!2d80.24129181458658!3d13.03493989068308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267dc4e5698e3%3A0x7a482a8c9c0a5e7e!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1696941111111!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
