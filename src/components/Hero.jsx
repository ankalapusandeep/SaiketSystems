import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-black overflow-hidden px-6"
    >
      {/* Glow Effects */}
      <div className="absolute w-72 h-72 bg-cyan-500 rounded-full blur-[120px] opacity-20 top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full blur-[120px] opacity-20 bottom-10 right-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center"
      >
        <p className="text-cyan-400 font-semibold tracking-[0.3em] mb-4">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          SANDEEP
        </h1>

        <p className="mt-6 text-2xl text-cyan-300 font-semibold">
          <Typewriter
            words={[
              "Full Stack Developer",
              "React Developer",
              "Frontend Designer",
              "UI/UX Creator",
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </p>

        <p className="mt-6 max-w-2xl mx-auto text-slate-300 text-lg leading-relaxed">
          I build modern, responsive and user-friendly web applications using
          React, Tailwind CSS, Node.js and MongoDB.
        </p>

        <div className="flex gap-5 justify-center mt-10 flex-wrap">
          <a href="#projects">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/40"
            >
              View Projects
            </motion.button>
          </a>

          <a href="#contact">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
              Hire Me
            </motion.button>
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;