import React from 'react'
import { Code, Coffee, Heart, Users } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Code, label: 'Projects Completed', value: '50+' },
    { icon: Coffee, label: 'Cups of Coffee', value: '1000+' },
    { icon: Heart, label: 'Happy Clients', value: '25+' },
    { icon: Users, label: 'Team Projects', value: '15+' },
  ]

  return (
    <section id="about" className="section-padding bg-gray-800">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            I'm a passionate developer who loves turning ideas into reality through code
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h3 className="text-2xl font-bold text-white mb-6">
              My Journey
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              With over 5 years of experience in web development, I've had the privilege 
              of working with startups and established companies to bring their digital 
              visions to life. My journey began with a curiosity about how websites work, 
              and it has evolved into a passion for creating seamless user experiences.
            </p>
            <p className="text-gray-300 mb-6 leading-relaxed">
              I specialize in React, Node.js, and modern web technologies. When I'm not 
              coding, you can find me exploring new technologies, contributing to open-source 
              projects, or sharing knowledge with the developer community.
            </p>
            <div className="flex flex-wrap gap-3">
              {['JavaScript', 'React', 'Node.js', 'TypeScript', 'Python'].map((tech) => (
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
                <div className="text-gray-300 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About