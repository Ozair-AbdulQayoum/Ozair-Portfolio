import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiBootstrap,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

import MyPic from "../assets/MyPic.JPG";

export const roles = [
  "Frontend Developer",
  2000,
  "UI/UX Designer",
  2000,
  "Backend Learner",
  2000,
];

export const techs = [
  {
    name: "HTML",
    icon: SiHtml5,
    position: "top-0 left-1/2 -translate-x-1/2",
  },
  {
    name: "CSS",
    icon: SiCss,
    position: "top-[18%] right-[8%]",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    position: "bottom-[18%] right-[8%]",
  },
  {
    name: "React",
    icon: SiReact,
    position: "bottom-0 left-1/2 -translate-x-1/2",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    position: "bottom-[18%] left-[8%]",
  },
  {
    name: "Bootstrap",
    icon: SiBootstrap,
    position: "top-[18%] left-[8%]",
  },
];

export const heroData = {
  badge: "Available for opportunities",

  greeting: "Hello, I’m",

  firstName: "Ozair",
  lastName: "Wardak",

  description:
    "I build responsive, accessible, and user-friendly web applications using React, JavaScript, and Tailwind CSS. I am also expanding my backend knowledge to create complete MERN-stack applications.",

  profileImage: MyPic,

  centerLabel: "Building with",
  centerTitle: "MERN Stack",

  cv: "/Ozair-Wardak-CV.pdf",
};
