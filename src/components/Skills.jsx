import React from 'react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        
        { name: 'JavaScript', level: 90 },
        { name: 'HTML', level: 85 },
        { name: ' CSS', level: 90 },
        
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'PHP', level: 85 },
        { name: 'MYSQL', level: 80 },
        { name: 'React', level: 55 },
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Gitbash', level: 50 },
        { name: 'vs code', level: 90 },
        { name: 'photoshop', level: 65 },
      ]
    }
  ]

  return (
    <section id="skills" className="section-padding bg-gray-900">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-700 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-gray-400 text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills