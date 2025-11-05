import { motion } from "framer-motion";

const projects = [
  {
    title: "Mridgun (Sustainable Fertilizer System)",
    description:
      "AI-driven fertilizer recommendation platform that integrates IoT sensors, soil data, and weather insights for sustainable agriculture.",
    tech: ["Python", "Flask", "IoT", "ML"],
    link: "#",
  },
  {
    title: "WhatsApp Chat Analyzer",
    description:
      "A web-based analyzer that visualizes user behavior, sentiment trends, and activity insights from exported WhatsApp chats.",
    tech: ["Python", "Pandas", "Matplotlib"],
    link: "#",
  },
  {
    title: "Movie Recommender System",
    description:
      "Content-based recommendation engine that suggests movies using cosine similarity and NLP-based feature extraction.",
    tech: ["Python", "Streamlit", "Scikit-learn"],
    link: "#",
  },
  {
    title: "Sentiment Analysis",
    description:
      "Tweets analysis using NLP and deep learning models for real-time sentiment insights.",
    tech: ["Python", "BERT", "LSTM", "Flask"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-black text-white 
                 flex flex-col items-center justify-center px-6 py-24"
    >
      {/* Gradient Animated Heading */}
      <motion.h2
        className="text-5xl md:text-6xl font-extrabold text-center mb-12 
                   bg-gradient-to-r from-gray-100 via-gray-400 to-gray-200 
                   bg-clip-text text-transparent animate-gradient relative -top-20"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Projects
      </motion.h2>

      {/* Grid Layout - 4 Cards per Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center w-full max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-sm rounded-2xl shadow-lg p-8 
                       border border-gray-700 transition-all duration-500 
                       hover:shadow-[0_0_35px_2px_rgba(255,255,255,0.15)] 
                       hover:border-gray-400 w-[18rem] h-[22rem] flex flex-col justify-between"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.07 }}
          >
            <div>
              <h3 className="text-xl font-semibold text-gray-100">
                {project.title}
              </h3>
              <p className="mt-3 text-gray-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-gray-700/40 text-gray-200 text-sm rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.link}
              className="mt-6 inline-block text-gray-300 hover:text-white hover:underline transition"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>

      {/* Gradient Animation Keyframes */}
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background-size: 200% 200%;
            animation: gradientShift 5s ease infinite;
          }
        `}
      </style>
    </section>
  );
}
