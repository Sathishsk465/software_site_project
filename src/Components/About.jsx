import React, { useEffect, useRef, useState } from "react";
import "./About.css";

const About = () => {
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
      id="about"
      ref={sectionRef}
      className="w-full bg-gray-50 py-20 px-6 md:px-16 lg:px-24 flex flex-col md:flex-row items-center gap-12"
    >
      {/* Left Image */}
      <div
        className={`md:w-1/2 w-full ${
          isVisible ? "slide-in-left" : "hidden-left"
        }`}
      >
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          alt="Team working together"
          className="rounded-2xl shadow-lg w-full object-cover"
        />
      </div>

      {/* Right Content */}
      <div
        className={`md:w-1/2 w-full ${
          isVisible ? "slide-in-right" : "hidden-right"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          About Our Company
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          At <span className="font-semibold text-blue-600">SoftTech</span>, we
          create impactful digital solutions.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          We specialize in web, mobile, and cloud applications for global clients.
        </p>

        <div className="grid grid-cols-2 gap-6 mt-6">
          {[
            ["10+", "Years Experience"],
            ["100+", "Projects Delivered"],
            ["50+", "Global Clients"],
            ["24/7", "Support"],
          ].map(([value, label], i) => (
            <div
              key={i}
              className={`text-center ${
                isVisible ? "fade-in-delay" : "fade-hidden"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <h3 className="text-4xl font-bold text-blue-600">{value}</h3>
              <p className="text-gray-600">{label}</p>
            </div>
          ))}
        </div>

        <a
          href="#contact"
          className={`inline-block mt-10 px-6 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition transform hover:scale-105 ${
            isVisible ? "fade-in-up" : "fade-hidden"
          }`}
        >
          Learn More
        </a>
      </div>
    </section>
  );
};

export default About;
