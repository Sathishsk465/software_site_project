import React, { useEffect, useRef, useState } from "react";
import "./Technologies.css";

const Technologies = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const technologies = [
    { name: "React", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "Tailwind CSS", icon: "🌬️" },
    { name: "JavaScript", icon: "🟨" },
    { name: "TypeScript", icon: "🔷" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Docker", icon: "🐳" },
    { name: "AWS", icon: "☁️" },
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
      id="technologies"
      ref={sectionRef}
      className="w-full bg-white py-20 px-6 md:px-16 lg:px-24"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
        Technologies We Use
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className={`flex flex-col items-center p-6 rounded-2xl shadow-lg transition-all duration-700 hover:scale-105 hover:shadow-xl ${
              isVisible ? "tech-show" : "tech-hidden"
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <div className="text-5xl mb-4">{tech.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900">{tech.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
