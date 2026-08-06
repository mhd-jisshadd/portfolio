import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Skills from "./components/Skills";
import ParticleBackground from "./components/Particles";


function App() {

  return (

    <div className="relative">

      <ParticleBackground />

      <Navbar />

      <Hero />

      <About />

      <Projects />

      <Contact />

      <Footer />

      <Skills />

    </div>

  );

}


export default App;