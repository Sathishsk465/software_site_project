import React, { useEffect, useRef, useState } from "react";
import "./Career.css";

const Career = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const jobs = [
    {
      title: "Frontend Developer",
      type: "Full-Time",
      location: "Chennai, India",
      description:
        "Work on React-based web applications, collaborating with UI/UX designers and backend developers.",
    },
    {
      title: "Backend Developer",
      type: "Full-Time",
      location: "Chennai, India",
      description:
        "Develop APIs and server-side logic using Node.js and databases.",
    },
    {
      title: "UI/UX Designer",
      type: "Contract",
      location: "Remote",
      description:
        "Design user interfaces and experiences for web and mobile applications.",
    },
    {
      title: "QA Engineer",
      type: "Internship",
      location: "Chennai, India",
      description:
        "Test web and mobile applications and report issues for improvement.",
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
      id="career"
      ref={sectionRef}
      className={`w-full bg-gray-50 py-20 px-6 md:px-16 lg:px-24 transition-all duration-700 ${
        isVisible ? "career-show" : "career-hidden"
      }`}
    >
      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          Join Our Team
        </h1>
        <p className="text-gray-700 text-lg md:text-xl">
          Explore exciting career opportunities with us and grow your skills
          while building innovative software solutions.
        </p>
      </div>

      {/* Job Openings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="p-6 bg-white rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all"
          >
            <h3 className="text-2xl font-semibold mb-2">{job.title}</h3>
            <p className="text-gray-500 mb-1">
              <strong>Type:</strong> {job.type}
            </p>
            <p className="text-gray-500 mb-3">
              <strong>Location:</strong> {job.location}
            </p>
            <p className="text-gray-700 mb-4">{job.description}</p>
            <button
              onClick={() =>
                document
                  .getElementById("job-application-form")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition"
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {/* Job Application Form */}
      <div
        id="job-application-form"
        className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg"
      >
        <h2 className="text-3xl font-semibold mb-6 text-center">
          Job Application Form
        </h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Full Name"
            className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="text"
            placeholder="Position Applied For"
            className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <textarea
            placeholder="Cover Letter / Message"
            rows="4"
            className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 md:col-span-2"
          ></textarea>
          <input
            type="file"
            className="md:col-span-2"
            accept=".pdf,.doc,.docx"
          />
          <button
            type="submit"
            className="md:col-span-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition"
          >
            Submit Application
          </button>
        </form>
      </div>
    </section>
  );
};

export default Career;
