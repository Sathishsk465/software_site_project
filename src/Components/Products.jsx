import React, { useEffect, useRef, useState } from "react";
import "./Products.css";

const Products = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const products = [
    {
      title: "CRM Platform",
      description:
        "Manage customer relationships efficiently with real-time insights and automation tools.",
      features: [
        "Lead management",
        "Sales tracking",
        "Customer analytics",
        "Email integration",
      ],
      icon: "📊",
      link: "#",
    },
    {
      title: "E-commerce Solution",
      description:
        "Build end-to-end e-commerce platforms with secure payment integrations and inventory management.",
      features: [
        "Secure checkout",
        "Inventory management",
        "Multi-currency support",
        "Analytics dashboard",
      ],
      icon: "🛒",
      link: "#",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Visualize and analyze business data to make informed decisions quickly.",
      features: [
        "Custom reports",
        "Data visualization",
        "Real-time insights",
        "Exportable reports",
      ],
      icon: "📈",
      link: "#",
    },
    {
      title: "Collaboration Tools",
      description:
        "Boost team productivity with integrated chat, video, and project management tools.",
      features: [
        "Team chat",
        "Video conferencing",
        "Task management",
        "File sharing",
      ],
      icon: "🤝",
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
      id="products"
      ref={sectionRef}
      className="w-full bg-gray-50 py-20 px-6 md:px-16 lg:px-24"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
        Our Products & Solutions
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {products.map((product, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-lg bg-white transition-all duration-700 hover:scale-105 hover:shadow-xl ${
              isVisible ? "product-show" : "product-hidden"
            }`}
            style={{ transitionDelay: `${index * 200}ms` }}
          >
            <div className="text-5xl mb-4">{product.icon}</div>
            <h3 className="text-2xl font-semibold mb-2">{product.title}</h3>
            <p className="text-gray-700 mb-4">{product.description}</p>
            <ul className="list-disc list-inside text-gray-600 mb-4">
              {product.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <a
              href={product.link}
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition"
            >
              Learn More
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
