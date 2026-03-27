'use client';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <section className="h-screen flex flex-col justify-center items-center bg-[#b6ccfe] text-black">
      <h1 className="text-6xl font-bold">Hloniphile Khoza</h1>

      <p className="mt-4 text-xl">
        Clinical Associate • Fullstack Developer
      </p>

      <button
        onClick={() => scrollTo('about')}
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded"
      >
        Learn More
      </button>
    </section>
  );
}