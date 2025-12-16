import React, { useEffect, useRef, useState } from "react";
import "./AboutPage.css";

const AboutPage = () => {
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
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-gray-50 py-20 px-6 md:px-16 lg:px-24 transition-all duration-700 ${
        isVisible ? "about-show" : "about-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            About SoftTech
          </h1>
          <p className="text-gray-700 text-lg md:text-xl">
            We are a team of passionate developers, designers, and strategists
            dedicated to building innovative software solutions.
          </p>
        </div>

        {/* Company Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0"
            alt="Company"
            className="rounded-2xl shadow-lg"
          />
          <div>
            <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
            <p className="text-gray-700 mb-4">
              SoftTech was founded with the vision to empower businesses with
              modern technology solutions. Over the years, we’ve grown into a
              full-service software company delivering high-quality web and
              mobile applications.
            </p>
            <p className="text-gray-700">
              Our team thrives on innovation, collaboration, and excellence,
              making us a trusted partner for clients across industries.
            </p>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all">
            <h3 className="text-xl font-semibold mb-2">Mission</h3>
            <p className="text-gray-700">
              To deliver innovative and reliable software solutions that drive
              success for our clients.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all">
            <h3 className="text-xl font-semibold mb-2">Vision</h3>
            <p className="text-gray-700">
              To be a global leader in software development, fostering
              creativity and excellence.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all">
            <h3 className="text-xl font-semibold mb-2">Values</h3>
            <p className="text-gray-700">
              Integrity, Innovation, Collaboration, and Customer-Centricity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
