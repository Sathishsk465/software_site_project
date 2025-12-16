import React, { useEffect, useRef, useState } from "react";
import "./Services.css";

const Services = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const services = [
    {
      title: "Web Development",
      description:
        "Building responsive, scalable, and high-performance web applications.",
      icon: "💻",
    },
    {
      title: "Mobile Apps",
      description:
        "Creating intuitive mobile applications for iOS and Android platforms.",
      icon: "📱",
    },
    {
      title: "UI/UX Design",
      description:
        "Designing visually appealing and user-friendly interfaces.",
      icon: "🎨",
    },
    {
      title: "Cloud Solutions",
      description:
        "Providing scalable cloud solutions to optimize your business operations.",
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
      id="services"
      ref={sectionRef}
      className="w-full bg-white py-20 px-6 md:px-16 lg:px-24"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
        Our Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-lg text-center transition-all duration-700 ${
              isVisible ? "service-show" : "service-hidden"
            }`}
            style={{ transitionDelay: `${index * 200}ms` }}
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
