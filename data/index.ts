// ✅ Navigation
export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Approach", link: "#approach" },
  { name: "Contact", link: "#contact" },
];

// ✅ Grid Info
export const gridItems = [
  {
    id: 1,
    title:
      "I focus on building scalable, responsive, and user-friendly Websites.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    //img: "/https://tse2.mm.bing.net/th/id/OIP.dmSS0TiRoRxuTTD7_XoPkAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    spareImg: "",
  },
  {
    id: 2,
    title: "Comfortable collaborating across different time zones.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My Tech Stack",
    description:
      "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "MERN Stack Developer & AI -Agents maker ",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "We specialize in AI agents, full-stack web development, and machine-learning solutions.",
    description: "Neel Patel Services",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

// ✅ Projects
export const projects = [
  {
    id: 1,
    title: "Orbit your business analytics",
    des: "AI-powered business analytics dashboard for real-time insights and data visualization.",
    img: "/orbit.jpeg",
    iconLists: ["/next.svg", "/tail.svg"],
    link: "https://orbit-p85p.onrender.com/input.html",
  },
  {
    id: 2,
    title: "Krishi Mitra",
    des: "AI-powered plant health and soil issue detection using computer vision and eco-friendly suggestions.",
    img: "/ml.jpeg",
    iconLists: ["/python.svg", "/fastapi.svg"],
    link: "",
  },
  {
    id: 3,
    title: "Creative Website Design Showcase",
    des: "A modern web design demo highlighting branding, marketing, and responsive layouts.",
    img: "/a1.jpg",
    iconLists: ["/re.svg", "/tail.svg"],
    link: "",
  },
  // {
  //   id: 4,
  //   title: "Nitya Mala - Spiritual App",
  //   des: "Static React website for a spiritual app with mala count tracking, rewards, and devotional features.",
  //   img: "/project-nityamala.webp",
  //   iconLists: ["/re.svg", "/boot.svg"],
  //   link: "https://nityamala.com/",
  // },
  // {
  //   id: 5,
  //   title: "Neeotech Lubricant",
  //   des: "Responsive product showcase website built with React, Tailwind CSS and static data integration.",
  //   img: "/project-neeotech.webp",
  //   iconLists: ["/re.svg", "/tail.svg"],
  //   link: "https://neeotech.in/",
  // },
  // {
  //   id: 6,
  //   title: "Divas Jewels",
  //   des: "Luxury jewelry website showcasing certified diamond collections with static data and responsive UI.",
  //   img: "/project-divas.webp",
  //   iconLists: ["/re.svg", "/tail.svg"],
  //   link: "https://divasjewels.in/",
  // },
  // {
  //   id: 7,
  //   title: "Eklara - China Clay Works",
  //   des: "Static React website for a mineral company showcasing products and applications.",
  //   img: "/project-eklara.webp",
  //   iconLists: ["/re.svg", "/boot.svg"],
  //   link: "https://eklarachinaclay.com/",
  // },
  // {
  //   id: 8,
  //   title: "Trilok Precast",
  //   des: "Trusted and largest Precast compound wall manufacturer in Belagavi. Your Partner in Strength.",
  //   img: "/project-trilok.png",
  //   iconLists: ["/boot.svg"],
  //   link: "https://trilokprecast.co/",
  // },
];

// ✅ Testimonials
export const testimonials = [
  {
    quote:
      "Neel Patelis a highly dedicated React.js developer with a strong eye for detail. He ensures projects are delivered on time with precision.",
    name: "Rajesh Patel",
    title: "Team Lead, Decode Softtech",
  },
  {
    quote:
      "Working with Neel Patelwas a smooth experience. His problem-solving skills and passion for MERN stack made him stand out.",
    name: "Priya Sharma",
    title: "Frontend Mentor",
  },
  {
    quote:
      "He is quick to adapt to new technologies and leverages AI tools effectively to boost productivity.",
    name: "Ravi Desai",
    title: "Senior Developer",
  },
];

// ✅ Companies / Tools worked with
export const companies = [
  {
    id: 1,
    name: "firebase",
    img: "/firebase.svg",
    nameImg: "/firebaseName.svg",
  },
  { id: 2, name: "cloudinary", img: "/cloud.svg", nameImg: "/cloudName.svg" },
  { id: 3, name: "mongodb", img: "/mongo.svg", nameImg: "/mongoName.svg" },
  { id: 4, name: "git", img: "/git.svg", nameImg: "/gitName.svg" },
  { id: 5, name: "vercel", img: "/vercel.svg", nameImg: "/vercelName.svg" },
];

// ✅ Work Experience
export const workExperience = [
  {
    id: 1,
    title: "AI Agent & ML Developer",
    desc: "Building AI agents and machine learning models using FastAPI and Flask. Focused on developing intelligent systems, APIs, and automation solutions for real-world applications.",

    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "MERN Stack Expert",
    desc: "Architecting scalable web applications using MongoDB, Express.js, React, and Node.js. Specialized in building high-performance, responsive, and secure platforms for diverse industries.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "AI & Automation Strategist",
    desc: "Implementing AI-driven solutions including Reviews Generation and workflow automation. Leveraging prompt engineering to enhance development efficiency and business intelligence.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "NFC Solutions Innovator",
    desc: "Pioneering smart networking with 9Rnfc. Creating next-gen digital business cards and standees that revolutionize how professionals connect and share information.",
    className: "md:col-span-2",
    thumbnail: "/exp4.webp",
  },
];

// ✅ Social Media
export const socialMedia = [
  {
    id: 1,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/neel-patel-284aa3384",
  },
  // {
  //   id: 2,
  //   img: "/insta.svg",
  //   link: "https://www.instagram.com/mr._padmani_?igsh=a3lqa2l5aXI5YWZ2",
  // },
  {
    id: 3,
    img: "/github-blue-bg.svg",
    link: "https://github.com/neel92654",
  },
];
