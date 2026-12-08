function Projects() {
  const projects = [
    {
      title: 'Field Attendance & Internship Management System',
      status: 'In Progress',
      summary:
        'A full-stack web platform built to replace manual paper logbooks with GPS-verified student clock-ins, supervisor approvals, and digital internship tracking.',
      built:
        'Engineered a responsive single-page frontend in React, TypeScript, and Tailwind CSS paired with a Django REST Framework backend and relational database schema to manage role-based access, attendance logs, and geolocation validation.',
      stack: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Vite',
        'Django REST Framework',
        'MySQL / PostgreSQL',
      ],
      demo: 'https://field-attendance-system.pages.dev/',
      github: 'https://github.com/Keith-11th/Field-attendance-system',
      githubLabel: 'GitHub',
    },
    {
      title: 'Exam Results Analyzer',
      status: null,
      summary:
        'A full-stack web app that helps class teachers turn raw exam marks into rankings, grades, class insights, and learner comments.',
      built:
        'Built a React frontend and a Java Spring Boot REST API with teacher accounts and PostgreSQL storage, plus a Python script that analyses results and writes learner comments. Deployed with Cloudflare Pages, Render, and Neon.',
      stack: ['React', 'Java', 'Spring Boot', 'Python', 'PostgreSQL', 'Docker'],
      demo: 'https://exam-results-analyzer.pages.dev/',
      github: 'https://github.com/Keith-11th/Exam-Results-Analyzer',
      githubLabel: 'GitHub',
    },
  ]

  return (
    <section id="projects" className="py-24 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Featured <span className="text-blue-500">Projects</span>
        </h2>
        <div className="mt-2 h-1 w-16 bg-blue-500 rounded"></div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col bg-gray-950 border border-gray-800 hover:border-blue-500 transition-colors rounded-xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>
                {project.status && (
                  <span className="shrink-0 px-3 py-1 text-xs font-medium rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/30">
                    {project.status}
                  </span>
                )}
              </div>

              <p className="mt-4 text-gray-300">{project.summary}</p>

              <h4 className="mt-4 text-sm font-semibold text-blue-400">
                What I built
              </h4>
              <p className="mt-1 text-gray-400 text-sm leading-relaxed">
                {project.built}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs rounded-full bg-gray-800 text-blue-300 border border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6 flex gap-4">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
                  >
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2 rounded-lg border border-gray-600 hover:border-blue-400 text-gray-200 text-sm font-medium transition-colors"
                  >
                    {project.githubLabel}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
