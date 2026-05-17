import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function SocialBar() {
  return (
    <div className="fixed left-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-5">
      
      <a href="https://github.com/ankalapusandeep" target="_blank" rel="noopener noreferrer">
        <FaGithub className="text-3xl text-white hover:text-cyan-400 transition" />
      </a>

      <a href="https://linkedin.com/in/ankalapusandeep" target="_blank" rel="noopener noreferrer">
        <FaLinkedin className="text-3xl text-white hover:text-cyan-400 transition" />
      </a>

      <a href="https://instagram.com/ankalapusandeep" target="_blank" rel="noopener noreferrer">
        <FaInstagram className="text-3xl text-white hover:text-cyan-400 transition" />
      </a>
    </div>
  );
}

export default SocialBar;