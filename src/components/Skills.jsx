import { motion } from "framer-motion";

export default function Skills() {
  const frontend = [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 95 },
    { name: "Tailwind CSS", level: 90 },
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
  ];

  const backend = [
    { name: "Node.js", level: 85 },
    { name: "Python", level: 90 },
    { name: "Flask", level: 80 },
    { name: "MongoDB", level: 80 },
    { name: "REST APIs", level: 90 },
  ];

  const tools = [
    { name: "Git", level: 90 },
    { name: "GitHub", level: 85 },
    { name: "Machine Learning", level: 85 },
    { name: "Data Analysis", level: 80 },
    { name: "AI / TensorFlow", level: 75 },
  ];

  const renderBars = (skills) =>
    skills.map((skill, index) => (
      <div key={index} className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>{skill.name}</span>
          <span>{skill.level}%</span>
        </div>
        <div className="w-full bg-gray-800 h-2 rounded-full">
          <motion.div
            className="bg-purple-500 h-2 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          />
        </div>
      </div>
    ));

  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white px-6 py-20"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Technical <span className="text-purple-400">Skills</span>
      </h2>
      <p className="text-gray-400 text-center mb-12">
        Here are the technologies and tools I work with to bring ideas to life.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* Frontend */}
        <motion.div
          className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-purple-500/40 transition"
          whileHover={{ scale: 1.03 }}
        >
          <h3 className="text-xl font-semibold text-purple-400 mb-6 text-center">
            Frontend
          </h3>
          {renderBars(frontend)}
        </motion.div>

        {/* Backend */}
        <motion.div
          className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-purple-500/40 transition"
          whileHover={{ scale: 1.03 }}
        >
          <h3 className="text-xl font-semibold text-purple-400 mb-6 text-center">
            Backend
          </h3>
          {renderBars(backend)}
        </motion.div>

        {/* Tools & Others */}
        <motion.div
          className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:border-purple-500/40 transition"
          whileHover={{ scale: 1.03 }}
        >
          <h3 className="text-xl font-semibold text-purple-400 mb-6 text-center">
            Tools & Others
          </h3>
          {renderBars(tools)}
        </motion.div>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap justify-center mt-12 gap-3">
        {[
          "React",
          "Node.js",
          "Python",
          "MongoDB",
          "Flask",
          "Tailwind CSS",
          "Machine Learning",
          "Git",
          "GitHub",
          "AI",
        ].map((tech, index) => (
          <span
            key={index}
            className="bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm hover:bg-purple-600 hover:text-white transition"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}
