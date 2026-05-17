import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import SocialBar from "./components/SocialBar";

import Stats from "./components/Stats";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      

      <Navbar />
      <SocialBar />

      <Hero />
      <About />
      <Stats />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;