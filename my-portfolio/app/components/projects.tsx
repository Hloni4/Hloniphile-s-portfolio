export default function Projects() {
  const projects = [
    {
      title: "Simple Calculator",
      description: "A basic calculator web app built with HTML, CSS, and JavaScript." +
                    "It supports addition, subtraction, multiplication, and division.",
      tech: "HTML, CSS, JavaScript",
      liveLink: "https://hloni4.github.io/first-repo/",
    },
    {
      title: "Banking App",
      description: "A modern banking dashboard built with Angular.",
      tech: "Angular, TypeScript, NgRx",
      liveLink: "https://your-live-link.com",
    }
  ];

  return (
    <section className="min-h-screen bg-[#b6ccfe] text-black p-10">
      <h2 className="text-4xl font-bold text-center mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-[#d7e3fc] text-black rounded-xl p-6 shadow-lg">
            <h3 className="text-2xl font-bold">{project.title}</h3>
            <p className="mt-3">{project.description}</p>
            <p className="mt-2 font-semibold">{project.tech}</p>

            <div className="mt-4 flex gap-4">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                View App
              </a>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}