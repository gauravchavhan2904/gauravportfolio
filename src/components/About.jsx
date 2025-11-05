import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen text-white px-6 md:px-20 lg:px-40 py-20 bg-gradient-to-b from-gray-950 to-black relative">
      {/* Overlay for consistency with contact page look */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              Me
            </span>
          </h2>
          <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto">
            I'm a developer who loves building impactful web applications,
            exploring new technologies, and crafting clean, efficient code.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Left: Journey */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold mb-6">My Journey</h3>
            <p className="text-gray-300 leading-relaxed mb-6 text-base">
              With years of experience in full-stack development, I’ve worked on
              various projects that honed my ability to build end-to-end web
              solutions. I focus on performance, scalability, and user-centric
              design.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8 text-base">
              Outside of coding, I enjoy experimenting with new frameworks,
              sharing knowledge, and collaborating with teams on creative ideas.
            </p>

            {/* Skills Chips */}
            <div className="flex flex-wrap gap-3">
              {["React", "TypeScript", "Node.js", "Python", "AWS", "MongoDB"].map(
                (skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full text-sm text-gray-200 
                     border border-gray-700 transition-all duration-500 
                     hover:border-gray-300 hover:ring-2 hover:ring-gray-300 hover:ring-offset-2 hover:ring-offset-transparent"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right: Profile with Glow */}
          <motion.div
            className="flex justify-center relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Glow effect */}
            <div className="absolute top-10 bottom-0 right-15 w-[16rem] bg-gradient-to-r from-white to-gray-100 rounded-full blur-3xl opacity-40"></div>

            {/* Profile Image */}
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.4 }}
              className="relative w-[22rem] h-[25rem] rounded-2xl overflow-hidden shadow-2xl border border-gray-700 bg-transparent"
            >
              <img
                src="/profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Skills Cards Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mt-24">
          {[
            {
              title: "Full Stack Development",
              desc: "Building scalable apps with modern technologies.",
              icon: "fas fa-code",
            },
            {
              title: "UI/UX Design",
              desc: "Designing user-friendly and elegant interfaces.",
              icon: "fas fa-paint-brush",
            },
            {
              title: "Performance Optimization",
              desc: "Improving app speed and responsiveness.",
              icon: "fas fa-rocket",
            },
            {
              title: "Team Collaboration",
              desc: "Working efficiently with diverse teams.",
              icon: "fas fa-users",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-md p-8 
                         hover:shadow-[2px_20px_60px_-15px_rgba(255,255,255,0.3)]"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-pink-400 text-4xl mb-6">
                <i className={item.icon}></i>
              </div>
              <h4 className="font-semibold text-xl mb-3">{item.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
