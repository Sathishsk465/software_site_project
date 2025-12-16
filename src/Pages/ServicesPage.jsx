import React, { useEffect, useRef, useState } from "react";
import "./ServicesPage.css";

const ServicesPage = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const services = [
    {
      title: "Web Development",
      description:
        "Building responsive and modern websites using the latest technologies like React, Node.js, and Tailwind CSS.",
      icon: "💻",
    },
    {
      title: "Mobile App Development",
      description:
        "Creating native and cross-platform mobile apps for iOS and Android with seamless user experience.",
      icon: "📱",
    },
    {
      title: "UI/UX Design",
      description:
        "Designing intuitive interfaces and engaging user experiences that delight your customers.",
      icon: "🎨",
    },
    {
      title: "Cloud Solutions",
      description:
        "Implementing scalable cloud solutions to enhance performance, security, and reliability.",
      icon: "☁️",
    },
  ];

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
        isVisible ? "services-show" : "services-hidden"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Our Services
          </h1>
          <p className="text-gray-700 text-lg md:text-xl">
            We offer a wide range of software services to help your business
            grow and succeed.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition-all"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
