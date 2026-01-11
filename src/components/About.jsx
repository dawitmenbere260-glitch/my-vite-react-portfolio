import React from "react";
import { Code, Coffee, Heart, Users } from "lucide-react";

const About = () => {
  const stats = [];

  return (
    <section id="about" className="section-padding bg-gray-800">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            I'm a passionate developer who loves turning ideas into reality
            through code
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h3 className="text-2xl font-bold text-white mb-6">My Journey</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              I am a beginner in software and web development with a strong
              interest in learning how technology solves real-world problems. My
              journey started as a student, where I became curious about how
              websites and applications are built. At the beginning, I had
              little experience in programming, but I started learning step by
              step. I have learned basic concepts of HTML, CSS, JavaScript, PHP,
              and React, and I am becoming familiar with tools like VS Code and
              GitHub. I have worked on small projects and academic assignments
              that helped me understand how code works in practice.
            </p>

            <div className="flex flex-wrap gap-3">
              {["JavaScript", "HTML", "Node.js", "CSS", "PHP"].map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-600 text-blue-100 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-700 p-6 rounded-xl text-center hover:shadow-lg hover:bg-gray-600 transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                <div className="text-2xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
