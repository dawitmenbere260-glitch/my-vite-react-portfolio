import React from 'react'
import { ExternalLink, Github } from 'lucide-react'

const Projects = () => {
  const projects = [
   
    {
      title: 'employyemanagement system',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: 'https://d6xcmfyh68wv8.cloudfront.net/learn-content/uploads/2023/11/Employee-Management-System.png',
      technologies: ['HTML', 'CSS', 'PHP', 'JAVASCRIPT'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'ONLINE LEARNING SYSTEM',
      description: 'A responsive weather dashboard that displays current weather conditions and forecasts for multiple cities with beautiful data visualizations.',
      image: 'data:image/jpeg;base64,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',
      technologies: ['HTML', 'CSS', 'JAVASCRIPT', 'PHP'],
      liveUrl: '#',
      githubUrl: '#'
    },
   
    
    
  ]

  return (
    <section id="projects" className="section-padding bg-gray-800">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-700 rounded-xl shadow-lg overflow-hidden hover:shadow-xl hover:bg-gray-600 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-blue-600 text-blue-100 px-2 py-1 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href={project.liveUrl}
                    className="flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-200"
                  >
                    <ExternalLink size={16} className="mr-1" />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex items-center text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    <Github size={16} className="mr-1" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects