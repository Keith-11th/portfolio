function Contact() {
  const contacts = [
    {
      label: 'Email',
      value: 'keithdouglaskirabo@gmail.com',
      href: 'mailto:keithdouglaskirabo@gmail.com',
    },
    {
      label: 'Phone',
      value: '+256 788 628 145',
      href: 'tel:+256788628145',
    },
    {
      label: 'WhatsApp',
      value: 'Message me on WhatsApp',
      href: 'https://wa.me/256788628145',
    },
    {
      label: 'GitHub',
      value: 'github.com/Keith-11th',
      href: 'https://github.com/Keith-11th',
    },
  ]

  return (
    <section id="contact" className="py-24 bg-gray-950/60 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Get In <span className="text-blue-500">Touch</span>
        </h2>
        <div className="mt-2 h-1 w-16 bg-blue-500 rounded"></div>

        <p className="mt-6 text-gray-400 max-w-2xl">
          I'm open to internships, junior developer roles and collaboration on
          web projects. Reach out and I'll get back to you.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 gap-6">
          {contacts.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="block bg-gray-900 border border-gray-800 hover:border-blue-500 transition-colors rounded-xl p-6"
            >
              <p className="text-sm font-medium text-blue-400">{item.label}</p>
              <p className="mt-1 text-lg text-white break-words">{item.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact