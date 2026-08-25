/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  imageType: 'school' | 'business' | 'dashboard' | 'weather';
  github?: string;
  demo?: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
}

export const PROFILE_DATA = {
  name: "Anurag Chaudhary",
  title: "Frontend Developer & Web Designer",
  status: "Available for opportunities",
  supportingStatement: "I design and build modern digital experiences where clean interfaces, responsive development and motion come together.",
  bioHeading: "Frontend Developer | Web Designer",
  bioBody: "A designer who codes and a developer who understands visual experiences. I specialize in building responsive, semantic, and highly performant web interfaces. With a strong foundation in modern UI development, performance optimization, and custom motion design, I bridge the gap between creative design concepts and clean, production-ready code. Focused on crafting accessible, engaging, and user-centered digital products.",
  
  skills: [
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design", "Cross Browser Compatibility", "UI Development"]
    },
    {
      title: "Web Development",
      skills: ["Responsive Design", "SEO Optimization", "Performance Optimization", "Motion Design"]
    },
    {
      title: "Design",
      skills: ["Figma", "Canva", "Adobe Express"]
    },
    {
      title: "Developer Tools",
      skills: ["VS Code", "Git", "GitHub", "Chrome DevTools"]
    },
    {
      title: "AI Tools",
      skills: ["ChatGPT", "Gemini", "Google AI Studio"]
    },
    {
      title: "Deployment",
      skills: ["Vercel", "Netlify", "Render", "GitHub Pages"]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "school-website",
      number: "01",
      title: "School Website Design",
      description: "Responsive educational institution website with structured sections including homepage, admissions, gallery, and contact.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI Design"],
      imageType: "school",
      github: "https://github.com/Anurag0920",
      demo: "https://github.com/Anurag0920"
    },
    {
      id: "maison-doree",
      number: "02",
      title: "Maison Dorée — Artisan Café & Luxury Pâtisserie",
      description: "An immersive, editorial web application celebrating slow-fermented French viennoiserie, fine pâtisserie, and single-estate specialty coffee. It features a dynamic seasonal atmosphere engine, 3D interactive hero states, and an automated dawn-to-dusk baking timetable scheduler.",
      technologies: ["React 19", "TypeScript", "Tailwind CSS v4", "Three.js", "Motion", "React Router"],
      imageType: "business",
      github: "https://github.com/Anurag0920/Maison-Dor-e",
      demo: "https://masondoree.netlify.app"
    },
    {
      id: "dashboard-interface",
      number: "03",
      title: "Modern Dashboard Interface",
      description: "Responsive dashboard featuring analytics cards, sidebar navigation, and structured data sections.",
      technologies: ["HTML5", "CSS3", "JavaScript", "UI Components", "Data Layouts"],
      imageType: "dashboard",
      github: "https://github.com/Anurag0920",
      demo: "https://github.com/Anurag0920"
    },
    {
      id: "weather-tracker",
      number: "04",
      title: "Interactive Weather Tracker",
      description: "Weather application using an external weather API with city-based searches and responsive UI.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Weather API", "Dynamic UI"],
      imageType: "weather",
      github: "https://github.com/Anurag0920",
      demo: "https://github.com/Anurag0920"
    }
  ] as Project[],

  experience: [
    {
      role: "Frontend Developer Intern",
      company: "Vapt Solutions",
      location: "Remote, Gurugram",
      period: "",
      highlights: [
        "Developed responsive frontend modules using HTML, CSS, and JavaScript, ensuring a consistent user experience.",
        "Ensured rigorous cross-device and cross-browser compatibility across mobile, tablet, and desktop viewports.",
        "Collaborated on modern UI development and robust frontend feature implementation.",
        "Optimized client-side assets and streamlined frontend layouts to improve overall site performance."
      ]
    },
    {
      role: "Freelance Web Development",
      company: "",
      location: "Remote",
      period: "2024 - Present",
      highlights: [
        "Delivered 5+ independent web development projects for diverse clients and business owners.",
        "Crafted custom responsive websites with high visual fidelity, modern UI components, and smooth scroll interactions.",
        "Implemented business-focused digital solutions tailored to improve lead generation and user engagement."
      ]
    }
  ] as Experience[],

  education: [
    {
      institution: "Galgotias University",
      degree: "B.Tech in Computer Science and Engineering",
      period: "2022 – 2026",
      gpa: "8.5 CGPA"
    }
  ] as Education[],

  pipeline: [
    {
      step: "DESIGN",
      heading: "Figma & UI Exploration",
      description: "Translating brand ideas into digital visual spaces. Wireframing, typographic selection, palette mapping, and responsive high-fidelity layout prototyping.",
      icon: "Figma"
    },
    {
      step: "DEVELOP",
      heading: "Clean & Semantic Code",
      description: "Converting mockups into pixel-perfect structures using HTML5, CSS3, and JavaScript. Writing semantic, fast, and structured markup designed for longevity.",
      icon: "Code"
    },
    {
      step: "REFINE",
      heading: "Optimize & Animate",
      description: "Tuning responsiveness, loading times, and SEO. Implementing micro-interactions and smooth, deliberate motion that guides rather than distracts.",
      icon: "Cpu"
    },
    {
      step: "DEPLOY",
      heading: "Deliver to Production",
      description: "Publishing to performant hosting platforms (Vercel, Netlify, GitHub Pages). Setting up CI/CD pipelines directly linked with Git version control.",
      icon: "Globe"
    }
  ],

  contact: {
    email: "bstup70@gmail.com",
    linkedin: "https://www.linkedin.com/in/anurag-chaudhary-0920dec",
    github: "https://github.com/Anurag0920",
    location: "Lucknow, Uttar Pradesh, India"
  }
};
