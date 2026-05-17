import { motion } from "framer-motion";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menu, setMenu] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          SANDEEP
        </h1>

        {/* Desktop */}
        <ul className="hidden md:flex gap-8 text-gray-300">

          <li>
            <a href="#home" className="hover:text-cyan-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-cyan-400 transition">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menu && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg px-6 py-8">
          <ul className="flex flex-col gap-6 text-lg">

            <li>
              <a href="#home" onClick={() => setMenu(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#about" onClick={() => setMenu(false)}>
                About
              </a>
            </li>

            <li>
              <a href="#skills" onClick={() => setMenu(false)}>
                Skills
              </a>
            </li>

            <li>
              <a href="#projects" onClick={() => setMenu(false)}>
                Projects
              </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setMenu(false)}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.nav>
  );
}

export default Navbar;