import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Link } from "react-scroll"; // ✅ Import Link from react-scroll

export default function Home() {
  return (
    <section
      id="home"
      className="relative h-screen bg-fixed bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 px-4 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Hi, I’m <span className="text-pink-400">Gaurav Chavhan</span>
        </h1>
        <h2 className="text-xl md:text-2xl text-gray-200 mb-6">
          Full Stack Developer & UI/UX Designer
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          I craft beautiful, functional digital experiences that bridge the gap
          between design and technology.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          {/* Smooth scroll to Projects */}
          <Link
            to="projects"
            smooth={true}
            duration={600}
            offset={-80}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold shadow-lg hover:scale-105 transition cursor-pointer"
          >
            View My Work
          </Link>

          {/* Smooth scroll to Contact */}
          <Link
            to="contact"
            smooth={true}
            duration={600}
            offset={-80}
            className="px-6 py-3 rounded-full border border-gray-300 text-white font-semibold hover:bg-white/10 transition cursor-pointer"
          >
            Get In Touch
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 text-2xl text-white">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:your.email@example.com"
            className="hover:text-pink-400 transition"
          >
            <FaEnvelope />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
