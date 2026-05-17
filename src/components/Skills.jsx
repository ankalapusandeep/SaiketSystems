import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
} from "react-icons/fa";

const skills = [
  {
    icon: <FaReact />,
    title: "React",
  },
  {
    icon: <FaHtml5 />,
    title: "HTML5",
  },
  {
    icon: <FaCss3Alt />,
    title: "CSS3",
  },
  {
    icon: <FaJs />,
    title: "JavaScript",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      data-aos="fade-up"
      className="min-h-screen bg-black px-6 py-24"
    >
      <div className="text-center mb-20">
        <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          My Skills
        </h2>

        <p className="text-gray-400 mt-4">
          Technologies I work with
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.08,
              rotateY: 10,
            }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-10 flex flex-col items-center justify-center shadow-lg hover:shadow-cyan-500/20"
          >
            <div className="text-6xl text-cyan-400 mb-6">
              {skill.icon}
            </div>

            <h3 className="text-2xl font-semibold text-white">
              {skill.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;