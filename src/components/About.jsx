import { motion } from "framer-motion";
import myphoto from "../assets/myphoto.jpg";
function About() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-24 bg-[#0b1120]">
      
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="max-w-5xl grid md:grid-cols-2 gap-12 items-center"
      >
        
        <div data-aos="fade-right" className="flex justify-center">
  <img
    src={myphoto}
    alt="Sandeep"
    className="rounded-3xl shadow-2xl w-full max-w-sm object-cover border border-cyan-500/20"
  />
</div>

        <div data-aos="fade-left">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>

          <p className="text-gray-300 leading-9 text-xl max-w-xl">
            I am a passionate Full Stack Developer specializing in
            React.js, modern UI/UX design, animations, and responsive
            web applications. I love building premium digital experiences
            with smooth interactions and beautiful designs.
          </p>

          <a
  href="/resume.pdf"
  download
  className="inline-block mt-8 px-6 py-3 bg-cyan-500 rounded-full text-black font-bold hover:scale-105 transition"
>
  Download Resume
</a>
        </div>
      </motion.div>
    </section>
  );
}

export default About;