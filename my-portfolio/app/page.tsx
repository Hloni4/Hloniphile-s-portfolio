import Navbar from '../app/components/navbar';
import Hero from '../app/components/hero';
import About from '../app/components/about';
import Projects from '../app/components/projects';
import Contact from '../app/components/contact';


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Projects /> 
      <Contact />
     
    </main>
  );
}
