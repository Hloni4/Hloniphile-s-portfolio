'use client';

export default function Navbar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <nav className="fixed top-0 w-full bbg-[#00072d] text-black px-8 py-4 flex justify-between z-50">
      <h1 className="font-bold text-xl">Hloniphile Khoza</h1>

      <div className="flex gap-6 font-bold">
        <button onClick={() => scrollTo('about')}>About</button>
        <button onClick={() => scrollTo('projects')}>Projects</button>
        <button onClick={() => scrollTo('contact')}>Contact</button>
      </div>
    </nav>
  );
}