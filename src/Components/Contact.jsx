import React from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa";

export default function Contact() {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      text: "ozair@example.com",
    },
    {
      icon: <FaPhone />,
      title: "Phone",
      text: "+93 XXX XXX XXX",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      text: "Afghanistan",
    },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      link: "#",
    },
    {
      icon: <FaLinkedin />,
      link: "#",
    },
    {
      icon: <FaFacebook />,
      link: "#",
    },
  ];

  return (
    <section
      id="contact"
      className="
      min-h-screen
      bg-[#0F172A]
      py-24
      overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: -40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{
            once: true,
          }}
          className="
          text-center
          mb-16
          "
        >
          <span
            className="
            px-4 py-2
            rounded-full
            bg-cyan-400/10
            border border-cyan-400/20
            text-cyan-400
            text-sm
            "
          >
            CONTACT
          </span>

          <h2
            className="
            mt-5
            text-4xl
            md:text-5xl
            font-bold
            text-white
            "
          >
            Let's Build Something <span className="text-cyan-400">Amazing</span>
          </h2>

          <p
            className="
            mt-4
            text-slate-300
            max-w-2xl
            mx-auto
            "
          >
            Have a project idea or want to work together? Feel free to contact
            me.
          </p>
        </motion.div>

        <div
          className="
          grid
          md:grid-cols-2
          gap-10
          "
        >
          {/* LEFT SIDE */}

          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
          >
            <div
              className="
              inline-flex
              items-center
              gap-2
              px-4
              py-2
              rounded-full
              bg-green-400/10
              border border-green-400/20
              text-green-400
              text-sm
              mb-8
              "
            >
              <span
                className="
                w-2
                h-2
                bg-green-400
                rounded-full
                animate-pulse
                "
              />
              Available For Projects
            </div>

            <h3
              className="
              text-3xl
              font-bold
              text-white
              "
            >
              Let's Work Together 👋
            </h3>

            <p
              className="
              mt-4
              text-slate-400
              leading-relaxed
              "
            >
              I'm always interested in new opportunities, creative ideas, and
              exciting projects.
            </p>

            <div
              className="
              mt-8
              space-y-4
              "
            >
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    x: 10,
                  }}
                  className="
                  flex
                  items-center
                  gap-4
                  bg-[#020617]
                  border border-slate-700
                  rounded-xl
                  p-4
                  hover:border-cyan-400
                  transition
                  "
                >
                  <div
                    className="
                    text-cyan-400
                    text-xl
                    "
                  >
                    {item.icon}
                  </div>

                  <div>
                    <h4
                      className="
                      text-white
                      font-semibold
                      "
                    >
                      {item.title}
                    </h4>

                    <p
                      className="
                      text-slate-400
                      text-sm
                      "
                    >
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social */}

            <div className="flex gap-4 mt-8">
              {socialLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  className="
                  w-12
                  h-12
                  rounded-full
                  bg-[#020617]
                  border border-slate-700
                  flex
                  items-center
                  justify-center
                  text-white
                  text-xl
                  hover:text-cyan-400
                  hover:border-cyan-400
                  transition
                  "
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT FORM */}

          <motion.form
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
            className="
            bg-[#020617]
            border border-slate-700
            rounded-3xl
            p-8
            "
          >
            <input
              type="text"
              placeholder="Your Name"
              className="
              w-full
              bg-[#0F172A]
              border border-slate-700
              rounded-xl
              px-5
              py-3
              text-white
              outline-none
              focus:border-cyan-400
              mb-5
              "
            />

            <input
              type="email"
              placeholder="Your Email"
              className="
              w-full
              bg-[#0F172A]
              border border-slate-700
              rounded-xl
              px-5
              py-3
              text-white
              outline-none
              focus:border-cyan-400
              mb-5
              "
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="
              w-full
              bg-[#0F172A]
              border border-slate-700
              rounded-xl
              px-5
              py-3
              text-white
              outline-none
              focus:border-cyan-400
              mb-5
              "
            />

            <button
              className="
              w-full
              py-3
              rounded-xl
              bg-cyan-500
              text-white
              font-semibold
              hover:bg-cyan-400
              hover:shadow-lg
              hover:shadow-cyan-500/30
              transition
              "
            >
              Send Message →
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
