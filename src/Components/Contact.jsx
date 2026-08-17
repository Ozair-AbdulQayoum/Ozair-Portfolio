import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";

import { contactInfo, socialLinks } from "./ContactData";

const EMAIL_ADDRESS = "your-email@example.com";

const initialFormData = {
  name: "",
  email: "",
  message: "",
};

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name.trim()}`,
    );

    const body = encodeURIComponent(
      `Hello Ozair,

My name is ${formData.name.trim()}.

${formData.message.trim()}

You can reply to me at:
${formData.email.trim()}`,
    );

    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="
        relative
        overflow-hidden
        bg-[#0f172a]
        py-24
        sm:py-28
      "
    >
      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-40
          top-1/3
          h-96
          w-96
          rounded-full
          bg-cyan-500/5
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          h-96
          w-96
          rounded-full
          bg-cyan-500/5
          blur-3xl
        "
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* ================= HEADER ================= */}

        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span
            className="
              inline-flex
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-400/10
              px-4
              py-2
              text-sm
              font-medium
              text-cyan-300
            "
          >
            GET IN TOUCH
          </span>

          <h2
            id="contact-heading"
            className="
              mt-5
              text-4xl
              font-bold
              tracking-tight
              text-white
              sm:text-5xl
            "
          >
            Let's build something{" "}
            <span className="text-cyan-400">meaningful</span>
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-base
              leading-8
              text-slate-300
              sm:text-lg
            "
          >
            Have a project, opportunity, or collaboration in mind? Feel free to
            get in touch.
          </p>
        </motion.div>

        {/* ================= MAIN CONTACT AREA ================= */}

        <div
          className="
            grid
            items-start
            gap-8
            lg:grid-cols-[0.85fr_1.15fr]
          "
        >
          {/* ================= LEFT DETAILS ================= */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: -40,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
              rounded-3xl
              border
              border-slate-800
              bg-slate-950
              p-7
              shadow-xl
              shadow-black/10
              sm:p-8
            "
          >
            <p
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.2em]
                text-cyan-400
              "
            >
              Contact Details
            </p>

            <h3
              className="
                mt-3
                text-3xl
                font-bold
                text-white
              "
            >
              Let's connect
            </h3>

            <p
              className="
                mt-4
                text-sm
                leading-7
                text-slate-400
              "
            >
              I am open to frontend opportunities, collaborations, and
              interesting projects where I can learn and contribute.
            </p>

            {/* Contact Information */}

            <div className="mt-8 space-y-4">
              {contactInfo.map(({ id, icon: Icon, title, value, href }) => {
                const content = (
                  <>
                    <div
                      className="
                          flex
                          h-11
                          w-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          bg-cyan-400/10
                          text-lg
                          text-cyan-400
                        "
                    >
                      <Icon aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-400">
                        {title}
                      </p>

                      <p className="mt-1 break-words text-sm font-medium text-white">
                        {value}
                      </p>
                    </div>
                  </>
                );

                if (href) {
                  return (
                    <motion.a
                      key={id}
                      href={href}
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : {
                              x: 4,
                            }
                      }
                      className="
                          flex
                          items-center
                          gap-4
                          rounded-2xl
                          border
                          border-slate-800
                          bg-slate-900/60
                          p-4
                          transition
                          duration-300
                          hover:border-cyan-400/40
                          hover:bg-slate-900
                        "
                    >
                      {content}
                    </motion.a>
                  );
                }

                return (
                  <motion.div
                    key={id}
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : {
                            x: 4,
                          }
                    }
                    className="
                        flex
                        items-center
                        gap-4
                        rounded-2xl
                        border
                        border-slate-800
                        bg-slate-900/60
                        p-4
                        transition
                        duration-300
                        hover:border-cyan-400/40
                      "
                  >
                    {content}
                  </motion.div>
                );
              })}
            </div>

            {/* Social Media */}

            <div className="mt-8 border-t border-slate-800 pt-7">
              <p className="text-sm font-medium text-slate-300">
                Find me online
              </p>

              <div className="mt-4 flex gap-3">
                {socialLinks.map(({ id, name, icon: Icon, href }) => (
                  <motion.a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Ozair's ${name} profile`}
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : {
                            y: -4,
                          }
                    }
                    whileTap={
                      shouldReduceMotion
                        ? {}
                        : {
                            scale: 0.95,
                          }
                    }
                    className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-slate-800
                        bg-slate-900
                        text-lg
                        text-slate-300
                        transition
                        duration-300
                        hover:border-cyan-400
                        hover:text-cyan-400
                      "
                  >
                    <Icon aria-hidden="true" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ================= RIGHT FORM ================= */}

          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: 40,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
              rounded-3xl
              border
              border-slate-800
              bg-slate-950
              p-7
              shadow-xl
              shadow-black/10
              sm:p-8
            "
          >
            <div className="mb-7">
              <p
                className="
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-cyan-400
                "
              >
                Send a message
              </p>

              <h3
                className="
                  mt-3
                  text-2xl
                  font-bold
                  text-white
                  sm:text-3xl
                "
              >
                Tell me about your idea
              </h3>
            </div>

            {/* Name + Email */}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  className={`
                    w-full
                    rounded-xl
                    border
                    bg-slate-900
                    px-4
                    py-3
                    text-sm
                    text-white
                    outline-none
                    transition
                    placeholder:text-slate-500
                    focus:ring-2
                    focus:ring-cyan-400/20
                    ${
                      errors.name
                        ? "border-red-400"
                        : "border-slate-700 focus:border-cyan-400"
                    }
                  `}
                />

                {errors.name && (
                  <p className="mt-2 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  autoComplete="email"
                  className={`
                    w-full
                    rounded-xl
                    border
                    bg-slate-900
                    px-4
                    py-3
                    text-sm
                    text-white
                    outline-none
                    transition
                    placeholder:text-slate-500
                    focus:ring-2
                    focus:ring-cyan-400/20
                    ${
                      errors.email
                        ? "border-red-400"
                        : "border-slate-700 focus:border-cyan-400"
                    }
                  `}
                />

                {errors.email && (
                  <p className="mt-2 text-xs text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Message */}

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className={`
                  w-full
                  resize-none
                  rounded-xl
                  border
                  bg-slate-900
                  px-4
                  py-3
                  text-sm
                  text-white
                  outline-none
                  transition
                  placeholder:text-slate-500
                  focus:ring-2
                  focus:ring-cyan-400/20
                  ${
                    errors.message
                      ? "border-red-400"
                      : "border-slate-700 focus:border-cyan-400"
                  }
                `}
              />

              {errors.message && (
                <p className="mt-2 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {/* Submit */}

            <button
              type="submit"
              className="
                mt-6
                inline-flex
                w-full
                items-center
                justify-center
                gap-3
                rounded-xl
                bg-cyan-500
                px-6
                py-3.5
                text-sm
                font-semibold
                text-slate-950
                shadow-lg
                shadow-cyan-500/20
                transition
                duration-300
                hover:-translate-y-0.5
                hover:bg-cyan-400
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-cyan-400
                focus-visible:ring-offset-2
                focus-visible:ring-offset-slate-950
              "
            >
              Send Message
              <FaPaperPlane aria-hidden="true" />
            </button>

            <p className="mt-3 text-center text-xs text-slate-500">
              This will open your default email application.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
