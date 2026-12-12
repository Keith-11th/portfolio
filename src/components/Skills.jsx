function Skills() {
  const groups = [
    {
      title: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite'],
    },
    {
      title: 'Backend',
      items: ['Java', 'Spring Boot', 'Python', 'Django', 'Django REST Framework'],
    },
    {
      title: 'Databases',
      items: ['MySQL', 'PostgreSQL'],
    },
    {
      title: 'Tools & Practices',
      items: ['Git', 'GitHub', 'Maven', 'REST APIs'],
    },
  ]

  return (
    <section id="skills" className="py-24 bg-gray-950/60 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          My <span className="text-blue-500">Skills</span>
        </h2>
        <div className="mt-2 h-1 w-16 bg-blue-500 rounded"></div>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {groups.map((group) => (
            <div
              key={group.title}
              className="bg-gray-900 border border-gray-800 hover:border-blue-500 transition-colors rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-sm rounded-full bg-gray-800 text-blue-300 border border-gray-700"
                  >
                    {item}
                  </span>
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