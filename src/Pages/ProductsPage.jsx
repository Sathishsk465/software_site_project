import React, { useEffect, useRef, useState } from "react";
import "./ProductsPage.css";

const ProductsPage = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const products = [
    {
      title: "E-commerce Platform",
      description:
        "Complete solution for online shopping with payment integration and inventory management.",
      image: "https://images.unsplash.com/photo-1581092580493-58d0cbdc2025",
    },
    {
      title: "Social Media App",
      description:
        "Connect people, share content, and engage communities with a seamless mobile app.",
      image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Visualize business data with interactive dashboards and actionable insights.",
      image: "https://images.unsplash.com/photo-1581092918364-58eaa6a2e0b7",
    },
    {
      title: "Portfolio Website Builder",
      description:
        "Create responsive and interactive portfolio websites for individuals and businesses.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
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
        isVisible ? "products-show" : "products-hidden"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Our Products & Solutions
          </h1>
          <p className="text-gray-700 text-lg md:text-xl">
            Explore our range of innovative software products designed to
            empower your business.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-xl transition-all"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                <p className="text-gray-700 mb-4">{product.description}</p>
                <a
                  href="#"
                  className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition"
                >
                  Learn More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsPage;
