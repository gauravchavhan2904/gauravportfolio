import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const contactData = { name, email, message };

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });

      const data = await res.json();
      if (data.success) {
        alert("✅ Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        alert("❌ Something went wrong!");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Server error!");
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white px-6 py-20"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Get In <span className="text-purple-400">Touch</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? I’d love to hear from you.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Left - Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-semibold mb-6 text-purple-400">Send a Message</h3>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-gray-800 w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-800 w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <textarea
            placeholder="Your message..."
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="bg-gray-800 w-full px-4 py-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 transition rounded-lg font-semibold"
          >
            Send Message
          </button>
        </motion.form>

        {/* Right - Contact Info */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h3 className="text-xl font-semibold mb-3 text-purple-400">Let’s Connect</h3>
            <p className="text-gray-400 mb-6">
              I’m always open to discussing new opportunities, creative projects,
              or just having a chat about technology and design.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-lg border border-gray-800">
                <FaEnvelope className="text-purple-400 text-xl" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-gray-400">your.email@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-lg border border-gray-800">
                <FaPhoneAlt className="text-purple-400 text-xl" />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-gray-400">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-lg border border-gray-800">
                <FaMapMarkerAlt className="text-purple-400 text-xl" />
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-gray-400">Nagpur, India</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
