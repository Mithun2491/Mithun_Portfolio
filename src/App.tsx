import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  Code2,
  Network,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { portfolio } from "./data/portfolio";
import Cursor from "./components/Cursor";

type Project = (typeof portfolio.projects)[number];
type GitHubRepo = { id: number; name: string; description: string | null; language: string | null; updated_at: string; html_url: string; fork: boolean };
type GitHubData = { publicRepos: number; followers: number; languages: string[]; repos: GitHubRepo[] };

const navItems = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
] as const;

const featureNames = new Set([
  "Personal Wiki MCP",
  "AuraReflect",
  "Study Buddy — SimplyDoc",
  "Knowledge RAG",
  "YouTube Study Agent",
  "VeggieLedger — காய்கறிக் கடை கணக்கு",
  "Code Completion Plugin",
  "Inkpad Plugin",
]);

function projectUrl(project: Project, key: "github" | "live") {
  return (project as Partial<Record<"github" | "live", string>>)[key];
}

function ProjectLinks({ project }: { project: Project }) {
  const github = projectUrl(project, "github");
  const live = projectUrl(project, "live");
  if (!github && !live) return null;
  return (
    <div className="project-links">
      {github && <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>}
      {live && <a href={live} target="_blank" rel="noreferrer">Visit site <ExternalLink size={13} /></a>}
    </div>
  );
}

function Tags({ project }: { project: Project }) {
  return project.tech.length ? <div className="tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div> : null;
}

function initials(name: string) {
  return name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((word) => word[0]).join("");
}

function ProjectImage({ project, eager }: { project: Project; eager: boolean }) {
  const [failed, setFailed] = useState(false);
  return <div className={`project-image${failed ? " image-fallback" : ""}`}>
    {failed ? <span aria-label={`${project.name} image unavailable`}>{initials(project.name)}</span> : <img src={project.image} alt={project.alt} width="310" height="310" loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />}
  </div>;
}

function ProjectCard({ project, large = false, eager = false, index = 0 }: { project: Project; large?: boolean; eager?: boolean; index?: number }) {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const tilt = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateX.set(((event.clientY - rect.top) / rect.height - .5) * -8);
    rotateY.set(((event.clientX - rect.left) / rect.width - .5) * 8);
  };
  return (
    <motion.article className={large ? "project project-large" : "project"} style={{ rotateX, rotateY }} onPointerMove={tilt} onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }} initial={reducedMotion ? false : { opacity: .85, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .45, delay: Math.min(index * .04, .2), ease: [0.16, 1, .3, 1] }}>
      <div className="project-topline"><span className="status">{project.name === "Karpathy YouTube Recommendation" ? "Experimental / Not Deployed" : project.status}</span><ArrowUpRight aria-hidden="true" size={18} /></div>
      <ProjectImage project={project} eager={eager} />
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <Tags project={project} />
      <ProjectLinks project={project} />
    </motion.article>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.section
      id={id}
      className="section"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div className="section-heading" initial={reducedMotion ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .45, ease: [0.16, 1, .3, 1] }}><span>{title}</span><motion.i initial={reducedMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: .6, ease: [0.16, 1, .3, 1] }} /></motion.div>
      {children}
    </motion.section>
  );
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * .12);
    y.set((event.clientY - rect.top - rect.height / 2) * .12);
  };
  return <motion.div className="magnetic" style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}

function GitHubSection() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const key = "mithun-github-profile-v1";
    const cached = sessionStorage.getItem(key);
    if (cached) {
      try {
        const parsed = JSON.parse(cached) as { expires: number; data: GitHubData };
        if (parsed.expires > Date.now()) {
          setData(parsed.data);
          setLoaded(true);
          return;
        }
      } catch { sessionStorage.removeItem(key); }
    }
    let cancelled = false;
    (async () => {
      try {
        const [profileResponse, reposResponse] = await Promise.all([
          fetch("https://api.github.com/users/Mithun2491"),
          fetch("https://api.github.com/users/Mithun2491/repos?per_page=100&sort=updated"),
        ]);
        if (!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub API unavailable");
        const profile = await profileResponse.json() as { public_repos: number; followers: number };
        const repos = await reposResponse.json() as GitHubRepo[];
        const languages = Object.entries(repos.filter((repo) => !repo.fork && repo.language).reduce<Record<string, number>>((counts, repo) => ({ ...counts, [repo.language!]: (counts[repo.language!] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([language]) => language);
        const candidates = repos.filter((repo) => !repo.fork).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
        const described = candidates.filter((repo) => repo.description);
        const githubData = { publicRepos: profile.public_repos, followers: profile.followers, languages, repos: (described.length >= 6 ? described : candidates).slice(0, 6) };
        if (!cancelled) {
          setData(githubData);
          sessionStorage.setItem(key, JSON.stringify({ expires: Date.now() + 30 * 60 * 1000, data: githubData }));
        }
      } catch { if (!cancelled) setData(null); }
      finally { if (!cancelled) setLoaded(true); }
    })();
    return () => { cancelled = true; };
  }, []);

  const projectRepos = portfolio.projects.filter((project) => "github" in project).map((project) => ({ name: project.name, url: project.github }));
  const featuredRepos = portfolio.projects.filter((project) => project.featured && "github" in project).map((project) => ({ name: project.name, url: project.github }));
  const recent = data?.repos.filter((repo) => projectRepos.some((project) => project.url === repo.html_url)).slice(0, 4) ?? [];
  return <Section id="github" title="Open source and GitHub">
    <p className="github-intro">Live from my public GitHub profile.</p>
    <div className="github-skills">
      <article className="github-row"><h3>Profile</h3><div>{data && <span className="github-value">{data.publicRepos} public repos</span>}<a className="github-chip" href={portfolio.contact.github} target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={13} /></a></div></article>
      {data?.languages.length ? <article className="github-row"><h3>Top languages</h3><div>{data.languages.map((language) => <span className="github-chip" key={language}>{language}</span>)}</div></article> : null}
      <article className="github-row"><h3>Featured repos</h3><div>{featuredRepos.map((repo) => <a className="github-chip" href={repo.url} target="_blank" rel="noreferrer" key={repo.name}>{repo.name}</a>)}</div></article>
      {recent.length ? <article className="github-row"><h3>Recently updated</h3><div>{recent.map((repo) => <a className="github-chip" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>{repo.name}<small>{new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(repo.updated_at))}</small></a>)}</div></article> : loaded && data === null ? <article className="github-row"><h3>Recently updated</h3><div><span className="github-value">Available on GitHub</span></div></article> : null}
    </div>
  </Section>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("about");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const featured = useMemo(() => portfolio.projects.filter((project) => featureNames.has(project.name)), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-32% 0px -58%" },
    );
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const updateProgress = () => setScrollProgress(window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const downloadResume = () => {
    const text = [
      portfolio.profile.name,
      portfolio.profile.title,
      "",
      portfolio.profile.positioning,
      "",
      "Experience",
      ...portfolio.experience.map((item) => `${item.company} — ${item.role} (${item.period})\n${item.description}`),
      "",
      "Selected projects",
      ...portfolio.projects.map((item) => `${item.name}: ${item.description}`),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "Mithun-Kannan-Resume.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Cursor />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <motion.span className="nav-progress" style={{ scaleX: scrollProgress }} />
        <a href="#top" className="wordmark" aria-label="Mithun Kannan, home">MK<span>.</span></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([id, label]) => <a key={id} className={active === id ? "active" : ""} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? "light" : "dark"} theme`}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label="Toggle menu">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>}
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="hero-copy">
            <motion.div className="hero-kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>Python Backend Developer</motion.div>
            <h1><motion.span className="hero-line" initial={{ opacity: 0, y: "100%" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, ease: [0.16, 1, .3, 1] }}>Mithun</motion.span><motion.em className="hero-line" initial={{ opacity: 0, y: "100%" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .08, ease: [0.16, 1, .3, 1] }}>Kannan.</motion.em></h1>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, delay: .16 }}>Python backend developer building reliable APIs, AI-powered applications, knowledge systems, and practical developer tools.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, delay: .24 }}>
              <Magnetic><a className="button button-primary" href="#projects">View projects <ArrowDownRight size={17} /></a></Magnetic>
              <Magnetic><button className="button button-secondary" onClick={downloadResume}>Download resume <Download size={16} /></button></Magnetic>
            </motion.div>
            <motion.div className="hero-links" aria-label="Profile links" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, delay: .3 }}>
              <a href={portfolio.contact.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={portfolio.contact.x} target="_blank" rel="noreferrer">X</a>
              <a href={portfolio.contact.email.startsWith("[") ? "#contact" : `mailto:${portfolio.contact.email}`}>Email</a>
            </motion.div>
          </div>
          <div className="hero-media">
            {heroImageFailed ? <span className="hero-image-fallback" aria-label="Mithun Kannan image unavailable">MK</span> : <img src={portfolio.profile.image} alt="Mithun Kannan" width="1312" height="1199" loading="eager" decoding="async" onError={() => setHeroImageFailed(true)} />}
          </div>
        </section>

        <Section id="about" title="About">
          <div className="about-grid"><h2>Built for work that needs to <em>hold up.</em></h2><div><p className="lead">{portfolio.profile.positioning}</p><p>I focus on the backend systems and product foundations that make useful software dependable—from REST APIs and data workflows to AI-assisted knowledge experiences.</p></div></div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="experience-list">{portfolio.experience.map((item) => <article className="experience" key={item.company}><div><h3>{item.company}</h3><p>{("project" in item && item.project) || item.role}</p></div><div><span>{item.period}</span><p>{item.description}</p>{item.responsibilities.length > 0 && <ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>}</div></article>)}</div>
        </Section>

        <Section id="projects" title="Featured projects">
          <div className="featured-grid">{featured.map((project, index) => <ProjectCard key={project.name} project={project} large={index === 0} eager={index < 2} index={index} />)}</div>
        </Section>

        <ProjectCollection id="ai" title="AI & Knowledge Engineering" category="AI & Knowledge Engineering" />
        <ProjectCollection id="tools" title="Developer Tools" category="Developer Tools & Open Source" />
        <ProjectCollection id="web" title="Web Applications" category="Web Applications & Products" />
        <ProjectCollection id="backend" title="Backend Engineering" category="Backend Engineering" />

        <GitHubSection />

        <Section id="skills" title="Technical skills">
          <div className="skills-grid">{Object.entries(portfolio.skills).map(([group, skills]) => <article className="skill-group" key={group}><h3>{group.replace(/([A-Z])/g, " $1")}</h3><div>{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
        </Section>

        <Section id="education" title="Education & certifications">
          <div className="education-grid"><div><h3>Education</h3>{portfolio.education.map((item) => <p key={item.institution}><strong>{item.qualification}</strong><br />{item.institution}<br /><span>{item.period}</span></p>)}</div><div><h3>Certifications</h3>{portfolio.certifications.map((item) => <p key={item}>{item}</p>)}</div></div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="contact"><h2>Let’s build something <em>useful.</em></h2><p>For backend systems, AI applications, or developer tooling, get in touch.</p><div className="contact-actions"><a className="button button-primary" href={portfolio.contact.github} target="_blank" rel="noreferrer">GitHub <Code2 size={16} /></a><a className="button button-secondary" href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <Network size={16} /></a><a className="button button-secondary" href={portfolio.contact.x} target="_blank" rel="noreferrer">X</a>{!portfolio.contact.email.startsWith("[") && <a className="button button-secondary" href={`mailto:${portfolio.contact.email}`}>Email <Mail size={16} /></a>}</div></div>
        </Section>
      </main>
      <footer><span>© {new Date().getFullYear()} {portfolio.profile.name}</span><a href="#top">Back to top <ArrowUpRight size={14} /></a></footer>
    </>
  );
}

function ProjectCollection({ id, title, category }: { id: string; title: string; category: Project["category"] }) {
  const projects = portfolio.projects.filter((project) => project.category === category && !featureNames.has(project.name));
  if (!projects.length) return null;
  return <Section id={id} title={title}><div className="project-list">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div></Section>;
}
