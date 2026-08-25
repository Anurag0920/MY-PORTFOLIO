# Anurag Chaudhary — Portfolio Website

A premium, highly interactive, and responsive developer portfolio website designed for **Anurag Chaudhary**, Frontend Developer & Web Designer. This single-page digital experience showcases professional credentials, projects, work history, and custom design pipelines with elegant micro-interactions, dark/light mode optimization, and deliberate motion design.

🔗 **Live Demo**: [portfolio9anurag.netlify.app](https://portfolio9anurag.netlify.app)

---

## 🎨 Design & Aesthetic Identity

- **Minimalist Sophisticated Palette**: High-contrast layout designed with warm-neutral grays and crisp display typography.
- **Eye-Safe Theme Modes**: Fully responsive dark and light modes styled with smooth CSS transitions that prioritize content legibility.
- **Mathematical Motion**: Crafted using deliberate interactive layouts, fade-in sequences, and responsive grid overlays using `motion`.
- **Typographic Precision**: Structured hierarchy utilizing clean monospaced subheadings paired with high-contrast display weights for enhanced scanning readability.

---

## 🚀 Key Features

1. **Header Navigation & State**: Smooth-scrolling anchor indicators coupled with a tactile dark/light theme switch.
2. **Interactive Visual Pipeline**: A step-by-step breakdown (Design, Develop, Refine, Deploy) explaining the visual engineering process.
3. **Responsive Project Showcases**: Modern interactive cards featuring real-world projects such as **Maison Dorée — Artisan Café & Luxury Pâtisserie** (featuring a dynamic seasonal atmosphere engine, custom 3D design previews, and menu filter booklets). Each card integrates direct "View Project" and "GitHub Repo" portals.
4. **Professional Experience Timeline**:
   - **Frontend Developer Intern (Vapt Solutions)**: Responsive UI optimization, asset compression, and robust cross-browser engineering.
   - **Freelance Web Development**: Customized business-centric landing pages and fast interactive layouts.
5. **Academic Background**: Displays credentials from Galgotias University (B.Tech in Computer Science and Engineering, 8.5 CGPA).
6. **Polished Contact Form**: Clean, accessible contact grid providing direct access to active verified profiles:
   - **GitHub**: [github.com/Anurag0920](https://github.com/Anurag0920)
   - **LinkedIn**: [linkedin.com/in/anurag-chaudhary-0920dec](https://www.linkedin.com/in/anurag-chaudhary-0920dec)

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/) (fast ESM bundle performance)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (strict static typing and compile-time checks)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (modern CSS variables and reactive engine)
- **Animations**: [Motion](https://motion.dev/) (fluid reactive layout transitions)
- **Iconography**: [Lucide React](https://lucide.dev/) (consistent vector stroke graphics)

---

## 📂 Project Structure

```bash
├── src/
│   ├── components/            # Extracted UI components
│   │   ├── Navigation.tsx     # Header bar, mobile controls, and theme toggler
│   │   ├── Hero.tsx           # Display greeting card & intro CTA
│   │   ├── Pipeline.tsx       # Creative design-to-code step pipeline
│   │   ├── Projects.tsx       # Interactive project grids & modal details
│   │   ├── ExperienceEducation.tsx # Unified visual timeline
│   │   ├── Contact.tsx        # Structured contact and social portal
│   │   └── Footer.tsx         # Copyright, metadata, and quick jump links
│   ├── types.ts               # Centralized TypeScript interface configurations
│   ├── App.tsx                # Main layout assembly and theme context
│   ├── index.css              # Tailwind CSS imports & global design vars
│   └── main.tsx               # Client bootstrap entrypoint
├── index.html                 # HTML viewport envelope
├── package.json               # Package descriptors and build scripts
└── tsconfig.json              # TypeScript compilation constraints
```

---

## 💻 Local Development

Follow these steps to run the portfolio website locally on your computer:

### Prerequisites

Ensure you have **Node.js** (v18 or higher) and **npm** (or Bun / Yarn) installed.

### 1. Install Dependencies

Install all package dependencies configured inside `package.json`:

```bash
npm install
```

### 2. Start Development Server

Run the local development server:

```bash
npm run dev
```

The app will start running on **[http://localhost:3000](http://localhost:3000)** with hot-reload enabled.

### 3. Lint the Codebase

Validate and check the codebase for syntax or type warnings:

```bash
npm run lint
```

### 4. Production Build

Build and bundle optimized static assets ready for production hosting:

```bash
npm run build
```

This will output all static files directly into the `/dist` directory. You can host this output on highly performant static deployment platforms like **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 🔒 Security & Performance Features

- **No Referrer Policy**: All external anchor tags implement `referrerPolicy="no-referrer"` alongside `target="_blank"` and `rel="noopener noreferrer"` to guarantee user browsing privacy.
- **Fast First Contentful Paint**: Uses pure CSS variables for theme management, eliminating any flickering or flashing on loading screens.
- **Optimized Asset Pipelines**: Direct integration with standard browser SVGs and lightweight font pairings for instantaneous loading times on low-bandwidth mobile devices.
