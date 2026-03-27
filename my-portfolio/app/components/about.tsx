export default function About() {
  return (
    <section
      id="about"
      className="h-screen flex flex-col justify-center items-center bg-[#ccdbfd] text-black"
    >
      <h2 className="text-4xl font-bold">About Me</h2>

      <img
        src="/adobe Express - file.png"
        alt="Profile"
        className="w-70 h-70 rounded-full mt-6 object-cover"
      />

      <p className="max-w-2xl text-center mt-6 leading-8">
       I am Hloniphile Khoza, a qualified Clinical Associate, passionate about improving lives through both healthcare and technology. My clinical training has equipped me with strong problem-solving abilities, attention to detail, and the ability to work effectively in high-pressure environments while delivering patient-centered care.

       Currently, I am expanding my skill set through a Fullstack Development Learnership, where I am building practical experience in modern web technologies and software development. This journey has allowed me to develop applications that solve real-world problems while strengthening my ability to think analytically and design efficient digital solutions.
      </p>

      <a
        href="/my-cv-portfolio.pdf"
        target="_blank"
        className="mt-6 bg-black text-white px-6 py-3 rounded"
      >
        View Resume
      </a>
    </section>
  );
}