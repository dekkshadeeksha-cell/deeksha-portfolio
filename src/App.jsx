import { useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Heart,
  Layers3,
  Linkedin,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

const profile = {
  name: "Deeksha BV",
  location: "Bangalore / Hassan, Karnataka",
  email: "dekkshadeeksha@gmail.com",
  phone: "+91 91132 59185",
  github: "https://github.com/dekkshadeeksha-cell",
  linkedin:
    "https://www.linkedin.com/in/deeksha-bv-23935b292?utm_source=share_via&utm_content=profile&utm_medium=member_android",
};

const skills = [
  {
    title: "Programming",
    icon: Code2,
    items: ["Python", "Java"],
  },
  {
    title: "Web technologies",
    icon: Layers3,
    items: ["HTML", "CSS"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["MySQL"],
  },
  {
    title: "Tools & technologies",
    icon: BriefcaseBusiness,
    items: ["AWS S3", "Machine Learning", "Git", "GitHub", "VS Code", "PyCharm", "Eclipse"],
  },
  {
    title: "Core concepts",
    icon: BookOpen,
    items: ["OOP", "Operating Systems", "Computer Networks"],
  },
];

const projects = [
  {
    number: "01",
    category: "AI · Learning technology · SIH 2026",
    title: "AI Skill Intelligence Platform",
    description:
      "An AI-enabled learning platform with iGOT Karmayogi integration. It profiles role-based skills, identifies competency gaps and recommends personalized courses using TF-IDF and cosine similarity.",
    detail:
      "Includes automated quiz and MCQ generation from uploaded PDF, PPT and DOCX materials using Google Gemini, plus JWT/RBAC security and progress analytics with Chart.js.",
    stack: [
      "Python",
      "Flask",
      "MySQL",
      "JavaScript",
      "Google Gemini",
      "TF-IDF",
      "Docker",
      "HTML5",
      "CSS3",
    ],
    featured: true,
    icon: Sparkles,
  },
  {
    number: "02",
    category: "Cloud · Web application",
    title: "Organic Product — AWS S3 Cloud Storage",
    description:
      "A web application for storing and managing organic product images and data, using AWS S3 for scalable cloud storage and efficient file upload, retrieval and management.",
    stack: ["AWS S3", "HTML", "CSS", "Web technologies"],
    icon: Database,
  },
  {
    number: "03",
    category: "Java · Application",
    title: "Banking Management System",
    description:
      "A console-based Java application supporting account creation, balance inquiry, deposits, withdrawals, fund transfers and transaction history. Uses OOP concepts and file handling for structured data management.",
    stack: ["Java", "OOP", "File handling"],
    icon: Code2,
  },
  {
    number: "04",
    category: "AI · Machine learning",
    title: "AI-Powered Personalized Learning Path Generator",
    description:
      "An AI-based learning platform that assesses employee skills through role-specific quizzes, identifies competency gaps, recommends relevant learning materials and tracks progress toward competency improvement.",
    stack: ["Python", "AI / ML"],
    icon: BookOpen,
  },
];

const certifications = [
  ["Java Beginner", "Infosys Springboard"],
  ["Introduction to Generative AI Studio", "Simplilearn · SkillUp"],
  ["Getting Started with NodeJS", "Simplilearn · SkillUp"],
  ["Certificate of Appreciation — Top 150 Teams", "Smart India Hackathon 2026 · Internal"],
];

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number}</span> / {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Deeksha BV, home">
          deeksha<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {[
            ["About", "#about"],
            ["Education", "#education"],
            ["Skills", "#skills"],
            ["Projects", "#projects"],
            ["Journey", "#journey"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="./Deeksha-BV-Resume.pdf" download>
            Resume <Download size={14} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-code" aria-hidden="true">
            <span>01&nbsp; <b>from</b> flask <b>import</b> Flask</span>
            <span>02&nbsp; <b>class</b> SkillIntelligencePlatform:</span>
            <span>03&nbsp;&nbsp;&nbsp;&nbsp;recommend_courses(role, skills)</span>
            <span>04&nbsp; <b>return</b> personalized_learning_path</span>
          </div>
          <div className="hero-copy">
            <p className="hero-greeting">HELLO, I’M</p>
            <h1>Deeksha <span>BV</span></h1>
            <h2 className="hero-role">Aspiring Software Developer</h2>
            <p className="hero-intro">
              MCA student exploring AI, application development and learning technology. Selected
              among the Top 150 teams at Smart India Hackathon 2026 · Internal.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Discover my work <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href="#contact">
                Get in touch <ArrowRight size={16} />
              </a>
            </div>
            <div className="hero-location">
              <MapPin size={15} strokeWidth={1.7} /> {profile.location}
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <img src="./deeksha-portrait.png" alt="Portrait of Deeksha BV" />
            </div>
            <div className="hero-note">
              <span className="note-icon"><Award size={17} /></span>
              <span>SMART INDIA HACKATHON<br /><strong>Top 150 · Team TECH SPARK</strong></span>
            </div>
            <span className="visual-orbit orbit-one" />
            <span className="visual-orbit orbit-two" />
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="intro-band" id="about">
          <div className="page-wrap intro-layout">
            <p className="eyebrow"><span>01</span> / A LITTLE ABOUT ME</p>
            <div>
              <h2>
                Technology is most exciting when it helps people <em>learn, grow</em> and do
                more.
              </h2>
              <p className="intro-text">
                I’m pursuing my Master of Computer Applications at Presidency University. Through
                academic and team projects, I’ve explored Java application development, cloud
                storage and AI-powered learning tools. I enjoy turning practical challenges into
                thoughtful software—and I’m always looking to strengthen my skills along the way.
              </p>
              <a className="underlined-link" href="#journey">
                A little more about my journey <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="content-section page-wrap" id="education">
          <SectionHeading
            number="02"
            eyebrow="EDUCATION"
            title="Learning, step by step."
            description="A foundation in computer applications, with postgraduate study underway."
          />
          <div className="education-grid">
            <article className="education-card education-current">
              <div className="education-topline">
                <span className="small-icon"><GraduationCap size={19} /></span>
                <span className="current-label"><span className="status-dot" /> IN PROGRESS</span>
              </div>
              <p className="degree-type">POSTGRADUATE</p>
              <h3>Master of Computer Applications</h3>
              <p className="institution">Presidency University</p>
              <p className="institution-location">Bangalore, Karnataka</p>
              <div className="education-score"><strong>7.23</strong><span>CGPA · Pursuing</span></div>
            </article>
            <article className="education-card">
              <div className="education-topline">
                <span className="small-icon"><GraduationCap size={19} /></span>
                <span className="degree-type">UNDERGRADUATE</span>
              </div>
              <h3>Bachelor of Computer Applications</h3>
              <p className="institution">VSAMS College</p>
              <p className="institution-location">Hassan, Karnataka</p>
              <div className="education-score"><strong>8.35</strong><span>CGPA</span></div>
            </article>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="page-wrap">
            <SectionHeading
              number="03"
              eyebrow="SKILLS & TOOLKIT"
              title="What I work with."
              description="A practical toolkit built through coursework and hands-on projects."
            />
            <div className="skills-grid">
              {skills.map(({ title, icon: Icon, items }, index) => (
                <article className="skill-card" key={title}>
                  <div className="skill-card-top">
                    <span className="small-icon"><Icon size={18} /></span>
                    <span className="skill-index">0{index + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <div className="skill-tags">
                    {items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section projects-section page-wrap" id="projects">
          <SectionHeading
            number="04"
            eyebrow="SELECTED PROJECTS"
            title="Ideas, made tangible."
            description="A selection of learning and development projects—from core Java applications to AI-assisted platforms."
          />
          <div className="projects-grid">
            {projects.map(({ number, category, title, description, detail, stack, featured, icon: Icon }) => (
              <article className={featured ? "project-card project-featured" : "project-card"} key={number}>
                <div className="project-card-top">
                  <span className="project-number">{number} <span> / 04</span></span>
                  <span className="project-icon"><Icon size={19} /></span>
                </div>
                <p className="project-category">{category}</p>
                <h3>{title}</h3>
                <p className="project-description">{description}</p>
                {detail && <p className="project-detail">{detail}</p>}
                <div className="project-stack">
                  {stack.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="journey-section" id="journey">
          <div className="page-wrap">
            <SectionHeading
              number="05"
              eyebrow="EXPERIENCE & RECOGNITION"
              title="A milestone worth sharing."
              description="Teamwork, a real-world challenge and the energy of building under pressure."
            />
            <article className="experience-card">
              <div className="experience-mark"><Award size={23} /></div>
              <div className="experience-main">
                <div className="experience-meta">
                  <span>SMART INDIA HACKATHON 2026 · INTERNAL</span>
                  <span>16–17 SEPTEMBER 2026</span>
                </div>
                <h3>Top 150 Teams</h3>
                <p className="experience-team">Team TECH SPARK · Presidency Makerspace, Presidency University, Bengaluru</p>
                <p>
                  Selected among the Top 150 teams for developing an innovative, technology-driven
                  solution to real-world challenges. Collaborated with the team to design, present
                  and validate the AI Skill Intelligence Platform (SIH26101) under tight hackathon
                  deadlines.
                </p>
              </div>
              <span className="recognition-stamp"><Check size={14} /> TOP 150</span>
            </article>

            <div className="recognition-row">
              <div className="recognition-heading">
                <span className="small-icon"><Award size={18} /></span>
                <div><p className="eyebrow">CERTIFICATIONS</p><h3>Learning beyond the classroom.</h3></div>
              </div>
              <div className="cert-list">
                {certifications.map(([name, provider]) => (
                  <article className="cert-item" key={name}>
                    <span className="cert-check"><Check size={14} /></span>
                    <div><h4>{name}</h4><p>{provider}</p></div>
                    <ArrowUpRight size={16} className="cert-arrow" />
                  </article>
                ))}
              </div>
            </div>
            <div className="achievement-note">
              <Sparkles size={16} />
              <p><strong>Academic achievement</strong> — Maintained a strong academic record, with 8.35 CGPA in BCA and 7.23 CGPA while pursuing MCA.</p>
            </div>
            <div className="interests-note">
              <span className="eyebrow">AWAY FROM THE SCREEN</span>
              <p>Dance <span>·</span> Reading books <span>·</span> Listening to music</p>
            </div>
          </div>
        </section>

        <section className="resume-section page-wrap" id="resume">
          <div className="resume-card">
            <div className="resume-copy">
              <p className="eyebrow"><span>06</span> / THE FULL PICTURE</p>
              <h2>Want the details<br />in one place?</h2>
              <p>Download my resume for a concise overview of my education, skills and projects.</p>
              <a className="button button-light" href="./Deeksha-BV-Resume.pdf" download>
                Download resume <Download size={16} />
              </a>
            </div>
            <div className="resume-art" aria-hidden="true">
              <div className="resume-paper">
                <span className="paper-line paper-line-short" />
                <span className="paper-line paper-line-title" />
                <span className="paper-rule" />
                <span className="paper-line" /><span className="paper-line" />
                <span className="paper-line paper-line-short" />
                <span className="paper-rule" />
                <span className="paper-line" /><span className="paper-line paper-line-short" />
              </div>
              <span className="resume-art-badge"><Download size={17} /></span>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-wrap contact-wrap">
            <div className="contact-intro">
              <p className="eyebrow"><span>07</span> / CONTACT</p>
              <h2>Have a good idea?<br /><em>Let’s talk.</em></h2>
              <p>I’d love to connect about technology, learning or opportunities to build something useful.</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email} <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="contact-details">
              <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>
                <span className="contact-icon"><Phone size={17} /></span>
                <span><small>PHONE</small><strong>{profile.phone}</strong></span>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="contact-icon"><Linkedin size={17} /></span>
                <span><small>LINKEDIN</small><strong>Connect with me</strong></span>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <span className="contact-icon"><Github size={17} /></span>
                <span><small>GITHUB</small><strong>View my profile</strong></span>
                <ArrowUpRight size={16} className="contact-arrow" />
              </a>
              <div className="contact-location">
                <span className="contact-icon"><MapPin size={17} /></span>
                <span><small>BASED IN</small><strong>{profile.location}</strong></span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-wrap">
        <a className="wordmark" href="#home">deeksha<span>.</span></a>
        <p>Made with curiosity <Heart size={13} /> · {new Date().getFullYear()}</p>
        <a className="back-to-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
      </footer>
    </>
  );
}

export default App;
