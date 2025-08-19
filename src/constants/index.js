import {
  logo,
  profiledoodle,
  premierpro,
  aftereffects,
  illustrator,
  photoshop,
  corel,
  backend,
  creator,
  mobile,
  web,
  menu,
  close,
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
  milkvilla,
  shipsmith,
  patros,
} from "../assets";

// Import Tekisky separately
import tekisky from "../assets/company/tekisky.png";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Services",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Graphic Design",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Ui UX Designer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "premier",
    icon: premierpro,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "PS",
    icon: photoshop,
  },
  {
    name: "AE",
    icon: aftereffects,
  },
  {
    name: "AI",
    icon: illustrator,
  },
  {
    name: "figma",
    icon: corel,
  },
];

const experiences = [
  {
    title: "GRAPHIC DESIGN",
    index: "1",

    iconBg: "#383E56",
    date: "",
    points: [
      "I design visually compelling graphics that communicate ideas clearly and attractively across digital and print media. My work focuses on blending creativity with purpose to enhance brand identity and user engagement.",
    ],
  },
  {
    title: "ANIMATION",
    index: "2",

    iconBg: "#383E56",
    date: "",
    points: [
      "I create engaging 2D animations that bring stories to life with smooth motion and expressive visuals. My animations are crafted to capture attention and deliver messages in a fun, memorable way.",
    ],
  },
  {
    title: "VIDEO EDITING",
    index: "3",

    iconBg: "#383E56",
    date: "",
    points: [
      "I edit videos with a sharp eye for storytelling, pacing, and visual impact to keep viewers engaged. My edits enhance the message, making content more dynamic, polished, and audience-ready.",
    ],
  },
  {
    title: "PRODUCT DESIGNING",
    index: "4",

    iconBg: "#383E56",
    date: "",
    points: [
      "I design user-focused products that balance aesthetics, functionality, and innovation. My goal is to create solutions that not only look great but also solve real problems effectively.",
    ],
  },

  {
    title: "UI/UX DESING",
    index: "5",

    iconBg: "#383E56",
    date: "",
    points: [
      "I design intuitive UI/UX experiences that prioritize user needs and seamless interaction. My focus is on creating clean, functional interfaces that enhance usability and drive engagement",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Huzaif proved me wrong.",
    name: "MD Mustaqeem",
    designation: "Ecommerce",
    company: "QuickMart",
    image: firstTestimonial,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Huzaif does.",
    name: "Abdul Raheman",
    designation: "Ecommerce Business",
    company: "justbuyz",
    image: secondTestimonial,
  },
  {
    testimonial:
      "After Huzaif optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "James Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: thirdTestimonial,
  },
];

const projects = [
  {
    name: "PATROS",
    description: "2D Animation",

    image: patros,
    source_code_link: "https://github.com/Balmukund02/FullStack_EdTechProject",
  },

  {
    name: "SHIPSMITH",
    description: "Video Editor & Animator",

    image: shipsmith,
    source_code_link: "https://github.com/Balmukund02/FullStack_EdTechProject",
  },

  {
    name: "MILKVILLA",
    description: "MEDIA DEPARTMENT",

    image: milkvilla,
    source_code_link: "https://github.com/Balmukund02/FullStack_EdTechProject",
  },
];

export { technologies, experiences, testimonials, projects };
