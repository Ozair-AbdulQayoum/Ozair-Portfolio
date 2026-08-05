import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

const EMAIL_ADDRESS = "your-email@example.com";

const contactDetails = [
  {
    icon: FaEnvelope,
    title: "Email",
    text: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
  },
  {
    icon: FaMapMarkerAlt,
    title: "Location",
    text: "Afghanistan",
  },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/Ozair-AbdulQayoum",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/your-linkedin-username",
  },
];

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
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
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Your message should contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const emailSubject = encodeURIComponent(formData.subject.trim());

    const emailBody = encodeURIComponent(
      `Hello Ozair,

My name is ${formData.name.trim()}.

${formData.message.trim()}

You can reply to me at:
${formData.email.trim()}`,
    );

    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#0f172a] py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="
          absolute
          bottom-0
          right-0
          h-96
          w-96
          translate-x-1/3
          translate-y-1/3
          rounded-full
          bg-cyan-500/5
          blur-3xl
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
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
            ease: "easeOut",
          }}
          className="mx-auto mb-16 max-w-3xl text-center"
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
            Get in touch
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
            Let’s build something
            <span className="text-cyan-400"> meaningful</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I am open to frontend opportunities, collaborations, and projects
            where I can contribute, learn, and create useful web experiences.
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          {/* Contact information */}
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
              ease: "easeOut",
            }}
          >
            <div
              className="
                rounded-3xl
                border
                border-slate-800
                bg-slate-950
                p-7
                shadow-2xl
                shadow-black/20
                sm:p-8
              "
            >
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-emerald-400/20
                  bg-emerald-400/10
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-emerald-300
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    h-2
                    w-2
                    rounded-full
                    bg-emerald-400
                    motion-safe:animate-pulse
                  "
                />
                Open to opportunities
              </div>

              <h3 className="mt-7 text-3xl font-bold text-white">
                Have a project or opportunity?
              </h3>

              <p className="mt-4 leading-8 text-slate-400">
                Send me a message with a few details about your idea,
                opportunity, or collaboration. I will be happy to learn more
                about it.
              </p>

              <div className="mt-8 space-y-4">
                {contactDetails.map(
                  ({ icon: Icon, title, text, href }, index) => {
                    const content = (
                      <>
                        <div
                          className="
                            flex
                            h-12
                            w-12
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            border
                            border-cyan-400/20
                            bg-cyan-400/10
                            text-xl
                            text-cyan-400
                          "
                        >
                          <Icon aria-hidden="true" />
                        </div>

                        <div className="min-w-0">
                          <p className="font-semibold text-white">{title}</p>

                          <p className="mt-1 break-words text-sm text-slate-400">
                            {text}
                          </p>
                        </div>
                      </>
                    );

                    if (href) {
                      return (
                        <motion.a
                          key={title}
                          href={href}
                          whileHover={shouldReduceMotion ? {} : { x: 5 }}
                          transition={{ duration: 0.2 }}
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
                            hover:border-cyan-400/50
                            focus:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-cyan-400
                          "
                        >
                          {content}
                        </motion.a>
                      );
                    }

                    return (
                      <motion.div
                        key={title}
                        whileHover={shouldReduceMotion ? {} : { x: 5 }}
                        transition={{ duration: 0.2 }}
                        className="
                          flex
                          items-center
                          gap-4
                          rounded-2xl
                          border
                          border-slate-800
                          bg-slate-900/60
                          p-4
                        "
                      >
                        {content}
                      </motion.div>
                    );
                  },
                )}
              </div>

              <div className="mt-8">
                <p className="text-sm font-medium text-slate-300">
                  Find me online
                </p>

                <div className="mt-4 flex gap-3">
                  {socialLinks.map(({ name, icon: Icon, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit Ozair's ${name} profile`}
                      className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-slate-800
                        bg-slate-900
                        text-xl
                        text-slate-300
                        transition
                        duration-300
                        hover:-translate-y-1
                        hover:border-cyan-400
                        hover:text-cyan-400
                        focus:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-cyan-400
                      "
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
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
              amount: 0.15,
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="
              rounded-3xl
              border
              border-slate-800
              bg-slate-950
              p-7
              shadow-2xl
              shadow-black/20
              sm:p-8
            "
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Your name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  placeholder="Enter your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`
                    w-full
                    rounded-xl
                    border
                    bg-slate-900
                    px-4
                    py-3.5
                    text-white
                    outline-none
                    transition
                    placeholder:text-slate-500
                    focus:ring-2
                    focus:ring-cyan-400/20
                    ${
                      errors.name
                        ? "border-red-400 focus:border-red-400"
                        : "border-slate-700 focus:border-cyan-400"
                    }
                  `}
                />

                {errors.name && (
                  <p
                    id="name-error"
                    className="mt-2 text-sm text-red-400"
                    role="alert"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Your email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`
                    w-full
                    rounded-xl
                    border
                    bg-slate-900
                    px-4
                    py-3.5
                    text-white
                    outline-none
                    transition
                    placeholder:text-slate-500
                    focus:ring-2
                    focus:ring-cyan-400/20
                    ${
                      errors.email
                        ? "border-red-400 focus:border-red-400"
                        : "border-slate-700 focus:border-cyan-400"
                    }
                  `}
                />

                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-2 text-sm text-red-400"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Subject
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project, opportunity, or collaboration"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                className={`
                  w-full
                  rounded-xl
                  border
                  bg-slate-900
                  px-4
                  py-3.5
                  text-white
                  outline-none
                  transition
                  placeholder:text-slate-500
                  focus:ring-2
                  focus:ring-cyan-400/20
                  ${
                    errors.subject
                      ? "border-red-400 focus:border-red-400"
                      : "border-slate-700 focus:border-cyan-400"
                  }
                `}
              />

              {errors.subject && (
                <p
                  id="subject-error"
                  className="mt-2 text-sm text-red-400"
                  role="alert"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-6">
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
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`
                  w-full
                  resize-none
                  rounded-xl
                  border
                  bg-slate-900
                  px-4
                  py-3.5
                  text-white
                  outline-none
                  transition
                  placeholder:text-slate-500
                  focus:ring-2
                  focus:ring-cyan-400/20
                  ${
                    errors.message
                      ? "border-red-400 focus:border-red-400"
                      : "border-slate-700 focus:border-cyan-400"
                  }
                `}
              />

              {errors.message && (
                <p
                  id="message-error"
                  className="mt-2 text-sm text-red-400"
                  role="alert"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="
                mt-7
                inline-flex
                w-full
                items-center
                justify-center
                gap-3
                rounded-xl
                bg-cyan-500
                px-6
                py-3.5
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

            <p className="mt-4 text-center text-xs leading-6 text-slate-500">
              Submitting this form opens your default email application.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
