'use client';

import React, { useState } from 'react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeProjectFilter, setActiveProjectFilter] = useState('all');
  const [activeSkillCategory, setActiveSkillCategory] = useState('core');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [resumeToast, setResumeToast] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Frontend Developer Opportunity',
    message: ''
  });

  const toggleTheme = () => setDarkMode(!darkMode);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 5000);
      setFormData({ name: '', email: '', subject: 'Frontend Developer Opportunity', message: '' });
    }
  };

  const handleResumeClick = (e) => {
    e.preventDefault();
    setResumeToast(true);
    setTimeout(() => setResumeToast(false), 4000);
  };

  const projects = [
    {
      id: 1,
      title: 'AstroChart Wheel & Planetary UI Engine',
      category: 'ui',
      desc: 'Interactive chart wheel web application built with React and Next.js that computes real-time planetary positions via a REST API, renders multi-ring SVG wheels, and presents bilingual UI states with accessible severity contrast.',
      architecture: 'Dynamic SVG radial coordinate math, memoized calculations, and asynchronous REST API state updates.',
      tags: ['React.js', 'Next.js', 'SVG Math', 'REST API', 'Bootstrap 5'],
      icon: 'bi-pie-chart-fill',
      accent: 'bg-primary',
      liveLink: 'https://astrocharttelugu.onrender.com/',
      repoLink: 'https://github.com/SwathiB18/AstrochartTelugu'
    },
    {
      id: 2,
      title: 'Interactive Learning & Quiz SPA',
      category: 'webapps',
      desc: 'Single-page learning platform featuring interactive vocabulary flashcards, Web Audio API pronunciation playback, real-time score tracking, and persistent local state.',
      architecture: 'Custom React hooks for quiz progression, LocalStorage state sync, and accessible keyboard navigation.',
      tags: ['React Hooks', 'Web Audio API', 'LocalStorage', 'CSS3'],
      icon: 'bi-ui-checks-grid',
      accent: 'bg-success',
      liveLink: 'https://your-quiz-spa-demo.vercel.app',
      repoLink: 'https://github.com/your-username/interactive-quiz-spa'
    },
    {
      id: 3,
      title: 'Enterprise Task & Analytics Dashboard',
      category: 'fullstack',
      desc: 'Responsive productivity and metrics dashboard supporting multi-criteria filtering, real-time status updates, theme persistence, and RESTful CRUD operations.',
      architecture: 'Context API state management, debounced search filtering, and mobile-first Bootstrap grid layout.',
      tags: ['React.js', 'TypeScript', 'Context API', 'Bootstrap 5'],
      icon: 'bi-kanban-fill',
      accent: 'bg-info',
      liveLink: 'https://your-dashboard-demo.vercel.app',
      repoLink: 'https://github.com/your-username/task-analytics-dashboard'
    },
    {
      id: 4,
      title: 'Real-Time Event & Schedule Tracker',
      category: 'fullstack',
      desc: 'Client-side scheduling interface that tracks live time-zone conversions, recurring milestone alerts, and dynamic timeline filtering.',
      architecture: 'Optimized date-interval calculations, custom notification triggers, and clean component composition.',
      tags: ['React.js', 'JavaScript ES6+', 'REST APIs', 'Vercel'],
      icon: 'bi-calendar2-range-fill',
      accent: 'bg-indigo',
      liveLink: 'https://your-schedule-tracker-demo.vercel.app',
      repoLink: 'https://github.com/your-username/event-schedule-tracker'
    },
    {
      id: 5,
      title: 'Modern E-Commerce Storefront UI',
      category: 'webapps',
      desc: 'High-conversion product catalog with instant category filtering, dynamic cart drawer, variant selection, and responsive checkout flow.',
      architecture: 'Reducer-driven cart state, lazy-loaded product cards, and zero-CLS responsive layout.',
      tags: ['React.js', 'Bootstrap 5', 'Tailwind CSS', 'ES6+'],
      icon: 'bi-bag-check-fill',
      accent: 'bg-warning text-dark',
      liveLink: 'https://your-storefront-demo.vercel.app',
      repoLink: 'https://github.com/your-username/ecommerce-storefront-ui'
    },
    {
      id: 6,
      title: 'Sruthi & Tanpura Web Audio Studio',
      category: 'ui',
      desc: 'Browser-based pitch converter and drone synthesizer that maps musical notes to sruthi equivalents and generates harmonic tanpura tones with real-time frequency and volume controls.',
      architecture: 'Web Audio API oscillator & gain nodes, pitch-to-frequency math utilities, and responsive control panels.',
      tags: ['React.js', 'Web Audio API', 'JavaScript ES6+', 'Bootstrap 5'],
      icon: 'bi-soundwave',
      accent: 'bg-danger',
      liveLink: 'https://your-sruthi-studio-demo.vercel.app',
      repoLink: 'https://github.com/your-username/sruthi-tanpura-studio'
    },
    {
      id: 7,
      title: 'Developer Portfolio & Theme System',
      category: 'ui',
      desc: 'Responsive personal portfolio built with React, Next.js App Router, and Bootstrap 5, featuring dynamic dark/light contrast theming, project category filtering, and a contact form.',
      architecture: 'Client-state theme tokens, responsive Bootstrap grid layout, and filterable project views.',
      tags: ['React.js', 'Next.js', 'Bootstrap 5', 'Vercel'],
      icon: 'bi-window-sidebar',
      accent: 'bg-primary',
      liveLink: 'https://swathi-personal-website.vercel.app',
      repoLink: 'https://github.com/SwathiB18/My_Personal_website'
    }
  ];
  const skillGroups = {
    core: [
      { name: 'React.js', detail: 'Hooks, Context API, Custom Hooks, Component Lifecycle, Performance Tuning', icon: 'bi-code-slash', color: 'text-info' },
      { name: 'JavaScript (ES6+)', detail: 'Async/Await, Closures, Array/Object Patterns, Fetch API, DOM Manipulation', icon: 'bi-filetype-js', color: 'text-warning' },
      { name: 'TypeScript', detail: 'Static Typing, Interfaces, Generics, Type-Safe Props & API Responses', icon: 'bi-braces', color: 'text-primary' },
      { name: 'HTML5 & CSS3', detail: 'Semantic Markup, Web Accessibility (WCAG/ARIA), Flexbox, CSS Grid, Animations', icon: 'bi-filetype-html', color: 'text-danger' }
    ],
    styling: [
      { name: 'Bootstrap 5', detail: 'Responsive 12-Column Grid, Utility API, Custom Theme Variables, Components', icon: 'bi-bootstrap-fill', color: 'text-purple' },
      { name: 'Tailwind CSS', detail: 'Utility-First Architecture, Responsive Breakpoints, Dark Mode Variants', icon: 'bi-palette-fill', color: 'text-info' },
      { name: 'Responsive Design', detail: 'Mobile-First Workflows, Fluid Typography, Cross-Browser Compatibility', icon: 'bi-phone-landscape-fill', color: 'text-success' },
      { name: 'SVG & Canvas UI', detail: 'Dynamic Vector Graphics, Interactive Charts, Coordinate Math & Animations', icon: 'bi-bounding-box', color: 'text-warning' }
    ],
    tools: [
      { name: 'REST APIs', detail: 'JSON Integration, Error Boundaries, Loading States, Auth Headers & Pagination', icon: 'bi-cloud-arrow-down-fill', color: 'text-primary' },
      { name: 'Git & GitHub', detail: 'Branching Workflows, Pull Requests, Code Reviews, Version Control', icon: 'bi-git', color: 'text-danger' },
      { name: 'Next.js', detail: 'App Router, SSR/SSG Fundamentals, File-Based Routing, SEO Optimization', icon: 'bi-window-stack', color: 'text-info' },
      { name: 'Vercel & Vite', detail: 'CI/CD Preview Deployments, Bundle Optimization, Environment Configuration', icon: 'bi-rocket-takeoff-fill', color: 'text-success' }
    ]
  };

  const filteredProjects = activeProjectFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeProjectFilter);

  const bgMain = darkMode ? 'bg-dark-main text-white' : 'bg-light-main text-dark';
  const bgSectionAlt = darkMode
    ? 'bg-dark-surface border-top border-bottom border-dark-subtle'
    : 'bg-white border-top border-bottom border-light-subtle';
  const cardClass = darkMode
    ? 'bg-dark-card border border-dark-border text-white'
    : 'bg-white border border-light-border text-dark shadow-sm';
  const textMuted = darkMode ? 'text-dark-muted' : 'text-secondary';
  const navClass = darkMode
    ? 'bg-dark-main navbar-dark border-bottom border-dark-border'
    : 'bg-white navbar-light border-bottom border-light-border shadow-sm';
  const inputClass = darkMode
    ? 'form-control bg-dark-input text-white border-dark-border'
    : 'form-control bg-light text-dark border-secondary-subtle';
  const selectClass = darkMode
    ? 'form-select bg-dark-input text-white border-dark-border'
    : 'form-select bg-light text-dark border-secondary-subtle';

  return (
    <div
      className={`min-vh-100 ${bgMain}`}
      style={{ transition: 'background-color 0.25s ease, color 0.25s ease', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
    >
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />

      <style>{`
        html {
          scroll-behavior: smooth;
        }
        .bg-dark-main {
          background-color: #0b0f19 !important;
        }
        .bg-dark-surface {
          background-color: #111827 !important;
        }
        .bg-dark-card {
          background-color: #161f32 !important;
        }
        .bg-dark-input {
          background-color: #0b0f19 !important;
        }
        .bg-dark-input::placeholder {
          color: #94a3b8 !important;
          opacity: 1;
        }
        .bg-dark-input:focus, .bg-dark-input.form-select:focus {
          background-color: #0b0f19 !important;
          color: #ffffff !important;
          border-color: #3b82f6 !important;
          box-shadow: 0 0 0 0.2rem rgba(59, 130, 246, 0.25) !important;
        }
        .border-dark-border {
          border-color: #263248 !important;
        }
        .border-dark-subtle {
          border-color: #1e293b !important;
        }
        .border-light-border {
          border-color: #e2e8f0 !important;
        }
        .bg-light-main {
          background-color: #f8fafc !important;
        }
        .text-dark-muted {
          color: #cbd5e1 !important;
        }
        .text-purple {
          color: #a855f7 !important;
        }
        .bg-indigo {
          background-color: #4f46e5 !important;
        }
        .bg-gradient-brand {
          background: linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%);
        }
        .text-gradient-brand {
          background: linear-gradient(135deg, #3b82f6 0%, #38bdf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hover-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .hover-card:hover {
          transform: translateY(-4px);
          border-color: #3b82f6 !important;
        }
        .code-window {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }
        .nav-link {
          color: inherit !important;
          opacity: 0.85;
          transition: opacity 0.2s ease, color 0.2s ease;
        }
        .nav-link:hover {
          opacity: 1;
          color: #3b82f6 !important;
        }
      `}</style>

      {/* Navigation Bar */}
      <nav className={`navbar navbar-expand-lg sticky-top ${navClass}`}>
        <div className="container py-1">
          <a className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4" href="#home">
            <span
              className="rounded-3 bg-gradient-brand text-white d-inline-flex align-items-center justify-content-center shadow-sm"
              style={{ width: '36px', height: '36px' }}
            >
              <i className="bi bi-terminal-fill fs-5"></i>
            </span>
            <span className={darkMode ? 'text-white' : 'text-dark'}>
              Swathi<span className="text-gradient-brand " style={{marginLeft: '0.5rem'}}>Bommaraju</span>
            </span>
          </a>

          <div className="d-flex align-items-center gap-2 order-lg-3">
            <button
              type="button"
              onClick={toggleTheme}
              className={`btn btn-sm ${darkMode ? 'btn-outline-light' : 'btn-outline-dark'} rounded-pill px-3 py-2 d-flex align-items-center gap-2 fw-semibold`}
              aria-label="Toggle color theme"
            >
              <i className={`bi ${darkMode ? 'bi-sun-fill text-warning' : 'bi-moon-stars-fill text-primary'}`}></i>
              <span className="d-none d-sm-inline">{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </div>

          <div className="navbar-collapse order-lg-2" id="navbarNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold flex-row flex-wrap justify-content-center gap-1 gap-lg-3 mt-2 mt-lg-0">
              <li className="nav-item">
                <a className="nav-link px-2" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-2" href="#skills">Skills</a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-2" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-2" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Resume Notification Banner */}
      {resumeToast && (
        <div className="container mt-3">
          <div className="alert alert-info d-flex align-items-center justify-content-between mb-0 shadow-sm" role="alert">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-file-earmark-person-fill fs-5"></i>
              <span><strong>Resume Ready:</strong> Link your PDF resume in `public/resume.pdf` for direct recruiter downloads.</span>
            </div>
            <button type="button" className="btn-close" onClick={() => setResumeToast(false)} aria-label="Close"></button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center gy-5">
            <div className="col-lg-7">
              <div className={`d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border ${darkMode ? 'bg-dark-card border-dark-border text-info' : 'bg-primary bg-opacity-10 border-primary border-opacity-25 text-primary'}`}>
                <span className="badge rounded-pill bg-success">Open to Work</span>
                <span className="small fw-semibold">React.js Front-End Developer • 2 Years Experience</span>
              </div>

              <h1 className="display-4 fw-bold mb-3 lh-sm">
                Building Fast, Scalable & Accessible <span className="text-gradient-brand">React Web Applications</span>
              </h1>

              <p className={`lead mb-4 ${textMuted}`}>
                Front-end software engineer focused on modular component architecture, clean state management, responsive UI design, and seamless API integrations using React.js, TypeScript, and modern CSS frameworks.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-4">
                <a
                  href="#projects"
                  className="btn btn-primary bg-gradient-brand border-0 px-4 py-2.5 rounded-pill fw-semibold d-inline-flex align-items-center gap-2 shadow-sm text-white"
                >
                  <i className="bi bi-grid-1x2-fill"></i> View Featured Projects
                </a>
                <a
                  href="#resume"
                  onClick={handleResumeClick}
                  className={`btn ${darkMode ? 'btn-outline-light' : 'btn-outline-dark'} px-4 py-2.5 rounded-pill fw-semibold d-inline-flex align-items-center gap-2`}
                >
                  <i className="bi bi-file-earmark-arrow-down-fill"></i> View Resume
                </a>
                <a
                  href="#contact"
                  className={`btn ${darkMode ? 'btn-dark border-dark-border text-white' : 'btn-light border text-dark'} px-4 py-2.5 rounded-pill fw-semibold d-inline-flex align-items-center gap-2`}
                >
                  <i className="bi bi-envelope-fill"></i> Contact Me
                </a>
              </div>

              <div className={`row g-3 pt-3 border-top ${darkMode ? 'border-dark-border' : 'border-light-border'}`}>
                <div className="col-4">
                  <div className="h4 fw-bold mb-0 text-gradient-brand">2+ Yrs</div>
                  <div className={`small ${textMuted}`}>React.js Production</div>
                </div>
                <div className="col-4">
                  <div className="h4 fw-bold mb-0 text-gradient-brand">100%</div>
                  <div className={`small ${textMuted}`}>Responsive & Accessible</div>
                </div>
                <div className="col-4">
                  <div className="h4 fw-bold mb-0 text-gradient-brand">Clean UI</div>
                  <div className={`small ${textMuted}`}>Component Architecture</div>
                </div>
              </div>
            </div>

            {/* Interactive Code Card */}
            <div className="col-lg-5">
              <div className={`card ${cardClass} rounded-4 overflow-hidden shadow-lg`}>
                <div className={`px-3 py-2 border-bottom d-flex align-items-center justify-content-between ${darkMode ? 'bg-dark-main border-dark-border' : 'bg-light border-light-border'}`}>
                  <div className="d-flex align-items-center gap-2">
                    <span className="rounded-circle bg-danger d-inline-block" style={{ width: '11px', height: '11px' }}></span>
                    <span className="rounded-circle bg-warning d-inline-block" style={{ width: '11px', height: '11px' }}></span>
                    <span className="rounded-circle bg-success d-inline-block" style={{ width: '11px', height: '11px' }}></span>
                    <span className={`small ms-2 code-window ${textMuted}`}>DeveloperProfile.tsx</span>
                  </div>
                  <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25">React 18</span>
                </div>
                <div className="card-body p-4 code-window small">
                  <div className="mb-2">
                    <span className="text-primary">const</span> <span className="text-info">developer</span> = &#123;
                  </div>
                  <div className="ps-3 mb-1">
                    <span className={textMuted}>role:</span> <span className="text-success">"Front-End Developer"</span>,
                  </div>
                  <div className="ps-3 mb-1">
                    <span className={textMuted}>experience:</span> <span className="text-warning">"2 Years"</span>,
                  </div>
                  <div className="ps-3 mb-1">
                    <span className={textMuted}>coreStack:</span> [
                  </div>
                  <div className="ps-5 mb-1 text-success">
                    "React.js", "TypeScript", "JavaScript ES6+",
                  </div>
                  <div className="ps-5 mb-1 text-success">
                    "Bootstrap 5", "Tailwind CSS", "REST APIs"
                  </div>
                  <div className="ps-3 mb-1">],</div>
                  <div className="ps-3 mb-1">
                    <span className={textMuted}>focusAreas:</span> [
                  </div>
                  <div className="ps-5 mb-1 text-info">
                    "Reusable UI Architecture",
                  </div>
                  <div className="ps-5 mb-1 text-info">
                    "State & Performance Optimization"
                  </div>
                  <div className="ps-3 mb-1">]</div>
                  <div>&#125;;</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Engineering Focus */}
      <section id="about" className={`py-5 ${bgSectionAlt}`}>
        <div className="container py-3">
          <div className="row justify-content-center text-center mb-5">
            <div className="col-lg-8">
              <span className="text-uppercase text-gradient-brand fw-bold small">About & Engineering Focus</span>
              <h2 className="fw-bold fs-1 mt-1 mb-3">How I Build Front-End Software</h2>
              <p className={textMuted}>
                With 2 years of hands-on experience building React applications, I prioritize maintainability, predictable state, and responsive interfaces that perform reliably across desktop and mobile viewports.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className={`card h-100 ${cardClass} p-4 rounded-4 hover-card`}>
                <div className="p-3 bg-primary bg-opacity-10 text-primary rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '52px', height: '52px' }}>
                  <i className="bi bi-boxes fs-3"></i>
                </div>
                <h4 className="fw-bold h5 mb-2">Component Architecture</h4>
                <p className={`small mb-0 ${textMuted}`}>
                  Designing modular, reusable React components with clear separation of concerns, custom hooks for shared logic, and predictable unidirectional data flow.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className={`card h-100 ${cardClass} p-4 rounded-4 hover-card`}>
                <div className="p-3 bg-info bg-opacity-10 text-info rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '52px', height: '52px' }}>
                  <i className="bi bi-layout-wtf fs-3"></i>
                </div>
                <h4 className="fw-bold h5 mb-2">Responsive & Adaptive UI</h4>
                <p className={`small mb-0 ${textMuted}`}>
                  Crafting pixel-accurate, mobile-first layouts with Bootstrap 5 and Tailwind CSS, ensuring zero horizontal overflow, accessible contrast, and smooth interactions.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className={`card h-100 ${cardClass} p-4 rounded-4 hover-card`}>
                <div className="p-3 bg-success bg-opacity-10 text-success rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '52px', height: '52px' }}>
                  <i className="bi bi-speedometer2 fs-3"></i>
                </div>
                <h4 className="fw-bold h5 mb-2">Modern Web Standards</h4>
                <p className={`small mb-0 ${textMuted}`}>
                  Integrating asynchronous REST APIs with proper loading/error states, optimizing re-renders, and writing clean TypeScript & ES6+ code backed by Git workflows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="py-5">
        <div className="container py-3">
          <div className="text-center mb-5">
            <span className="text-uppercase text-gradient-brand fw-bold small">Technical Stack</span>
            <h2 className="fw-bold fs-1 mt-1 mb-3">Skills & Technologies</h2>

            <div className="d-flex justify-content-center gap-2 mt-4 flex-wrap">
              {[
                { key: 'core', label: 'Core Frontend' },
                { key: 'styling', label: 'Styling & UI' },
                { key: 'tools', label: 'Tools & APIs' }
              ].map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveSkillCategory(cat.key)}
                  className={`btn btn-sm rounded-pill px-4 py-2 fw-semibold ${
                    activeSkillCategory === cat.key
                      ? 'btn-primary bg-gradient-brand border-0 text-white'
                      : darkMode
                      ? 'btn-outline-light'
                      : 'btn-outline-dark'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {skillGroups[activeSkillCategory].map((skill, idx) => (
              <div key={idx} className="col-md-6 col-lg-3">
                <div className={`card ${cardClass} p-4 rounded-4 h-100 hover-card`}>
                  <div className="mb-3">
                    <i className={`bi ${skill.icon} ${skill.color} fs-1`}></i>
                  </div>
                  <h5 className="fw-bold mb-2">{skill.name}</h5>
                  <p className={`small mb-0 ${textMuted}`}>{skill.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Frontend Projects */}
      <section id="projects" className={`py-5 ${bgSectionAlt}`}>
        <div className="container py-3">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 gap-3">
            <div>
              <span className="text-uppercase text-gradient-brand fw-bold small">Portfolio Builds</span>
              <h2 className="fw-bold fs-1 mt-1 mb-0">Featured Frontend Projects</h2>
            </div>

            <div className="d-flex gap-2 flex-wrap">
              {[
                { key: 'all', label: 'All Projects' },
                { key: 'webapps', label: 'Web Apps' },
                { key: 'ui', label: 'Interactive UI' },
                { key: 'fullstack', label: 'Full-Stack / APIs' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveProjectFilter(tab.key)}
                  className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold ${
                    activeProjectFilter === tab.key
                      ? 'btn-primary bg-gradient-brand border-0 text-white'
                      : darkMode
                      ? 'btn-outline-light'
                      : 'btn-outline-dark'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-lg-4 col-md-6">
                <div className={`card h-100 ${cardClass} rounded-4 overflow-hidden hover-card d-flex flex-column`}>
                  <div className={`${project.accent} p-4 text-white position-relative`} style={{ minHeight: '130px' }}>
                    <i className={`bi ${project.icon} display-5 position-absolute top-0 end-0 m-3 opacity-50`}></i>
                    <span className="badge bg-dark bg-opacity-50 border border-light border-opacity-25 mb-2 text-uppercase">
                      {project.category === 'ui'
                        ? 'Interactive UI'
                        : project.category === 'webapps'
                        ? 'Web App'
                        : 'Full-Stack / API'}
                    </span>
                    <h4 className="fw-bold h5 mb-0 pe-4">{project.title}</h4>
                  </div>

                  <div className="card-body p-4 d-flex flex-column flex-grow-1">
                    <p className={`small mb-3 ${textMuted}`}>{project.desc}</p>

                    <div className={`p-2.5 rounded-3 mb-3 small border ${darkMode ? 'bg-dark-main border-dark-border text-dark-muted' : 'bg-light border-light-border text-secondary'}`}>
                      <strong className={darkMode ? 'text-white' : 'text-dark'}>Architecture:</strong> {project.architecture}
                    </div>

                    <div className="d-flex flex-wrap gap-1 mb-4 mt-auto">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`badge ${
                            darkMode
                              ? 'bg-primary bg-opacity-10 text-info border border-primary border-opacity-25'
                              : 'bg-light text-dark border border-secondary-subtle'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="d-flex gap-2">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        className="btn btn-sm btn-primary bg-gradient-brand border-0 rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1 text-white"
                      >
                        <i className="bi bi-box-arrow-up-right"></i> Live Demo
                      </a>
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn btn-sm ${
                          darkMode ? 'btn-outline-light' : 'btn-outline-dark'
                        } rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1`}
                      >
                        <i className="bi bi-github"></i> GitHub Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5">
        <div className="container py-3">
          <div className="row justify-content-center text-center mb-5">
            <div className="col-lg-7">
              <span className="text-uppercase text-gradient-brand fw-bold small">Get In Touch</span>
              <h2 className="fw-bold fs-1 mt-1 mb-3">Let's Discuss Front-End Opportunities</h2>
              <p className={textMuted}>
                Looking for a React.js Front-End Developer who writes clean, maintainable UI code? Reach out directly via email, LinkedIn, GitHub, or the form below.
              </p>
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            <div className="col-lg-4">
              <div className="d-flex flex-column gap-3 h-100">
                <a
                  href="mailto:swathibommaraju27@gmail.com"
                  className={`card ${cardClass} p-4 rounded-4 text-decoration-none hover-card`}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-3 rounded-3 bg-primary bg-opacity-10 text-primary">
                      <i className="bi bi-envelope-fill fs-4"></i>
                    </div>
                    <div>
                      <div className="fw-bold">Email</div>
                      <div className={`small ${textMuted}`}>swathibommaraju27@gmail.com</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/swathi-ind/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`card ${cardClass} p-4 rounded-4 text-decoration-none hover-card`}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-3 rounded-3 bg-info bg-opacity-10 text-info">
                      <i className="bi bi-linkedin fs-4"></i>
                    </div>
                    <div>
                      <div className="fw-bold">LinkedIn</div>
                      <div className={`small ${textMuted}`}>Connect for React Roles</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://github.com/SwathiB18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`card ${cardClass} p-4 rounded-4 text-decoration-none hover-card`}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-3 rounded-3 bg-success bg-opacity-10 text-success">
                      <i className="bi bi-github fs-4"></i>
                    </div>
                    <div>
                      <div className="fw-bold">GitHub</div>
                      <div className={`small ${textMuted}`}>Explore Repositories & Code</div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className={`card ${cardClass} p-4 p-md-5 rounded-4 shadow-sm`}>
                {formSubmitted ? (
                  <div className="alert alert-success mb-0" role="alert">
                    <strong>Message sent!</strong> Thank you for reaching out—I will get back to you soon.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          className={inputClass}
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          className={inputClass}
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold">Topic</label>
                        <select
                          name="subject"
                          className={selectClass}
                          value={formData.subject}
                          onChange={handleInputChange}
                        >
                          <option value="Frontend Developer Opportunity">Frontend Developer Opportunity</option>
                          <option value="React.js Contract / Freelance">React.js Contract / Freelance</option>
                          <option value="Technical Collaboration">Technical Collaboration</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold">Message</label>
                        <textarea
                          name="message"
                          rows="4"
                          className={inputClass}
                          placeholder="Share details about the role or project..."
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                        ></textarea>
                      </div>
                      <div className="col-12">
                        <button
                          type="submit"
                          className="btn btn-primary bg-gradient-brand border-0 w-100 py-2.5 rounded-pill fw-semibold text-white"
                        >
                          Send Message
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-4 text-center small border-top ${darkMode ? 'border-dark-border text-dark-muted' : 'border-light-border text-secondary'}`}>
        <div className="container">
          © {new Date().getFullYear()} Swathi Bommaraju |<span style={{marginLeft:'0.5rem'}}>All rights reserved </span>
        </div>
      </footer>
    </div>
  );
}