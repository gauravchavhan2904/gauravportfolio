import { motion } from "framer-motion";

const Navbar = () => {
  const links = ["Home", "About", "Projects", "Skills", "Contact"];

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full backdrop-blur-lg bg-gray-900/80 text-white shadow-lg z-50 border-b border-gray-700"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        {/* Logo / Heading */}
        <motion.h1
          className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Gaurav’s Portfolio
        </motion.h1>

        {/* Navigation Links */}
        <ul className="flex gap-8">
          {links.map((link, index) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <a
                href={`#${link.toLowerCase()}`}
                className="relative text-lg font-medium hover:text-cyan-400 transition-colors duration-300 group"
              >
                {link}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
