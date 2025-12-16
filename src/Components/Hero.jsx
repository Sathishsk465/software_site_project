import React, { useEffect, useRef, useState } from "react";
import "./Hero.css"; // separate CSS for Hero animations

const Hero = () => {
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      title: "Innovative Software Solutions",
      text: "Empowering your business with next-gen digital products.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34",
      title: "Custom Web & Mobile Apps",
      text: "We build scalable, high-performance applications tailored for you.",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
      title: "Transforming Ideas into Reality",
      text: "From concept to launch, we bring your vision to life.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef(null);

  // Auto slide every 4s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />

          {/* Text content */}
          <div
            className={`absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6 ${
              isVisible ? "hero-text-show" : "hero-text-hidden"
            }`}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {slide.title}
            </h1>
            <p className="text-lg md:text-2xl mb-8">{slide.text}</p>
            <a
              href="#contact"
              className="px-6 py-3 bg-blue-600 rounded-full font-semibold hover:bg-blue-700 transition transform hover:scale-105 hero-button"
            >
              Get Started
            </a>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === i ? "bg-blue-600 scale-125" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
