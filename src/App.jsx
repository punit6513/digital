
import { useState } from "react";
import "./App.css";

const services = [
  {
    icon: "✦",
    title: "Website Development",
    desc: "Modern, fast and mobile-friendly websites for local businesses.",
    tags: ["Business Website", "Landing Page", "E-commerce"],
  },
  {
    icon: "◈",
    title: "Digital Marketing",
    desc: "Grow your business online with creative marketing strategies.",
    tags: ["Google Ads", "Meta Ads", "Campaigns"],
  },
  {
    icon: "⌕",
    title: "SEO Optimization",
    desc: "Improve your online visibility and reach more customers.",
    tags: ["On-page SEO", "Local SEO", "Google Profile"],
  },
  {
    icon: "◎",
    title: "Social Media",
    desc: "Build your brand with engaging social media content.",
    tags: ["Instagram", "Reels", "Content Strategy"],
  },
];

const projects = [
  {
    number: "01",
    category: "WEB DEVELOPMENT",
    title: "Cafe & Coffee Website",
    desc: "A modern cafe website with digital menu and WhatsApp ordering.",
    color: "project-one",
    icon: "☕",
  },
  {
    number: "02",
    category: "BUSINESS WEBSITE",
    title: "Local Business Website",
    desc: "A professional online presence for a growing local business.",
    color: "project-two",
    icon: "◈",
  },
  {
    number: "03",
    category: "DIGITAL MARKETING",
    title: "Social Media Campaign",
    desc: "Creative social media and digital marketing concept.",
    color: "project-three",
    icon: "✳",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Website Development",
    message: "",
  });

  const whatsappNumber = "917573909432";

  const openWhatsApp = (message) => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const submitInquiry = (e) => {
    e.preventDefault();

    const message = `Hello Punit! I want to discuss a project.

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Project Details: ${form.message}

I found you through your website.`;

    openWhatsApp(message);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-icon">P.</span>
          <span>PUNIT<span className="blue">DIGITAL</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Portfolio</a>
          <a href="#contact" onClick={closeMenu} className="nav-cta">
            Let's Talk ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="live-dot"></span>
              AVAILABLE FOR FREELANCE PROJECTS
            </div>

            <p className="eyebrow">DIGITAL SOLUTIONS FOR YOUR BUSINESS</p>

            <h1>
              Let's build your
              <br />
              <span className="gradient-text">digital future.</span>
            </h1>

            <p className="hero-description">
              I help local businesses grow online with modern websites,
              digital marketing and creative solutions that make a difference.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="primary-btn">
                Start a Project <span>↗</span>
              </a>

              <a href="#work" className="secondary-btn">
                Explore My Work ↓
              </a>
            </div>

            <div className="hero-trust">
              <span>✦</span> Websites · Marketing · Growth
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow-circle"></div>

            <div className="visual-card main-visual">
              <div className="visual-top">
                <span className="visual-logo">P.</span>
                <span className="visual-label">DIGITAL STUDIO</span>
                <span className="visual-status">● ONLINE</span>
              </div>

              <div className="visual-center">
                <p>YOUR BUSINESS</p>
                <h2>DESERVES<br /><span>TO GROW.</span></h2>
                <div className="visual-line"></div>
                <small>Design. Develop. Digitalize.</small>
              </div>

              <div className="visual-bottom">
                <span>WEB DEVELOPMENT</span>
                <span>DIGITAL MARKETING</span>
              </div>
            </div>

            <div className="floating-card float-one">
              <span className="float-icon">↗</span>
              <div>
                <strong>Online Growth</strong>
                <small>Build your presence</small>
              </div>
            </div>

            <div className="floating-card float-two">
              <span className="float-icon">✦</span>
              <div>
                <strong>Creative Ideas</strong>
                <small>Made for your brand</small>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee">
          <div className="marquee-track">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>
                WEBSITE DEVELOPMENT ✦ DIGITAL MARKETING ✦ SEO ✦
                SOCIAL MEDIA ✦ BUSINESS GROWTH ✦
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>Turning ideas into <span className="gradient-text">digital reality.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <div className="profile-symbol">P.</div>
              <h3>Hi, I'm Punit Raval.</h3>
              <p className="about-role">Web Developer & Digital Marketing Enthusiast</p>
              <p>
                I am passionate about creating digital experiences that
                help businesses build their online identity and connect
                with more customers.
              </p>
              <a
                href="https://instagram.com/punit.21__"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Follow my journey ↗
              </a>
            </div>

            <div className="about-info">
              <div className="info-box">
                <span>01</span>
                <h3>Creative Design</h3>
                <p>Beautiful and user-friendly digital experiences.</p>
              </div>
              <div className="info-box">
                <span>02</span>
                <h3>Smart Strategy</h3>
                <p>Practical solutions for business growth.</p>
              </div>
              <div className="info-box">
                <span>03</span>
                <h3>Client Focus</h3>
                <p>Clear communication and project support.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section services-section" id="services">
          <div className="section-heading">
            <p className="eyebrow">02 / WHAT I DO</p>
            <h2>Services that move <span className="gradient-text">you forward.</span></h2>
            <p className="section-description">
              Everything your business needs to build a strong online presence.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-top">
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-number">0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="service-link"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, service: service.title }))
                  }
                >
                  Discuss Project ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="section work-section" id="work">
          <div className="section-heading">
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>Ideas made <span className="gradient-text">visible.</span></h2>
            <p className="section-description">
              A showcase of website and marketing concepts.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-preview ${project.color}`}>
                  <span className="project-preview-icon">{project.icon}</span>
                  <span className="project-preview-name">PUNIT DIGITAL</span>
                  <span className="project-preview-number">{project.number}</span>
                </div>
                <div className="project-details">
                  <p>{project.category}</p>
                  <h3>{project.title}</h3>
                  <span>{project.desc}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="portfolio-note">
            Note: These are showcase concepts. Add your completed client projects here.
          </p>
        </section>

        {/* CTA */}
        <section className="cta-section section">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Let's create something <span className="gradient-text">amazing.</span></h2>
          <p>Have an idea? Let's discuss how we can grow your business online.</p>
          <a href="#contact" className="primary-btn">Let's Work Together ↗</a>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">04 / GET IN TOUCH</p>
            <h2>Let's talk about <span className="gradient-text">your project.</span></h2>
            <p className="section-description">
              Fill in your details. Your inquiry will open directly in WhatsApp.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <h3>Let's connect.</h3>
              <p>
                Whether you need a website, marketing or a fresh digital
                strategy, I'm ready to hear your ideas.
              </p>

              <a href="mailto:Punitraval6553@gmail.com" className="contact-item">
                <span>✉</span>
                <div>
                  <small>EMAIL ME</small>
                  <strong>Punitraval6553@gmail.com</strong>
                </div>
              </a>

              <a
                href="https://wa.me/917573909432"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span>☏</span>
                <div>
                  <small>WHATSAPP</small>
                  <strong>+91 75739 09432</strong>
                </div>
              </a>

              <a
                href="https://instagram.com/punit.21__"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span>◎</span>
                <div>
                  <small>INSTAGRAM</small>
                  <strong>@punit.21__</strong>
                </div>
              </a>
            </div>

            <form className="inquiry-form" onSubmit={submitInquiry}>
              <h3>Send a project inquiry</h3>

              <label>Your Name *</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />

              <label>Mobile Number *</label>
              <input
                type="tel"
                placeholder="Enter your mobile number"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                pattern="[0-9+\-\s]{10,15}"
                title="Enter a valid mobile number"
                required
              />

              <label>What service do you need?</label>
              <select
                value={form.service}
                onChange={(e) =>
                  setForm({ ...form, service: e.target.value })
                }
              >
                <option>Website Development</option>
                <option>Digital Marketing</option>
                <option>SEO Optimization</option>
                <option>Social Media</option>
                <option>Google Ads</option>
                <option>Other</option>
              </select>

              <label>Project Details *</label>
              <textarea
                placeholder="Tell me about your project..."
                rows="4"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                required
              />

              <button className="submit-btn" type="submit">
                Send Inquiry on WhatsApp ↗
              </button>
              <small className="form-note">
                WhatsApp will open with your inquiry. Press Send there to submit it.
              </small>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          <span className="logo-icon">P.</span>
          <span>PUNIT<span className="blue">DIGITAL</span></span>
        </a>
        <p>Building digital experiences that help businesses grow.</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#work">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Punit Digital. All rights reserved.</span>
          <span>Designed with ♥ by Punit Raval</span>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <button
        className="whatsapp-float"
        onClick={() =>
          openWhatsApp("Hello Punit! I am interested in your freelance services.")
        }
        aria-label="Contact on WhatsApp"
      >
        ☎
      </button>
    </div>
  );
}

export default App;
