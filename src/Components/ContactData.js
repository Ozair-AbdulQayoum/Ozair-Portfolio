import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";

export const contactInfo = [
  {
    id: "email",
    icon: FaEnvelope,
    title: "Email",
    value: "ozairabdulqayoum@gmail.com",
    href: "mailto:ozairabdulqayoum@gmail.com",
  },
  {
    id: "phone",
    icon: FaPhone,
    title: "Phone",
    value: "+93 78 984 7083",
    href: "tel:+93789847083",
  },
  {
    id: "location",
    icon: FaMapMarkerAlt,
    title: "Location",
    value: "Kabul, Afghanistan",
  },
];

export const socialLinks = [
  {
    id: "github",
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/Ozair-AbdulQayoum",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/ozair-wardak-2249a62aa/",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: "https://wa.me/93789847083",
  },
];
