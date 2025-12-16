import React, { useEffect, useRef, useState } from "react";
import "./Portfolio.css";

const Portfolio = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const projects = [
    {
      title: "E-commerce Platform",
      description:
        "A complete online shopping solution with secure payments and inventory management.",
      image: "https://images.unsplash.com/photo-1581092580493-58d0cbdc2025",
      link: "#",
    },
    {
      title: "Social Media App",
      description:
        "A mobile app to connect people, share content, and engage communities.",
      image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
      link: "#",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Visualize business data with interactive dashboards and reports.",
      image: "https://images.unsplash.com/photo-1581092918364-58eaa6a2e0b7",
      link: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "Responsive and interactive portfolio to showcase skills and projects.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      link: "#",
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
      id="portfolio"
      ref={sectionRef}
      className="w-full bg-gray-50 py-20 px-6 md:px-16 lg:px-24"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
        Portfolio
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`overflow-hidden rounded-2xl shadow-lg bg-white transition-all duration-700 hover:scale-105 hover:shadow-xl ${
              isVisible ? "project-show" : "project-hidden"
            }`}
            style={{ transitionDelay: `${index * 200}ms` }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition"
              >
                View Case Study
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
