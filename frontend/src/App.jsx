import { ArrowDown, ArrowUpRight, Github, Linkedin, Code2, Download, Terminal, Database, BrainCircuit, GraduationCap, BriefcaseBusiness, Trophy, ExternalLink } from "lucide-react";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import Contact from "./components/Contact";
import { profile, skillGroups, projects, education, achievements } from "./data";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Navbar />

      <main>
        <section id="home" className="hero">
          <div className="hero-glow glow-one"></div>
          <div className="hero-glow glow-two"></div>
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="availability"><span></span> OPEN TO OPPORTUNITIES</div>
              <p className="hero-intro">Hello, I'm</p>
              <h1>Piyush Deepak<br/><span>Khodke.</span></h1>
              <h2>Computer Engineer <i>·</i> Developer <i>·</i> AI Enthusiast</h2>
              <p className="hero-description">{profile.summary}</p>
              <div className="hero-actions">
                <a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={17}/></a>
                <a href="/Piyush_Deepak_Khodke_Resume.pdf" download className="button button-outline"><Download size={16}/> Download CV</a>
              </div>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
                <a href={profile.leetcode} target="_blank" rel="noreferrer"><Code2 size={18}/> LeetCode</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="code-window">
                <div className="window-top"><div><b></b><b></b><b></b></div><span>developer.js</span><span className="window-status">● Available</span></div>
                <div className="code-content">
                  <div><span className="line-no">01</span><span className="code-purple">const</span> developer = {"{"}</div>
                  <div><span className="line-no">02</span>&nbsp; name: <span className="code-green">'Piyush Khodke'</span>,</div>
                  <div><span className="line-no">03</span>&nbsp; education: <span className="code-green">'B.Tech Computer Eng.'</span>,</div>
                  <div><span className="line-no">04</span>&nbsp; graduation: <span className="code-orange">2027</span>,</div>
                  <div><span className="line-no">05</span>&nbsp; skills: [</div>
                  <div><span className="line-no">06</span>&nbsp;&nbsp; <span className="code-green">'React'</span>, <span className="code-green">'Node.js'</span>,</div>
                  <div><span className="line-no">07</span>&nbsp;&nbsp; <span className="code-green">'Python'</span>, <span className="code-green">'AI/ML'</span></div>
                  <div><span className="line-no">08</span>&nbsp; ],</div>
                  <div><span className="line-no">09</span>&nbsp; mindset: <span className="code-green">'Always learning'</span></div>
                  <div><span className="line-no">10</span>{"};"}</div>
                  <div className="code-cursor"><span className="line-no">11</span><span className="cursor"></span></div>
                </div>
                <div className="code-footer"><span><Terminal size={14}/> JavaScript</span><span>UTF-8</span><span>Ln 11, Col 1</span></div>
              </div>
              <div className="floating-card floating-card-top"><BrainCircuit size={18}/><span>AI + ML</span></div>
              <div className="floating-card floating-card-bottom"><Database size={18}/><span>Full Stack</span></div>
            </div>
          </div>
          <a href="#about" className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={15}/></a>
        </section>

        <section id="about" className="section">
          <div className="container">
            <SectionHeading eyebrow="01 / ABOUT ME" title="A little about me." description="Curious by nature, driven by problem-solving, and excited by technology that makes a difference." />
            <div className="about-grid">
              <div className="about-copy panel">
                <p>I'm a Computer Engineering student at <strong>Pimpri Chinchwad College of Engineering</strong>, Pune, graduating in 2027. I enjoy turning ideas into practical applications and exploring how software, data, and AI can work together.</p>
                <p>My experience spans full-stack development, REST API integration, database design, machine learning, and Generative AI workflows. I value clean code, continuous learning, and building solutions that solve real problems.</p>
                <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16}/></a>
              </div>
              <div className="stats-grid">
                <div className="stat-card"><strong>8.03</strong><span>Academic CGPA</span></div>
                <div className="stat-card"><strong>99.68</strong><span>MHT-CET percentile</span></div>
                <div className="stat-card"><strong>03</strong><span>Featured projects</span></div>
                <div className="stat-card"><strong>2027</strong><span>Graduation year</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="container">
            <SectionHeading eyebrow="02 / WHAT I WORK WITH" title="Skills & technologies." description="A growing toolkit across software engineering, full-stack development, data, and AI." />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card panel" key={group.title}>
                  <div className="skill-card-top"><span className="skill-index">0{index + 1}</span><Code2 size={19}/></div>
                  <h3>{group.title}</h3>
                  <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects I've built." description="Practical projects combining frontend experiences, backend services, data, and intelligent features." />
            <div className="projects-list">
              {projects.map(project => (
                <article className={`project-card panel ${project.accent}`} key={project.number}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">
                    <span className="eyebrow">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                    <div className="tag-list">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
                  </div>
                  <div className="project-icon"><Code2 size={32}/></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="section section-alt">
          <div className="container">
            <SectionHeading eyebrow="04 / MY JOURNEY" title="Education & experience." description="The learning experiences and milestones shaping my engineering journey." />
            <div className="journey-grid">
              <div>
                <h3 className="subsection-title"><GraduationCap size={20}/> Education</h3>
                <div className="timeline">
                  {education.map(item => (
                    <article className="timeline-item" key={item.institution}>
                      <span className="timeline-dot"></span>
                      <span className="timeline-period">{item.period}</span>
                      <h4>{item.institution}</h4>
                      <p>{item.qualification}</p>
                      <div className="timeline-meta"><span>{item.result}</span><span>{item.location}</span></div>
                    </article>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="subsection-title"><BriefcaseBusiness size={20}/> Experience</h3>
                <article className="experience-card panel">
                  <span className="timeline-period">FEBRUARY 2026</span>
                  <h4>AWS APAC Solutions Architecture Virtual Experience</h4>
                  <p className="muted">Forage · Remote</p>
                  <p>Designed a scalable application hosting architecture using AWS Elastic Beanstalk and worked on cloud cost estimation.</p>
                  <span className="tag">AWS</span> <span className="tag">Cloud Architecture</span>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="achievements" className="section">
          <div className="container">
            <SectionHeading eyebrow="05 / MILESTONES" title="Achievements & recognition." description="A few milestones from academics, innovation challenges, and professional learning." />
            <div className="achievement-grid">
              {achievements.map((item, index) => (
                <article className="achievement-card panel" key={item.title}>
                  <div className="achievement-icon"><Trophy size={20}/></div>
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home"><span className="brand-mark"><Code2 size={18}/></span><span>piyush<span className="brand-dot">.</span></span></a>
          <p>Designed & built by Piyush Khodke · {new Date().getFullYear()}</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
