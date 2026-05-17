import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_79072pb",
        "template_qocgbpf",
        form.current,
        "40yZeRBtJNJtJvhIb"
      )
      .then(
        () => {
          setLoading(false);
          alert("Message Sent Successfully!");
          form.current.reset();
        },
        (error) => {
          setLoading(false);
          alert("Failed to send message.");
          console.log(error.text);
        }
      );
  };

  return (
    <section
      id="contact"
      data-aos="fade-up"
      className="min-h-screen bg-black px-6 py-24 flex items-center justify-center"
    >
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Contact Me
          </h2>

          <p className="text-gray-400 mt-6 leading-8">
            Have a project idea or collaboration opportunity?
            Let’s build something amazing together.
          </p>

          <div className="flex gap-6 mt-10 text-4xl">
            <a
              href="https://github.com/ankalapusandeep"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub className="hover:text-cyan-400 transition cursor-pointer" />
            </a>

            <a
              href="https://linkedin.com/in/ankalapusandeep"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin className="hover:text-cyan-400 transition cursor-pointer" />
            </a>

            <a
              href="https://instagram.com/ankalapusandeep"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram className="hover:text-cyan-400 transition cursor-pointer" />
            </a>
          </div>
        </motion.div>

        {/* Right */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl"
        >
          <div className="mb-6">
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className="w-full bg-transparent border border-gray-600 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
            />
          </div>

          <div className="mb-6">
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              className="w-full bg-transparent border border-gray-600 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
            />
          </div>

          <div className="mb-6">
            <textarea
              rows="5"
              name="message"
              placeholder="Your Message"
              required
              className="w-full bg-transparent border border-gray-600 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-cyan-500 text-black font-bold hover:scale-105 transition disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;