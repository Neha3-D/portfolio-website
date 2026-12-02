
import React from "react";
import "./styles.css";


const skills = [
  {
    category: "Frontend Development",
    subtitle: "Building the interface",
    items: ["React.js", "Redux Toolkit", "JavaScript", "HTML5", "CSS3", "Axios"]
  },
  {
    category: "Backend Development",
    subtitle: "Powering the application",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"]
  },
  {
    category: "Databases",
    subtitle: "Working with data",
    items: ["MongoDB", "Mongoose", "MySQL", "PostgreSQL"]
  },
  {
    category: "Tools & Core",
    subtitle: "My development toolkit",
    items: ["Git", "GitHub", "VS Code", "Java", "SQL"]
  }
];


const projects = [
  {
    number: "01",
    name: "HomelyHub",
    type: "FULL-STACK WEB APPLICATION",
    description:
      "A rental booking platform where users can explore properties, manage listings, make bookings and plan trips with AI-powered recommendations.",
    tech: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Groq AI"],
    featured: true
  },
  {
    number: "02",
    name: "Task Management System",
    type: "FULL-STACK APPLICATION",
    description:
      "A task management application to create, update, search and organise everyday tasks.",
    tech: ["React", "Node.js", "PostgreSQL"]
  },
  {
    number: "03",
    name: "Quiz Application",
    type: "WEB APPLICATION",
    description:
      "An interactive quiz application with user authentication and score tracking.",
    tech: ["React", "Redux", "Node.js", "MongoDB"]
  },
  {
    number: "04",
    name: "Music Player",
    type: "FRONTEND PROJECT",
    description:
      "A simple music player with playback controls, song selection and speed adjustment.",
    tech: ["HTML", "CSS", "JavaScript"]
  },
  {
    number: "05",
    name: "Calculator App",
    type: "FRONTEND PROJECT",
    description:
      "A calculator supporting arithmetic operations, parentheses and BODMAS.",
    tech: ["HTML", "CSS", "JavaScript"]
  }
];


const education = [
  {
    degree: "Master of Computer Applications",
    shortDegree: "MCA",
    institution: "University of Science and Technology, Meghalaya",
    year: "2023 — 2025",
    result: "CGPA 6.98"
  },
  {
    degree: "Bachelor of Arts — English",
    shortDegree: "BA",
    institution: "Union Christian College, Meghalaya",
    year: "2020 — 2023",
    result: "60.63%"
  }
];


function App() {
  return (
    <main className="portfolio">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          NR<span>.</span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Expertise</a>
          <a href="#projects">Work</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            <span />  OPEN TO ENTRY-LEVEL OPPORTUNITIES
          </p>

          <p className="hero-intro">Hello, I'm</p>

          <h1>
            Neha Rani
            <span>
              Daimary<span className="lavender-dot">.</span>
            </span>
          </h1>

          <div className="hero-bottom">
            <h2>Aspiring Software Developer | MCA Graduate</h2>

            <p>
              I'm an MCA graduate passionate about software development, technology, and creating meaningful digital experiences. 
              I enjoy exploring new technologies, solving problems, and building practical applications. 
              With a curiosity for learning and a drive to improve, I'm excited to contribute my skills and grow as a software developer.
            </p>

           <div className="hero-actions">
  <a href="#projects" className="button-primary">
    Explore my work ↗
  </a>

  <a
    href="/resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="button-text"
  >
    View my resume ↗
  </a>
</div>
=======
            <h1> <em> Hello I'm, <br /></em><em> Neha Rani Daimary</em></h1>
            <p className='heading'><em>Aspiring software Developer | MCA Graduate</em></p>
            <p className="hero-description">I'm an MCA graduate passonate about technologies, web development, frontend develeopment and creating meaningful digital experiences. I enjoy building user-friendly digital experiences, web applications, learning new technologies and developing practical solutions. i'm eager to contribute my knowledge, grow professionally, embrace new challenges and create meaningful digital solutions.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <Arrow /></a>
              <a className="text-link" href="/portfolio-website/resume.pdf" target="_blank" rel="noopener noreferrer">View Resume <Arrow /></a>
            </div>
            <div className="hero-meta">
              <span>BASED IN BENGALURU, INDIA</span>
              <span>PORTFOLIO</span>
            </div>
          </div>
        </div>

        <div className="hero-portrait">

          <img src="/me.jpeg" alt="Neha Rani Daimary" />

<div className="photo-popup">
  <span className="popup-star">✦</span>
  <div>
    <small>HELLO, WORLD! 👋</small>
    <p><code>{"while(learning) { keepGrowing(); }"}</code></p>
    <p>Aspiring developer • Always curious</p>
  </div>
</div>


          <div className="portrait-note">
            <span>BASED IN</span>
            <strong>Bengaluru, India</strong>
          </div>

          <span className="portrait-mark">N° 01</span>
        </div>

        <div className="hero-index">
          DEVELOPER / DESIGN-MINDED / ALWAYS LEARNING
        </div>
      </section>

      
{/* ABOUT */}
<section className="about section" id="about">

  <div className="about-heading">
    <p className="eyebrow">A LITTLE ABOUT ME</p>
    <h2>
      Building my place in the <span>digital world.</span>
    </h2>
  </div>

  <div className="about-box">
    <div className="about-text">
      <p className="about-description">
        I'm an MCA graduate and aspiring MERN Stack Developer with a passion
        for building practical, user-focused web applications. From designing
        responsive interfaces to developing backend functionality, I enjoy the
        process of bringing a design to life, writing the logic behind it and
        figuring out how every piece connects.
      </p>

      <p className="about-description">
        I'm continuously learning, experimenting and working towards
        becoming a developer who creates meaningful digital experiences.
      </p>
    </div>

    <div className="about-discover">
      <p className="eyebrow">BEYOND THE CODE</p>
      <h3>A little more <span>about me.</span></h3>

      <div className="discover-grid">
        <div className="discover-card">
          <span className="discover-icon">✳</span>
          <h4>Creative Mind</h4>
          <span className="discover-hint">Discover more ↗</span>
          <div className="discover-popup">
            I enjoy turning simple ideas into something beautiful, useful
            and meaningful.
          </div>
        </div>

        <div className="discover-card">
          <span className="discover-icon">⌘</span>
          <h4>Problem Solver</h4>
          <span className="discover-hint">Discover more ↗</span>
          <div className="discover-popup">
            I love exploring how things work, solving challenges and
            learning through hands-on projects.
          </div>
        </div>

        <div className="discover-card">
          <span className="discover-icon">↗</span>
          <h4>What's Next</h4>
          <span className="discover-hint">Discover more ↗</span>
          <div className="discover-popup">
            I'm excited to explore new opportunities, collaborate with
            others and grow as a developer.
          </div>
        </div>
      </div>
    </div>
  </div>

</section>



{/* SKILLS */}
<section className="skills section" id="skills">
  <div className="skills-heading">
    <p className="eyebrow">MY TECHNICAL WORLD</p>
    <h2>
      Skills & <span>technologies.</span>
    </h2>
    <p className="skills-intro">
      The tools and technologies I use to turn ideas into working applications.
    </p>
  </div>

  <div className="skills-grid">
    {skills.map((group, index) => (
      <article className="skill-card" key={group.category}>
        <div className="skill-card-top">
          <span className="skill-card-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="skill-card-arrow">↗</span>
        </div>

        <h3>{group.category}</h3>
        <p className="skill-subtitle">{group.subtitle}</p>

        <div className="skill-tags">
          {group.items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </article>
    ))}
  </div>
</section>

      
      {/* PROJECTS */}
      <section className="projects section" id="projects">
        <div className="section-heading">
          <div>
            <h2>
              Things I've <span>built.</span>
            </h2>
          </div>

          <p className="heading-note">
            A COLLECTION OF LEARNING & MAKING
          </p>
        </div>

        
<div className="project-list">
  {projects.map((project) =>
    project.featured ? (
      <article className="project-featured" key={project.number}>
        <div className="featured-info">
          <span className="featured-label">
            FEATURED PROJECT / {project.number}
          </span>

          <p className="project-type">{project.type}</p>
          <h3>{project.name}<span>.</span></h3>

          <p className="project-description">
            {project.description}
          </p>

          <div className="project-tech">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <div className="featured-visual">
          <span className="visual-top">HOMELYHUB / OVERVIEW</span>
          <div className="visual-symbol">H.</div>
          <h4>Find a place.<br />Make it yours.</h4>
          <div className="visual-features">
            <span>01 / Property discovery</span>
            <span>02 / Booking management</span>
            <span>03 / AI trip planning</span>
          </div>
          <span className="visual-bottom">A STAY, MADE SIMPLE.</span>
        </div>
      </article>
    ) : (
      <article className="project-item" key={project.number}>
        <span className="project-number">{project.number}</span>

        <div className="project-main">
          <p className="project-type">{project.type}</p>
          <h3>{project.name}</h3>
          <p className="project-description">
            {project.description}
          </p>

          <div className="project-tech">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <span className="project-arrow">↗</span>
      </article>
    )
  )}
</div>

      </section>

      {/* TRAINING */}
      <section className="training section">
       <div className="section-side" aria-hidden="true"></div>

        <div className="training-content">
          <p className="eyebrow">LEARNING IN PROGRESS</p>

          <h2>
            Growing one line
            <br />
            of code at a time<span>.</span>
          </h2>

          <div className="training-details">
            <div>
              <span>PROGRAM</span>
              <strong>MERN Stack Development</strong>
            </div>

            <div>
              <span>INSTITUTE</span>
              <strong>Emertxe, Bengaluru</strong>
            </div>

            <div>
              <span>STATUS</span>
              <strong>Currently learning</strong>
            </div>
          </div>
        </div>
      </section>

      
{/* EDUCATION */}
<section className="education section" id="education">
  <div className="education-heading">
    <p className="eyebrow">THE ACADEMIC FOUNDATION</p>
    <h2>
      A foundation for <span>what's next.</span>
    </h2>
  </div>

  <article className="education-feature">
    <div className="education-monogram">
      <span>MY DEGREE</span>
      <strong> MCA</strong>
      <span>2023 — 2025</span>
    </div>

    <div className="education-info">
      <p className="eyebrow">POSTGRADUATE EDUCATION</p>
      <h3>Master of Computer Applications</h3>
      <p className="education-institution">
        University of Science and Technology, Meghalaya
      </p>

      <div className="education-bottom">
        <div>
          <span>ACADEMIC RESULT</span>
          <strong>6.98 <small>CGPA</small></strong>
        </div>
        <span className="education-completed">COMPLETED ↗</span>
      </div>
    </div>
  </article>
</section>


      
      {/* CONTACT */}
      <section className="contact section" id="contact">
        <p className="eyebrow">
          HAVE A PROJECT OR AN OPPORTUNITY?
        </p>

        <h2>
          Let's make
          <br />
          <span>something meaningful.</span>
        </h2>

        <div className="contact-details">
          {/* EMAIL */}
          <a
            className="contact-detail"
            href="mailto:neharanidaimary2020@gmail.com"
            data-tooltip="Email me"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm-.4 3-7.1 5.1a.9.9 0 0 1-1 0L4.4 7h15.2ZM4 18V8.5l6.3 4.5a2.9 2.9 0 0 0 3.4 0L20 8.5V18H4Z" />
            </svg>
            <span>neharanidaimary2020@gmail.com</span>
          </a>

          {/* PHONE */}
          <a
            className="contact-detail"
            href="tel:+916002654878"
            data-tooltip="Call me"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.28.55 3.5.55a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.22.19 2.4.55 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z" />
            </svg>
            <span>+91 60026 54878</span>
          </a>

          {/* LOCATION */}
          <a
            className="contact-detail"
            href="https://www.google.com/maps/search/?api=1&query=Bengaluru%2C+India"
            target="_blank"
            rel="noreferrer"
            data-tooltip="Find me here"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>Bengaluru, India</span>
          </a>
        </div>

        <div className="contact-links">
          {/* LINKEDIN — ICON ONLY */}
          <a
            href="https://www.linkedin.com/in/neha-rani-daimary-a01479286/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            data-tooltip="Visit my LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 0H5C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5ZM7.2 20H3.6V9h3.6v11ZM5.4 7.5a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM20.4 20h-3.6v-5.4c0-1.3-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V20H9.3V9h3.45v1.5h.05a3.8 3.8 0 0 1 3.42-1.88c3.66 0 4.33 2.4 4.33 5.52V20Z" />
            </svg>
          </a>

          {/* GITHUB — ICON ONLY */}
          <a
            href="https://github.com/Neha3-D"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            data-tooltip="Explore my GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.01 3.3 1.54.1-.74.39-1.25.7-1.54-2.48-.28-5.1-1.24-5.1-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3 0 4.29-2.62 5.24-5.12 5.52.4.35.75 1.03.75 2.08v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </a>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          NR<span>.</span>
        </a>

        <p>Designed & built with curiosity.</p>

        <span>© 2026 NEHA RANI DAIMARY</span>
      </footer>
    </main>
  );
}

export default App;
