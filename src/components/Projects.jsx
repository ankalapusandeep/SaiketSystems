import { motion } from "framer-motion";

import ecommerce from "../assets/ecommerce.jpg";
import trading from "../assets/trading.jpg";
import portfolio from "../assets/portfolio.jpg";

const projects = [
  {
    title: "E-Commerce Website",
    desc: "Modern shopping platform with animations and responsive UI.",
    image: ecommerce,
    link: "https://github.com/ankalapusandeep/Hayam-Mart",
  },

  {
    title: "Trading Dashboard",
    desc: "Interactive trading mentor platform with live charts.",
    image: trading,
    link: "https://github.com/ankalapusandeep/Trading",
  },

  {
    title: "Portfolio Website",
    desc: "Premium animated developer portfolio website.",
    image: portfolio,
    link: "https://github.com/ankalapusandeep/Portfolio",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      data-aos="fade-up"
      className="min-h-screen bg-[#0b1120] px-6 py-24"
    >
      <div className="text-center mb-20">
        <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Projects
        </h2>

        <p className="text-gray-400 mt-4">
          Some of my recent work
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -15,
              scale: 1.03,
            }}
            transition={{ duration: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-lg shadow-xl hover:shadow-cyan-500/20"
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7">
                {project.desc}
              </p>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                <button className="mt-6 px-5 py-2 rounded-full bg-cyan-500 text-black font-bold hover:scale-105 transition duration-300">
                  View Project
                </button>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;