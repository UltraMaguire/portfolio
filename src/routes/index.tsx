import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  Award,
  BookOpen,
  Braces,
  Check,
  Copy,
  Database,
  ExternalLink,
  FlaskConical,
  Github,
  GraduationCap,
  Heart,
  Layers,
  Lightbulb,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Rocket,
  Server,
  Trophy,
  UserRound,
  Wrench,
  X,
} from "lucide-react";
import sculpture from "@/assets/portfolio-sculpture.jpg";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectPreview, Reveal, SectionHeading, SocialButton } from "@/components/portfolio-parts";
import { achievements, profile, projects, sections } from "@/lib/portfolio";

const title = "PORTFOLIO — A.S. HARSHID";
const description =
  "A multidisciplinary student portfolio: projects, creative experiments, skills, achievements, and a curiosity for what comes next.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0 },
    );
    for (const section of sections) {
      const element = document.getElementById(section.toLowerCase());
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setNotice(`Copy this placeholder email: ${profile.email}`);
    }
  }
  const pendingLink = (label: string) =>
    setNotice(
      `${label} has not been added yet. This portfolio uses placeholders until the owner supplies their real details.`,
    );
  const nav = (mobile = false) =>
    sections.map((section) => (
      <a
        key={section}
        href={`#${section.toLowerCase()}`}
        className={`nav-link ${active === section.toLowerCase() ? "active" : ""} ${section === "Contact" && !mobile ? "contact-nav" : ""}`}
        aria-current={active === section.toLowerCase() ? "location" : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {section}
        {section === "Contact" && !mobile && <ArrowUpRight className="ml-2 inline" size={12} />}
      </a>
    ));
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="logo" aria-label="YOUR NAME home">
            <img src={logo} alt="" className="logo-mark" width={190} height={190} />
            {profile.name}
            <span className="text-primary">.</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav()}
          </nav>
          <Button
            className="mobile-toggle"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {nav(true)}
          </motion.nav>
        )}
      </header>
      <main>
        <section id="home" className="hero">
          <motion.img
            src={sculpture}
            width={1536}
            height={1024}
            alt="Black chrome folded sculpture with electric blue and violet reflections"
            className="hero-art"
            animate={reduced ? {} : { scale: [1, 1.025, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            fetchPriority="high"
          />
          <div className="container hero-inner">
            <Reveal>
              <div className="hero-intro">
                <div
                  className="hero-photo"
                  role="img"
                  aria-label="Profile photo placeholder"
                  title="A.S. HARSHID"
                >
                  <UserRound size={20} />
                </div>
                <div className="availability">
                  <span className="status-dot" />
                  Open to possibilities{" "}
                  <span className="text-muted-foreground">· Good to collaborate!</span>
                </div>
              </div>
              <h1>
                Hey, I'm
                <span className="name">
                  {profile.name}
                  <span className="text-foreground">.</span>
                </span>
              </h1>
              <div className="hero-role">
                <span>Multidisciplinary Student</span>
                <i />
                <span>Developer</span>
                <i />
                <span>Creative Thinker</span>
              </div>
              <p className="hero-description">
                Exploring technology, building meaningful projects, experimenting with ideas, and
                continuously learning.
              </p>
              <div className="hero-actions">
                <Button asChild>
                  <a href="#projects">
                    Explore My Work <ArrowUpRight />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={profile.resume} download="A-S-HARSHID-Resume-Sample.pdf">
                    <ArrowDownToLine />
                    Download Resume
                  </a>
                </Button>
              </div>
              <div className="hero-socials">
                <Button variant="ghost" size="icon" asChild>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub profile"
                  >
                    <Github size={18} />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn profile"
                  >
                    <Linkedin size={18} />
                  </a>
                </Button>
                <Button asChild variant="ghost" size="icon">
                  <a href={`mailto:${profile.email}`} aria-label="Send an email" title="Email">
                    <Mail size={18} />
                  </a>
                </Button>
                <span className="social-separator" />
                <span className="hero-note">Curiosity is the starting point.</span>
              </div>
            </Reveal>
          </div>
          <div className="container hero-bottom">
            <a href="#about">
              <ArrowDown size={12} /> SCROLL TO EXPLORE
            </a>
            <span>LEARNING. BUILDING. BECOMING.</span>
          </div>
        </section>
        <section id="about" className="section">
          <div className="container">
            <Reveal>
              <SectionHeading
                number="01"
                label="A little introduction"
                title="More than a single discipline"
              />
              <div className="about-grid">
                <div className="about-copy">
                  <p>
                    I'm <strong>A.S. HARSHID</strong>, a college student with a curious mind and a
                    love for connecting ideas across disciplines.
                  </p>
                  <p>
                    <strong>Curious Explorer</strong> — A person who wants to learn, understand, and
                    experiment with new ideas, technologies, and concepts.
                  </p>
                  <p>
                    <strong>Future Aspirant</strong> — A student with a vision for the future,
                    seeking opportunities to grow, contribute, and make a positive impact in the
                    world.
                  </p>
                  <div className="interest-tags">
                    <span className="tag">Artificial Intelligence and Data Science</span>
                    <span className="tag">Automation and IOT</span>
                    <span className="tag">Sports</span>
                  </div>
                </div>
                <div className="education-block">
                  <div className="education-top">
                    <div className="photo-placeholder" aria-label="Personal photo placeholder">
                      <UserRound size={20} />
                    </div>
                    <div>
                      <div className="small-label">THE PERSON BEHIND THE PROJECTS</div>
                      <p>
                        <img src="/profile.png" alt="Profile" />
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3 text-primary">
                    <GraduationCap size={17} />
                    <span className="text-xs">Currently learning at</span>
                  </div>
                  <h3>{profile.institution}</h3>
                  <p>{profile.education}</p>
                  <p className="mt-2 font-mono text-xs">{profile.years}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <section id="skills" className="section">
          <div className="container">
            <Reveal>
              <SectionHeading
                number="02"
                label="My growing toolkit"
                title="Skills & technologies"
                description="A toolkit that's always evolving. A little learning, a lot of making."
              />
              <div className="skills-grid">
                {[
                  {
                    icon: Braces,
                    name: "Programming Languages",
                    skills: ["HTML", "Python", "CSS"],
                  },
                  {
                    icon: Layers,
                    name: "Frontend Development",
                    skills: ["React", "HTML", "CSS"],
                  },
                  {
                    icon: Server,
                    name: "Backend Development",
                    skills: ["In Progress..."],
                  },
                  {
                    icon: Database,
                    name: "Database Technologies",
                    skills: ["[Postgres-Supabase]"],
                  },
                  {
                    icon: Wrench,
                    name: "Development Tools",
                    skills: ["In Progress..."],
                  },
                  {
                    icon: Lightbulb,
                    name: "Other Skills",
                    skills: ["Communication", "Leadership", "Problem Solving"],
                  },
                ].map(({ icon: Icon, name, skills }) => (
                  <div className="skill-card" key={name}>
                    <Icon className="skill-icon" size={22} />
                    <h3>{name}</h3>
                    <div className="skill-items">
                      {skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
        <section id="projects" className="section">
          <div className="container">
            <Reveal>
              <SectionHeading
                number="03"
                label="From thought to something tangible"
                title="Selected projects"
                description="A few things built with intention, experimentation, and plenty of coffee."
              >
                <a href="#contact" className="text-link">
                  Let's build something <ArrowUpRight size={14} />
                </a>
              </SectionHeading>
              <div className="project-grid">
                {projects.map((project) => (
                  <article className="project-card" key={project.id}>
                    <ProjectPreview kind={project.preview} image={project.image} />
                    <div className="project-body">
                      <div className="project-category">
                        {project.category}{" "}
                        <span className="text-muted-foreground">/ Sample {project.id}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="project-actions">
                        <Button
                          variant="ghost"
                          className="detail-button"
                          onClick={() => setSelected(project)}
                        >
                          View Details <ArrowUpRight size={13} />
                        </Button>
                        <div>
                          <SocialButton
                            label={`Repository for ${project.title}`}
                            onClick={() => pendingLink("Project repository")}
                          >
                            <Github size={14} />
                          </SocialButton>
                          <SocialButton
                            label={`Live demo for ${project.title}`}
                            onClick={() => pendingLink("Project live demo")}
                          >
                            <ExternalLink size={14} />
                          </SocialButton>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
        <section id="ideas" className="section">
          <div className="container">
            <Reveal>
              <SectionHeading
                number="04"
                label="The ideas laboratory"
                title="Ideas & experiments"
                description="Not every idea becomes a project immediately. This is where I document concepts, experiments and things I'd love to build."
              />
              <div className="ideas-grid">
                {[
                  {
                    icon: Lightbulb,
                    title: "Parent - Child Monitoring System",
                    status: "In Progress",
                    className: "",
                    text: "A concept for a system that allows parents to monitor their child's activities and well-being through a connected device or application.",
                    meta: "01 / Prototype",
                  },
                  {
                    icon: FlaskConical,
                    title: "Used Oil ECOM Platform",
                    status: "In Bucket List",
                    className: "status-planning",
                    text: "An idea for an e-commerce platform that facilitates the collection, recycling, and repurposing of used oil, promoting sustainability and environmental responsibility.",
                    meta: "02 / Prototype",
                  },
                  {
                    icon: Rocket,
                    title:
                      "An application to help UPSC aspirants to prepare for the exam, without seacrhing for the resources.",
                    status: "Concept",
                    className: "status-progress",
                    text: "A concept for an application that provides UPSC aspirants with a comprehensive platform to access study materials, resources, and guidance for exam preparation, streamlining their learning process.",
                    meta: "03 / FUTURE PROJECT",
                  },
                ].map(({ icon: Icon, title: ideaTitle, status, className, text, meta }) => (
                  <article className="idea-card" key={status}>
                    <div className="idea-top">
                      <Icon size={23} />
                      <span className={`status-label ${className}`}>{status} · Sample</span>
                    </div>
                    <h3>{ideaTitle}</h3>
                    <p>{text}</p>
                    <div className="idea-meta">{meta}</div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
        <section id="achievements" className="section">
          <div className="container">
            <Reveal>
              <SectionHeading
                number="05"
                label="Small steps, meaningful milestones"
                title="Along the way"
                description="A place for the learning experiences and milestones that shape the journey."
              />
              <div>
                {achievements.map((item) => {
                  const Icon =
                    item.icon === "award" ? Award : item.icon === "bookOpen" ? BookOpen : Trophy;
                  return (
                    <div className="achievement-row" key={item.title}>
                      <span className="achievement-year">{item.year}</span>
                      <div className="achievement-icon">
                        <Icon size={17} />
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                      <span className="tag">{item.category}</span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>
        <section id="resume" className="section">
          <div className="container">
            <Reveal>
              <SectionHeading number="06" label="The bigger picture" title="My resume" />
              <div className="resume-layout">
                <div className="resume-copy">
                  <h3>The journey, on a page.</h3>
                  <p>
                    Education, projects, experiences, and interests.
                    <br />A closer look at where I've been and what comes next.
                  </p>
                  <Button asChild>
                    <a href={profile.resume} download="YOUR-NAME-Resume-Sample.pdf">
                      <ArrowDownToLine />
                      Download Resume <span className="opacity-60 text-[10px]">PDF · Sample</span>
                    </a>
                  </Button>
                  <p className="updated">LAST UPDATED: [MONTH, YEAR]</p>
                </div>
                <a
                  className="resume-preview"
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open sample resume PDF"
                >
                  <div className="resume-sheet">
                    <h4>YOUR NAME</h4>
                    <p>STUDENT · DEVELOPER · CREATIVE THINKER</p>
                    <h5>ABOUT / [YOUR INTRODUCTION]</h5>
                    <div className="resume-line" />
                    <div className="resume-line" />
                    <div className="resume-line short" />
                    <h5>EDUCATION / [YOUR COLLEGE]</h5>
                    <div className="resume-line" />
                    <div className="resume-line short" />
                    <h5>PROJECTS / [YOUR WORK]</h5>
                    <div className="resume-line" />
                    <div className="resume-line" />
                    <p className="mt-3">PLACEHOLDER RESUME</p>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>
        </section>
        <section id="contact" className="contact">
          <div className="container">
            <Reveal>
              <div className="contact-grid">
                <div>
                  <p className="eyebrow">
                    <span>07</span> / START A CONVERSATION
                  </p>
                  <h2>
                    Good things start
                    <br />
                    with a <span className="text-primary">hello.</span>
                  </h2>
                  <p className="contact-intro">
                    Have an idea, an opportunity, or just something interesting to share? I'd love
                    to hear from you.
                  </p>
                </div>
                <div className="contact-links">
                  <div className="contact-item">
                    <Mail size={18} />
                    <div>
                      <label>EMAIL</label>
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={copied ? "Email copied" : "Copy email"}
                      title={copied ? "Copied!" : "Copy email"}
                      onClick={copyEmail}
                    >
                      {copied ? <Check className="text-success" /> : <Copy />}
                    </Button>
                    <span className="sr-only" role="status">
                      {copied ? "Email copied to clipboard" : ""}
                    </span>
                  </div>
                  <div className="contact-item">
                    <Phone size={18} />
                    <div>
                      <label>PHONE</label>
                      <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
                    </div>
                    <ArrowUpRight size={16} />
                  </div>
                  <div className="contact-item">
                    <Linkedin size={18} />
                    <div>
                      <label>LINKEDIN</label>
                      <a
                        className="social-address"
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        linkedin.com/in/harshid-a-s-666862218
                      </a>
                    </div>
                    <Button variant="ghost" size="icon" asChild>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open LinkedIn profile"
                        title="Open LinkedIn profile"
                      >
                        <ArrowUpRight />
                      </a>
                    </Button>
                  </div>
                  <div className="contact-item">
                    <Github size={18} />
                    <div>
                      <label>GITHUB</label>
                      <a
                        className="social-address"
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        github.com/UltraMaguire
                      </a>
                    </div>
                    <Button variant="ghost" size="icon" asChild>
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open GitHub profile"
                        title="Open GitHub profile"
                      >
                        <ArrowUpRight />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <a href="#home" className="logo">
              <span className="logo-mark">{"</>"}</span>
              {profile.name}
              <span className="text-primary">.</span>
            </a>
            <nav className="footer-links" aria-label="Footer navigation">
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#ideas">Ideas</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="flex gap-1 text-muted-foreground">
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Footer GitHub"
                  title="Footer GitHub"
                >
                  <Github />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Footer LinkedIn"
                  title="Footer LinkedIn"
                >
                  <Linkedin />
                </a>
              </Button>
              <Button variant="ghost" asChild size="icon">
                <a href="#home" aria-label="Back to top" title="Back to top">
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </span>
            <span>
              Designed and built with curiosity. <Heart size={10} className="text-primary" />
            </span>
          </div>
        </div>
      </footer>
      <Dialog
        open={notice !== null}
        onOpenChange={(open) => {
          if (!open) setNotice(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>A detail still to come.</DialogTitle>
            <DialogDescription className="pt-3 leading-relaxed">{notice}</DialogDescription>
          </DialogHeader>
          <Button onClick={() => setNotice(null)} className="mt-2">
            Got it <Check />
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <p className="small-label">SAMPLE PROJECT {selected.id}</p>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{selected.description}</DialogDescription>
              </DialogHeader>
              <ProjectPreview kind={selected.preview} />
              <div>
                <h3 className="text-sm font-semibold mb-2">[The story behind your project]</h3>
                <p className="text-muted-foreground text-xs leading-7">
                  [Describe the problem, your role, the approach you took, and what you learned. Add
                  your real screenshots and results here.]
                </p>
                <div className="project-tags">
                  {selected.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelected(null);
                    pendingLink("Project repository");
                  }}
                >
                  <Github />
                  Repository
                </Button>
                <Button
                  onClick={() => {
                    setSelected(null);
                    pendingLink("Project live demo");
                  }}
                >
                  Live demo <ArrowUpRight />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
