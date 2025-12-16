import React, { useEffect, useRef, useState } from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      name: "John Doe",
      role: "CEO, TechCorp",
      message:
        "SoftTech delivered our project on time with exceptional quality. Highly recommended!",
      image:
        "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Jane Smith",
      role: "Product Manager, InnovateX",
      message:
        "Their team is professional and communicative. Our app launch was seamless.",
      image:
        "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Michael Lee",
      role: "CTO, FinTech Solutions",
      message:
        "We saw measurable improvements in our workflow after implementing their solutions.",
      image:
        "https://randomuser.me/api/portraits/men/65.jpg",
    },
  ];

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  // Scroll-trigger animation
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
      id="testimonials"
      ref={sectionRef}
      className="w-full bg-gray-50 py-20 px-6 md:px-16 lg:px-24"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
        What Our Clients Say
      </h2>

      <div
        className={`relative w-full max-w-3xl mx-auto p-6 rounded-2xl shadow-lg bg-white transition-all duration-700 ${
          isVisible ? "testimonial-show" : "testimonial-hidden"
        }`}
      >
        <div className="flex flex-col items-center text-center">
          <img
            src={testimonials[current].image}
            alt={testimonials[current].name}
            className="w-20 h-20 rounded-full mb-4 object-cover"
          />
          <p className="text-gray-700 text-lg mb-4">
            "{testimonials[current].message}"
          </p>
          <h3 className="text-xl font-semibold">{testimonials[current].name}</h3>
          <p className="text-gray-500">{testimonials[current].role}</p>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-6 space-x-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === i ? "bg-blue-600 scale-125" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
