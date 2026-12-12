import Typewriter from './Typewriter'

const roles = ['Full-Stack Developer', 'React Developer', 'Spring Boot & Django Developer', 'IT Tutor']

function Hero() {
  const skills = ['React', 'TypeScript', 'Spring Boot', 'Django', 'Java', 'Python']

  return (
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-blue-400 font-medium mb-2">Hello, I'm</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Keith Douglas Kirabo
          </h1>
          <p className="mt-4 text-xl text-blue-300 font-mono h-8">
            <Typewriter words={roles} />
          </p>
          <p className="mt-6 text-gray-400 max-w-lg">
            Software Engineering undergraduate building end-to-end web
            applications and RESTful APIs. I turn complex workflows into
            clean, reliable software using React, TypeScript, Spring Boot,
            and Django.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-sm rounded-full bg-gray-800 text-blue-300 border border-gray-700"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border border-gray-600 hover:border-blue-400 text-gray-200 font-medium transition-colors"
            >
              Contact me
            </a>
            <a
              href="/Keith-Kirabo-CV.pdf"
              download
              className="px-6 py-3 rounded-lg border border-gray-600 hover:border-blue-400 text-gray-200 font-medium transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.35)] bg-gray-800 flex items-center justify-center">
            <span className="text-5xl font-bold text-gray-500">KDK</span>
            <img
              src="/profile.jpg"
              alt="Keith Douglas Kirabo"
              className="absolute inset-0 w-full h-full object-cover object-top"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
