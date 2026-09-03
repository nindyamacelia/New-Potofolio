import { useState } from "react";
import { Search, ExternalLink, Github, Mail, User, Code2, Briefcase, ChevronRight, X } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  year: string;
  category: string;
  liveUrl: string;
  repoUrl: string;
}

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "UI/UX GDGoC UIN Jakarta",
    description: "Learned how to use Figma and designed a user interface for a simple cashier application; the project was named the best final project UI/UX design.",
    tags: ["Figma", "UI/UX Design", "Frontend"],
    year: "2026",
    category: "Mobile App",
    liveUrl: "https://www.figma.com/design/4RjSC5NSWl7UPAm4MTW0YJ/Group-6---Assignment-WCUIUX-5?node-id=0-1&p=f&t=uIxJxEQqTfHVuMji-0",
    repoUrl: "#",
  },
  {
    id: 2,
    title: "Front-End Engineering Ristek Fasilkom UI",
    description: "Participated in a front-end engineering class organized by Fasilkom UI and designed the user interface for a café website.",
    tags: ["React Native", "CSS", "Node.js", "Next.js"],
    year: "2026",
    category: "Web App",
    liveUrl: "https://sistechstorebynindya.vercel.app/",
    repoUrl: "#",
  },
  {
    id: 3,
    title: "Bis Tracker UIN Jakarta",
    description: "Designed and created an interface to track the location of UIN Jakarta's electric buses by fetching data via a REST API; the project was ultimately recognized as the best in the class.",
    tags: ["Next.js", "React Native", "Vite", "Google Maps", "REST API"],
    year: "2026",
    category: "Mobile App",
    liveUrl: "https://bilis-uinjkt-user-app-olive.vercel.app/",
    repoUrl: "#",
  },
];

const EXPERIENCES: Experience[] = [
{
    id: 1,
    role: "Technews Committee Editor",
    company: "Bidang Pendidikan dan Penelitian (DIKTI), HIMSI UIN Jakarta",
    period: "Aug 2026 – Present",
    description: "Edited technology news content and worked as a videographer, shooting video content for the committee.",
    tech: ["Content Editing", "Videography"],
  },
  {
    id: 2,
    role: "Computer Trainer for Child and Subject Trainer for Children",
    company: "Home Course",
    period: "Jan 2026 – Present",
    description: "Training children to learn and practice basic computer skills, and assisting them with their elementary school coursework.",
    tech: ["Microsoft Word", "Typing, Basic Computer Skills, Knowledge, Math, English"],
  },
  {
    id: 3,
    role: "Building First Automation Hacking Pipeline",
    company: "GDGoC (Google Developer on Campus) UIN Jakarta",
    period: "Jul 2026",
    description: "Learned the basics of ethical hacking and performed website exploitation using specific code, scripts, and tools to take advantage of security gaps and vulnerabilities.",
    tech: ["Ethical Hacking", "Web Security", "Scripting"],
  },
  {
    id: 4,
    role: "SISTECH (Sisters in Tech) Mentee – Front-End Engineering",
    company: "RISTEK Fakultas Ilmu Komputer, Universitas Indonesia",
    period: "Jun 2026 – Agst 2026",
    description: "Implemented mapping concepts to display data, search/filter features, conditional rendering, React controlled forms, and reusable components deployed to Vercel; developed an e-commerce front-end consuming product, store, category, and brand data from third-party APIs via the Fetch API; and built a website with features supporting 'Safer Spaces for Women'.",
    tech: ["React", "Next.js", "Fetch API", "Vercel"],
  },
  {
    id: 5,
    role: "PDD Division Member / Head",
    company: "UKM Dapur Seni UIN Jakarta",
    period: "2026 – Present",
    description: "Practiced vocals and musical instruments, served as Head of the PDD (Publication, Design, and Documentation) Division during the annual music festival, and helped manage the organization's yearly events.",
    tech: ["Leadership", "Design", "Documentation"],
  },
  {
    id: 6,
    role: "Best Final Project – UI/UX Weekly Class",
    company: "GDGoC (Google Developer on Campus) UIN Jakarta",
    period: "Jan 2026 – Feb 2026",
    description: "Learned to redesign a point-of-sale application, mapped out the complete user flow from login to home page, and pitched the final design results.",
    tech: ["Figma", "UI/UX Design", "Prototyping"],
  },
  {
    id: 7,
    role: "Event Organizer Training Camp",
    company: "HIMSI (Himpunan Mahasiswa Sistem Informasi) UIN Jakarta",
    period: "Dec 2025",
    description: "Appointed as project lead for a training on organizing the MAKRAB event, helped the team prepare the rundown, budget plan (RAB), and sponsorship proposals, monitored the team's progress, and learned effective debating skills.",
    tech: ["Event Planning", "Leadership", "Budgeting"],
  },
  {
    id: 8,
    role: "Orphanage Volunteer",
    company: "Panti Asuhan Aksi Nyata by @Baktikuu.id",
    period: "Nov 2025",
    description: "Packed gifts for the children, planted succulents together with them, and shared food and gifts with the orphanage residents.",
    tech: ["Volunteering", "Community Service"],
  },
  {
    id: 9,
    role: "Data Analysis for Marketing Support (Internship)",
    company: "PT. Kita Borneo Kompeten",
    period: "Jul 2024 – Dec 2024",
    description: "Compiled data of Prakerja training participants, gathered population data from various sources, created business proposals, and assisted customers with technical issues via WhatsApp.",
    tech: ["Data Analysis", "Microsoft Excel", "Customer Support"],
  },
  {
    id: 10,
    role: "Videography Extracurricular",
    company: "SMK Negeri 6 Jakarta",
    period: "2022 – 2023",
    description: "Learned proper video shooting techniques, filmed school activities, wrote simple scripts, and edited videos using Adobe Premiere, CapCut, and Alight Motion while collaborating with a production team.",
    tech: ["Adobe Premiere", "CapCut", "Alight Motion", "Videography"],
  },
  {
    id: 11,
    role: "Introduction to Office Automation and Internet",
    company: "Binus Center Bintaro",
    period: "Jun 2022 – Jul 2022",
    description: "Learned Microsoft Word shortcuts and proper usage techniques, studied Excel formulas (SUM, IF, AVERAGE, MAX, MIN, etc.), and created digital presentations using PowerPoint.",
    tech: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
  },
];

const CATEGORIES = ["All", "Web App", "Mobile App"];

// ─── Reusable Components ──────────────────────────────────────────────────────

function InputField({
  label,
  id,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground/80 tracking-wide uppercase">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`bg-input-background border text-foreground placeholder-muted-foreground px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary transition-colors ${
          error ? "border-destructive" : "border-border focus:border-primary"
        }`}
        style={{ borderRadius: 0 }}
      />
      {error && <span className="text-xs text-destructive font-semibold">{error}</span>}
    </div>
  );
}

function TextAreaField({
  label,
  id,
  value,
  onChange,
  error,
  placeholder,
  rows = 5,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground/80 tracking-wide uppercase">
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`bg-input-background border text-foreground placeholder-muted-foreground px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none ${
          error ? "border-destructive" : "border-border focus:border-primary"
        }`}
        style={{ borderRadius: 0 }}
      />
      {error && <span className="text-xs text-destructive font-semibold">{error}</span>}
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="text-xs font-semibold px-2 py-0.5 border border-border text-muted-foreground">
      {label}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-card border border-border p-6 flex flex-col gap-4 group hover:border-primary/50 transition-colors rounded-[10px]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-primary tracking-widest uppercase">{project.category}</span>
          <h3 className="text-lg font-black mt-1 leading-tight">
            {project.title}
          </h3>
        </div>
        <span className="text-xs font-semibold text-muted-foreground shrink-0">{project.year}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>
      <div className="flex gap-4 mt-auto pt-2 border-t border-border">
        <a
          href={project.liveUrl}
          className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          <ExternalLink size={13} />
          Live
        </a>
      </div>
    </article>
  );
}

function ExperienceItem({ exp }: { exp: Experience }) {
  return (
    <article className="bg-card border border-border p-6 flex flex-col gap-4 group hover:border-primary/50 transition-colors rounded-[10px]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Career</span>
          <h3 className="text-lg font-black mt-1 leading-tight">
            {exp.role}
          </h3>
          <span className="text-primary text-sm font-bold">{exp.company}</span>
        </div>
        <span className="text-xs font-semibold text-muted-foreground shrink-0">{exp.period}</span>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>

      <div className="flex flex-wrap gap-2">
        {exp.tech.map((t) => (
          <Tag key={t} label={t} />
        ))}
      </div>
    </article>
  );
}

function NavItem({
  label,
  href,
  active,
  onClick,
}: {
  label: string;
  href: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onClick();
        setTimeout(() => document.getElementById("section-tabs")?.scrollIntoView({ behavior: "smooth" }), 50);
      }}
      className={`text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      }`}
         >
      {label}
    </a>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState<"projects" | "experience" | "contact">("projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const [form, setForm] = useState<FormData>({ name: "", email: "", subject: "", message: "" });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof FormData) => (val: string) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    if (formErrors[field]) setFormErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateForm = (): boolean => {
    const errors: FormErrors = {};
    if (!form.name.trim()) errors.name = "Name is required";
    if (!form.email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email";
    if (!form.subject.trim()) errors.subject = "Subject is required";
    if (!form.message.trim()) errors.message = "Message is required";
    else if (form.message.trim().length < 20) errors.message = "Message must be at least 20 characters";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    }
  };

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Nav ── */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-primary flex items-center justify-center">
              <Code2 size={14} className="text-primary-foreground" />
            </div>
            <span className="font-black text-sm tracking-tight">
              NIN.DEV
            </span>
          </div>
          <nav className="flex items-center gap-6">
            <NavItem label="Projects" href="#projects" active={activeSection === "projects"} onClick={() => setActiveSection("projects")} />
            <NavItem label="Experience" href="#experience" active={activeSection === "experience"} onClick={() => setActiveSection("experience")} />
            <NavItem label="Contact" href="#contact" active={activeSection === "contact"} onClick={() => setActiveSection("contact")} />
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-end">
            <div>
              <p className="text-xs font-bold text-primary tracking-widest uppercase mb-4">
                Information System Student · Jakarta, Indonesia
              </p>
              <h1
                className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-6"
                             >
                <span className="text-primary">Nindya</span><br />
                <span>Nova</span><br />
                <span>Macelia</span>
              </h1>
              <p className="text-muted-foreground text-base md:text-lg max-w-lg leading-relaxed">
                Information System student based in Jakarta. I am highly enthusiastic about technology, particularly programming; I enjoy learning about front-end and back-end development as well as cybersecurity.
              </p>
            </div>
            <div className="hidden md:flex flex-col gap-2 text-right">
              <span className="text-4xl font-black text-primary">3</span>
              <span className="text-xs font-semibold text-muted-foreground">Projects</span>
              <span className="text-4xl font-black mt-4 text-primary">3</span>
              <span className="text-xs font-semibold text-muted-foreground">Companies</span>
              <span className="text-4xl font-black mt-4 text-primary">3+</span>
              <span className="text-xs font-semibold text-muted-foreground">Years Exp.</span>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => { setActiveSection("projects"); setTimeout(() => document.getElementById("section-tabs")?.scrollIntoView({ behavior: "smooth" }), 50); }}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-bold hover:bg-primary/90 transition-colors cursor-pointer"
              style={{ borderRadius: 10 }}
            >
              View Projects <ChevronRight size={14} />
            </button>
            <button
              onClick={() => { setActiveSection("contact"); setTimeout(() => document.getElementById("section-tabs")?.scrollIntoView({ behavior: "smooth" }), 50); }}
              className="flex items-center gap-2 border border-border text-foreground px-5 py-2.5 text-sm font-bold hover:border-primary/50 transition-colors cursor-pointer"
              style={{ borderRadius: 10 }}
            >
              Get in Touch <Mail size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ── Section Tabs ── */}
      <div id="section-tabs" className="border-b border-border bg-secondary/30">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex">
            {(["projects", "experience", "contact"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setActiveSection(s)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-bold capitalize border-b-2 transition-colors ${
                  activeSection === s
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
                style={{ borderRadius: 0 }}
              >
                {s === "projects" && <Code2 size={14} />}
                {s === "experience" && <Briefcase size={14} />}
                {s === "contact" && <Mail size={14} />}
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <main className="max-w-5xl mx-auto px-6 py-12">

        {/* ── Projects Section ── */}
        {activeSection === "projects" && (
          <div>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {/* Search */}
              <div className="relative flex-1">
                <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects, tech stack..."
                  className="w-full bg-input-background border border-border text-foreground placeholder-muted-foreground pl-10 pr-10 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
                  style={{ borderRadius: 10 }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            </div>

            {/* Category filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-bold px-3 py-1.5 border transition-colors ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                  style={{ borderRadius: 10 }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Conditional: results count */}
            {(searchQuery || activeCategory !== "All") && (
              <p className="text-xs font-semibold text-muted-foreground mb-6">
                {filteredProjects.length > 0
                  ? `${filteredProjects.length} result${filteredProjects.length !== 1 ? "s" : ""} found`
                  : null}
              </p>
            )}

            {/* Conditional: not found */}
            {filteredProjects.length === 0 ? (
              <div className="border border-dashed border-border py-20 text-center">
                <p className="font-black text-2xl mb-2">
                  No projects found
                </p>
                <p className="text-sm text-muted-foreground">
                  No results for{" "}
                  <span className="text-primary">
                    "{searchQuery || activeCategory}"
                  </span>
                  . Try a different search or category.
                </p>
                <button
                  onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                  className="mt-6 text-xs font-bold text-primary hover:underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              /* Project grid — mapping over data */
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Experience Section ── */}
        {activeSection === "experience" && (
          <div>
            <div className="mb-10">
              <p className="text-xs font-bold text-primary tracking-widest uppercase mb-2">Career</p>
              <h2 className="text-3xl font-black">
                Work Experience
              </h2>
            </div>
            <div className="flex flex-col gap-10">
              {EXPERIENCES.map((exp) => (
                <ExperienceItem key={exp.id} exp={exp} />
              ))}
            </div>

            {/* Skills strip */}
            <div className="mt-16 border-t border-border pt-10">
              <p className="text-xs font-bold text-primary tracking-widest uppercase mb-6">Core Skills</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  "React / Next.js", "Deployment", "Node.js", "AWS / Vercel", "JavaScript", "Figma", "AlightMotion",
                  "Capcut", "Visual Studio Code", "Microsoft Excel", "PowerPoint", "Canva",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="border border-border px-4 py-3 text-sm font-semibold text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors rounded-[10px]"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Contact Section ── */}
        {activeSection === "contact" && (
          <div className="grid md:grid-cols-[1fr_1.5fr] gap-12">
            <div>
              <p className="text-xs font-bold text-primary tracking-widest uppercase mb-2">Contact</p>
              <h2 className="text-3xl font-black mb-4">
                Let's Build Something
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Always open to good projects and good people. Whether it's a freelance gig, a full-time role, or just a question — drop me a message and I'll get back to you.
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:nindyanv06@gmail.com"
                  className="flex items-center gap-3 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail size={15} />
                  nindyanv06@gmail.com
                </a>
                <a
                  href="https://github.com/nindyamacelia"
                  className="flex items-center gap-3 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github size={15} />
                  github.com/nindyanovamacelia
                </a>
                <a
                  href="https://www.instagram.com/nindyamacelia/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                  <User size={15} />
                  instagram.com/nindyamacelia
                </a>
              </div>
            </div>

            {/* Controlled Contact Form */}
            <div>
              {submitted ? (
                <div className="border border-primary/30 bg-primary/5 p-8 text-center">
                  <div className="w-10 h-10 bg-primary mx-auto mb-4 flex items-center justify-center">
                    <ChevronRight size={18} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-black text-lg mb-2">
                    Message Sent
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Thank you for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label="Name"
                      id="name"
                      value={form.name}
                      onChange={updateField("name")}
                      error={formErrors.name}
                      placeholder="Nindya Nova Macelia"
                    />
                    <InputField
                      label="Email"
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={updateField("email")}
                      error={formErrors.email}
                      placeholder="nindya@gmail.com"
                    />
                  </div>
                  <InputField
                    label="Subject"
                    id="subject"
                    value={form.subject}
                    onChange={updateField("subject")}
                    error={formErrors.subject}
                    placeholder="Project collaboration, job offer..."
                  />
                  <TextAreaField
                    label="Message"
                    id="message"
                    value={form.message}
                    onChange={updateField("message")}
                    error={formErrors.message}
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                  />
                  <button
                    type="submit"
                    className="bg-primary text-primary-foreground px-6 py-3 text-sm font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto sm:self-start"
                    style={{ borderRadius: 10 }}
                  >
                    Send Message <ChevronRight size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xs font-semibold text-muted-foreground">
            ©2026 NindyaMacelia. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
