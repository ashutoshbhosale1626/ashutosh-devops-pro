
const skills = [
  {
    title: "Cloud Platforms",
    items: ["AWS", "Microsoft Azure", "Google Cloud Platform (GCP)", "EC2", "S3", "VPC", "IAM", "EKS"],
  },
  {
    title: "DevOps & CI/CD",
    items: ["Jenkins", "Git", "GitHub", "GitLab", "CI/CD Pipelines", "GitHub Webhooks"],
  },
  {
    title: "Containers & Orchestration",
    items: ["Docker", "Docker Compose", "Kubernetes", "Helm", "kubectl", "AWS ECR"],
  },
  {
    title: "Infrastructure as Code",
    items: ["Terraform", "Ansible", "Infrastructure Automation", "S3 Remote State"],
  },
  {
    title: "Monitoring & Security",
    items: ["Prometheus", "Grafana", "CloudWatch", "SonarQube", "Trivy", "UFW"],
  },
  {
    title: "Operating Systems & Scripting",
    items: ["Linux", "Ubuntu", "Windows", "Bash", "Shell Scripting", "Python"],
  },
];

const projects = [
  {
    number: "01",
    title: "Containerized Game Deployment on AWS EKS",
    category: "AWS CLOUD • KUBERNETES • DEVOPS",
    description:
      "A containerized game deployment project using Docker and Amazon EKS. The infrastructure and deployment workflow demonstrate practical experience with Kubernetes and cloud automation.",
    technologies: [
      "AWS EKS",
      "Terraform",
      "Jenkins",
      "Docker",
      "Kubernetes",
      "IAM",
      "S3",
    ],
    github: "https://github.com/ashutoshbhosale1626/Super-Mario-Game",
  },
  {
    number: "02",
    title: "EASY CRUD – 3-Tier Application Deployment",
    category: "FULL STACK • DOCKER • THREE-TIER ARCHITECTURE",
    description:
      "A three-tier application architecture with a React frontend, Node.js backend, and MySQL database. The project demonstrates application deployment and containerization using Docker Compose.",
    technologies: [
      "React.js",
      "Node.js",
      "MySQL",
      "Docker",
      "Docker Compose",
      "Linux",
      "Git",
    ],
    github: "https://github.com/ashutoshbhosale1626/Three-tier-Application",
  },
];

const certifications = [
  {
    title: "Cloud Infrastructure Analyst",
    organization: "Skill India Digital Hub (NSDC – NASSCOM)",
    date: "December 2026",
  },
  {
    title: "Introduction to Cloud – Job Simulation",
    organization: "Datacom – Forage",
    date: "December 2026",
  },
  {
    title: "Cloud Security Analyst",
    organization: "Skill India Digital Hub (NSDC – NASSCOM)",
    date: "December 2026",
  },
];

const contactLinks = [
  {
    label: "Email",
    value: "bhosaleashutosh262@gmail.com",
    href: "mailto:bhosaleashutosh262@gmail.com",
  },
  {
    label: "Phone",
    value: "+91 9130114223",
    href: "tel:+919130114223",
  },
  {
    label: "GitHub",
    value: "github.com/ashutoshbhosale1626",
    href: "https://github.com/ashutoshbhosale1626",
  },
  {
    label: "LinkedIn",
    value: "View LinkedIn Profile",
    href: "https://www.linkedin.com/in/ashutosh-bhosale-26",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080d18] text-slate-200">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute left-[-150px] top-[-150px] h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-[-150px] top-[500px] h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d18]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-10">
          <a href="#home" className="text-2xl font-black tracking-tight text-white">
            AB<span className="text-cyan-400">.</span>
          </a>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
            <a href="#about" className="transition hover:text-cyan-400">About</a>
            <a href="#skills" className="transition hover:text-cyan-400">Skills</a>
            <a href="#experience" className="transition hover:text-cyan-400">Experience</a>
            <a href="#projects" className="transition hover:text-cyan-400">Projects</a>
            <a href="#certifications" className="transition hover:text-cyan-400">Certificates</a>
            <a href="#contact" className="transition hover:text-cyan-400">Contact</a>
          </div>

          <a
            href="tel:+919130114223"
            className="hidden rounded-full border border-cyan-400/40 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950 sm:inline-flex"
          >
            +91 9130114223
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-24 lg:px-10"
      >
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              Available for DevOps &amp; Cloud Opportunities
            </div>

            <p className="mb-4 text-lg font-medium text-slate-400">
              Hello, I&apos;m
            </p>

            <h1 className="text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Ashutosh
              <br />
              <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Bhosale.
              </span>
            </h1>

            <h2 className="mt-6 text-xl font-semibold text-slate-300 sm:text-2xl">
              DevOps &amp; Cloud Engineer
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
              I am a Computer Science graduate interested in building reliable
              cloud infrastructure, automating deployment workflows, and
              managing containerized applications. I enjoy learning and working
              with modern DevOps tools and cloud technologies.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-lg bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Explore My Projects →
              </a>

              <a
                href="/resume.pdf"
                download="Ashutosh_Bhosale_Resume.pdf"
                className="rounded-lg border border-cyan-400 px-6 py-3 font-bold text-cyan-300 transition hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950"
              >
                ↓ Download My Resume
              </a>

              <a
                href="#contact"
                className="rounded-lg border border-white/15 px-6 py-3 font-bold text-white transition hover:border-cyan-400 hover:text-cyan-300"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-5 text-sm text-slate-400">
              <a
                href="https://github.com/ashutoshbhosale1626"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan-300"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/ashutosh-bhosale-26"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan-300"
              >
                LinkedIn ↗
              </a>
              <a
                href="mailto:bhosaleashutosh262@gmail.com"
                className="transition hover:text-cyan-300"
              >
                Email ↗
              </a>
            </div>
          </div>

          {/* Profile card */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-600/10 blur-2xl" />
            <div className="relative rounded-3xl border border-cyan-400/20 bg-[#101a2b] p-8 shadow-2xl shadow-cyan-950/30">
              <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border-2 border-cyan-400/60 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 text-5xl font-black text-cyan-300">
                AB
              </div>

              <h3 className="mt-7 text-center text-2xl font-bold text-white">
                Ashutosh Bhosale
              </h3>
              <p className="mt-2 text-center text-sm text-cyan-300">
                DevOps &amp; Cloud Engineer
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Location</span>
                  <span className="text-white">Pune, India</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Education</span>
                  <span className="text-right text-white">B.Tech – CSE</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Focus</span>
                  <span className="text-right text-white">Cloud &amp; DevOps</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Phone</span>
                  <a href="tel:+919130114223" className="text-cyan-300">
                    +91 9130114223
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative border-y border-white/10 bg-[#0c1422]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
            Get to know me
          </p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            About Me<span className="text-cyan-400">.</span>
          </h2>

          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <p className="leading-8 text-slate-400">
              I am a Computer Science and Engineering graduate with an interest
              in Cloud Computing and DevOps engineering. I have worked with
              cloud infrastructure, CI/CD pipelines, containerization, and
              infrastructure automation through practical projects and
              internship experience.
            </p>

            <p className="leading-8 text-slate-400">
              My technical interests include AWS, Linux administration,
              Kubernetes, Docker, Jenkins, and Terraform. I focus on improving
              deployment processes, learning production practices, and solving
              infrastructure-related challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
          Technical expertise
        </p>
        <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
          My Skills<span className="text-cyan-400">.</span>
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Technologies and tools I have worked with across cloud infrastructure,
          automation, containerization, and monitoring.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="rounded-2xl border border-white/10 bg-[#101a2b] p-6 transition hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <h3 className="text-lg font-bold text-cyan-300">
                {skill.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-y border-white/10 bg-[#0c1422]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
            Professional journey
          </p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            Experience<span className="text-cyan-400">.</span>
          </h2>

          <div className="mt-12 rounded-2xl border border-cyan-400/20 bg-[#101a2b] p-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">
                  DevOps Engineer Intern
                </h3>
                <p className="mt-2 text-cyan-300">
                  Hisan Labs Private Limited
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Cloud &amp; DevOps Division · Pune
                </p>
              </div>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                April 2026 – Present
              </span>
            </div>

            <ul className="mt-8 space-y-4 text-sm leading-7 text-slate-400">
              <li>• Worked on CI/CD pipeline configuration and application build and deployment workflows.</li>
              <li>• Practiced containerization and application deployment using Docker and Kubernetes.</li>
              <li>• Worked with AWS infrastructure, including EC2, VPC, and S3.</li>
              <li>• Used Terraform for infrastructure provisioning and remote state management.</li>
              <li>• Gained exposure to monitoring and observability using Prometheus, Grafana, and CloudWatch.</li>
              <li>• Worked with Linux administration, log management, and routine operational tasks.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
          What I have built
        </p>
        <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
          Featured Projects<span className="text-cyan-400">.</span>
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Practical projects demonstrating my experience with cloud
          infrastructure, application deployment, and DevOps technologies.
        </p>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#101a2b] p-7 transition hover:-translate-y-1 hover:border-cyan-400/50 sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black text-cyan-400/30">
                  {project.number}
                </span>
                <span className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-xs text-cyan-300">
                  DevOps Project
                </span>
              </div>

              <p className="mt-7 text-xs font-bold tracking-widest text-cyan-400">
                {project.category}
              </p>

              <h3 className="mt-3 text-2xl font-bold leading-snug text-white">
                {project.title}
              </h3>

              <p className="mt-5 flex-1 text-sm leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg border border-cyan-400 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="border-y border-white/10 bg-[#0c1422]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
            Academic background
          </p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            Education<span className="text-cyan-400">.</span>
          </h2>

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#101a2b] p-7">
            <h3 className="text-xl font-bold text-white">
              B.Tech – Computer Science &amp; Engineering
            </h3>
            <p className="mt-3 text-cyan-300">
              Dr. Babasaheb Ambedkar Technological University, Lonere
            </p>
            <p className="mt-2 text-sm text-slate-500">2022 – 2026</p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
          Learning & achievements
        </p>
        <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
          Certifications<span className="text-cyan-400">.</span>
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {certifications.map((certificate) => (
            <div
              key={certificate.title}
              className="rounded-2xl border border-white/10 bg-[#101a2b] p-7 transition hover:border-cyan-400/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl text-cyan-300">
                ✓
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">
                {certificate.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {certificate.organization}
              </p>
              <p className="mt-5 text-xs text-cyan-300">
                {certificate.date}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10 bg-[#0c1422]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
              Let&apos;s connect
            </p>
            <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
              Let&apos;s Work Together<span className="text-cyan-400">.</span>
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              I&apos;m interested in DevOps Engineer and Cloud Engineer
              opportunities. Feel free to contact me for professional
              opportunities, collaboration, or discussions.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {contactLinks.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="rounded-xl border border-white/10 bg-[#101a2b] p-6 transition hover:border-cyan-400/50"
              >
                <p className="text-sm text-slate-500">{contact.label}</p>
                <p className="mt-2 break-all font-semibold text-cyan-300">
                  {contact.value}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="mailto:bhosaleashutosh262@gmail.com"
              className="inline-flex rounded-lg bg-cyan-400 px-8 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              Send Me an Email →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#080d18] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Ashutosh Bhosale. All rights reserved.
          </p>
          <p>
            Built with React, Next.js &amp; Tailwind CSS.
          </p>
        </div>
      </footer>
    </main>
  );
}
