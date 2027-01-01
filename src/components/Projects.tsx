
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Project = {
  id: number;
  title: string;
  category: string;
  status: string;
  description: string;
  technologies: string[];
  number: string;
  featured?: boolean;
  github?: string;
  demo?: string;
  gradient: string;
};

const projects: Project[] = [
  {
    id: 1,
    number: "01",
    title: "AI-Powered E-Commerce Marketplace",
    category: "AI & Web Development",
    status: "In Development",
    description:
      "A multi-vendor e-commerce platform integrating artificial intelligence for intelligent customer support, product comparison, demand forecasting and marketplace operations.",
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Gemini AI",
    ],
    featured: true,
    github:
      "https://github.com/srinivaschowdary-gif/AI-Powered-E-Commerce-Marketplace",
    gradient: "from-purple-600/30 via-fuchsia-500/10 to-transparent",
  },
  {
    id: 2,
    number: "02",
    title: "Library Management System",
    category: "Web Development",
    status: "Academic Project",
    description:
      "A library management application designed to manage books, student records and librarian operations through a structured web application.",
    technologies: [
      "HTML",
      "CSS",
      "Java",
      "Spring Boot",
      "MongoDB",
    ],
    gradient: "from-blue-600/25 via-indigo-500/10 to-transparent",
  },
  {
    id: 3,
    number: "03",
    title: "MiST Unisex Salon Management",
    category: "Web Development",
    status: "Concept / Planned",
    description:
      "A proposed salon management platform featuring appointment scheduling, service management, billing and customer communication.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
    ],
    gradient: "from-amber-600/20 via-orange-500/10 to-transparent",
  },
];

const filters = [
  "All",
  "AI & Web Development",
  "Web Development",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-purple-700/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-purple-400">
            SELECTED WORK & CREATIONS
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-300 bg-clip-text text-transparent">
              Projects.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-zinc-400 md:text-base">
            A collection of projects, experiments and ideas
            that reflect my journey in software development
            and artificial intelligence.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <div className="mb-10 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${
                activeFilter === filter
                  ? "border-purple-500 bg-purple-600 text-white shadow-lg shadow-purple-900/30"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-purple-400/50 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -7 }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#12101D] transition-colors duration-300 hover:border-purple-500/50 ${
                  project.featured ? "md:col-span-2" : "md:col-span-1"
                }`}
              >
                {/* Visual area */}
                <div
                  className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient} md:h-60`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.13),transparent_65%)]" />

                  <div className="relative flex flex-col items-center justify-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-purple-300/20 bg-purple-400/10 shadow-[0_0_70px_rgba(168,85,247,0.15)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <span className="text-4xl font-bold text-purple-300">
                        {project.number}
                      </span>
                    </div>

                    <p className="mt-5 text-xs tracking-[0.3em] text-purple-300/70">
                      PROJECT SHOWCASE
                    </p>
                  </div>

                  <span className="absolute right-5 top-5 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-zinc-300 backdrop-blur-md">
                    {project.status}
                  </span>
                </div>

                {/* Project details */}
                <div className="p-7 md:p-8">

                  <p className="mb-3 text-xs font-medium tracking-wider text-purple-400">
                    {project.category}
                  </p>

                  <h3 className="text-xl font-semibold leading-snug text-white transition-colors group-hover:text-purple-300 md:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-400">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-300 transition hover:border-purple-400/40"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">

                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-white transition hover:text-purple-300"
                      >
                        GitHub
                        <span>↗</span>
                      </a>
                    ) : (
                      <span className="text-sm text-zinc-500">
                        Repository not linked
                      </span>
                    )}

                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-purple-400 transition hover:text-purple-300"
                      >
                        Live Demo ↗
                      </a>
                    ) : (
                      <span className="text-xs text-zinc-600">
                        No live demo available
                      </span>
                    )}

                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-zinc-500">
            Every project is another step forward in my development journey.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
