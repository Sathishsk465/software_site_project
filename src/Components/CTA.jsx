import React, { useEffect, useRef, useState } from "react";
import "./CTA.css";

const CTA = () => {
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
      id="cta"
      ref={sectionRef}
      className="w-full bg-blue-600 py-20 px-6 md:px-16 lg:px-24"
    >
      <div
        className={`max-w-4xl mx-auto text-center text-white transition-all duration-700 ${
          isVisible ? "cta-show" : "cta-hidden"
        }`}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Ready to Take Your Project to the Next Level?
        </h2>
        <p className="text-lg md:text-xl mb-8">
          Let’s collaborate and build something amazing together. Start your journey with us today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition"
          >
            Get Started
          </a>
          <a
            href="#services"
            className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
