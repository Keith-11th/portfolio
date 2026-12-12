import TerminalWindow from './TerminalWindow'

function About() {
  const facts = [
    { label: 'Role', value: 'Full-Stack Developer' },
    { label: 'Education', value: 'BSc Software Engineering, Victoria University' },
    { label: 'Also', value: 'IT Tutor at Edhen School Christian' },
    { label: 'Location', value: 'Uganda' },
  ]

  return (
    <section id="about" className="py-24 bg-gray-950/60">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          About <span className="text-blue-500">Me</span>
        </h2>
        <div className="mt-2 h-1 w-16 bg-blue-500 rounded"></div>

        <div className="mt-12 grid md:grid-cols-2 gap-12">
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              I'm Keith Douglas Kirabo, a Software Engineering undergraduate
              who builds end-to-end web applications and RESTful APIs, from
              the database and backend logic to the screens people use.
            </p>
            <p>
              I'm studying for a Bachelor of Science in Software Engineering
              at Victoria University in Kampala. I turn complex workflows into
              clean, reliable software using React, TypeScript, Spring Boot
              and Django.
            </p>
            <p>
              I also work as an IT tutor at Edhen School Christian, teaching
              Python, Scratch and Micro:bit to Grade 7 and 8 learners. Teaching
              has taught me to explain complex ideas clearly, and I bring that
              same clarity to my code.
            </p>
          </div>

          <TerminalWindow title="keith@portfolio: ~/about">
            <p className="text-green-400 text-sm font-mono mb-4">$ cat quick-facts.txt</p>
            <dl className="space-y-4">
              {facts.map((fact) => (
                <div key={fact.label} className="flex gap-4">
                  <dt className="w-24 shrink-0 text-blue-400 font-medium">
                    {fact.label}
                  </dt>
                  <dd className="text-gray-300">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </TerminalWindow>
        </div>
      </div>
    </section>
  )
}

export default About
