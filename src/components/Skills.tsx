
import { motion } from "motion/react";

const skillCategories = [
  {
    number: "01",
    title: "Programming",
    subtitle: "Core Languages",
    description: "Building programming foundations and improving problem-solving abilities.",
    skills: [
      { name: "Java", level: "Intermediate" },
      { name: "Python", level: "Beginner" },
      { name: "DSA", level: "Beginner" },
    ],
    className: "md:col-span-2",
  },
  {
    number: "02",
    title: "Frontend Development",
    subtitle: "Web Technologies",
    description: "Creating responsive and modern user interfaces.",
    skills: [
      { name: "HTML", level: "Learning" },
      { name: "CSS", level: "Learning" },
      { name: "React", level: "Learning" },
      { name: "TypeScript", level: "Learning" },
    ],
    className: "md:col-span-1",
  },
  {
    number: "03",
    title: "Backend Development",
    subtitle: "Server Technologies",
    description: "Exploring backend development and API architecture.",
    skills: [
      { name: "Python", level: "Beginner" },
      { name: "FastAPI", level: "Exploring" },
    ],
    className: "md:col-span-1",
  },
  {
    number: "04",
    title: "Database",
    subtitle: "Data Management",
    description: "Learning relational database design and data management.",
    skills: [
      { name: "SQL", level: "Learning" },
      { name: "PostgreSQL", level: "Learning" },
    ],
    className: "md:col-span-1",
  },
  {
    number: "05",
    title: "AI & Machine Learning",
    subtitle: "Intelligent Technology",
    description: "Exploring artificial intelligence, machine learning and intelligent applications.",
    skills: [
      { name: "Artificial Intelligence", level: "Academic Focus" },
      { name: "Machine Learning", level: "Learning" },
    ],
    className: "md:col-span-2",
  },
  {
    number: "06",
    title: "Developer Tools",
    subtitle: "Development Workflow",
    description: "Using development tools to manage code and build projects.",
    skills: [
      { name: "Git", level: "Learning" },
      { name: "GitHub", level: "Learning" },
      { name: "VS Code", level: "Familiar" },
    ],
    className: "md:col-span-3",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-purple-700/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-purple-400">
            MY TECHNICAL EXPERTISE
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-300 bg-clip-text text-transparent">
              Skills.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-zinc-400 md:text-base">
            Technologies and tools I'm learning and exploring
            to build intelligent applications and meaningful
            digital experiences.
          </p>
        </motion.div>

        {/* Skills Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {skillCategories.map((category, index) => (
            <motion.article
              key={category.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -7 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1B1729] to-[#0D0B15] p-7 transition-all duration-300 hover:border-purple-500/50 md:p-8 ${category.className}`}
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-purple-600/10 blur-3xl transition-all duration-500 group-hover:bg-purple-500/25" />

              <div className="relative z-10">

                {/* Card header */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-widest text-purple-400">
                    {category.number}
                  </span>

                  <div className="h-10 w-10 rounded-xl border border-purple-400/20 bg-purple-500/10 flex items-center justify-center">
                    <span className="text-lg text-purple-300">
                      ✦
                    </span>
                  </div>
                </div>

                <p className="mb-2 text-sm text-zinc-500">
                  {category.title}
                </p>

                <h3 className="text-2xl font-semibold text-white">
                  {category.subtitle}
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {category.description}
                </p>

                {/* Technology tags */}
                <div className="mt-8 flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-purple-400/15 bg-purple-500/[0.07] px-4 py-3 transition-all duration-300 hover:border-purple-400/50 hover:bg-purple-500/15"
                    >
                      <p className="text-sm font-medium text-white">
                        {skill.name}
                      </p>

                      <p className="mt-1 text-[10px] tracking-wide text-purple-300">
                        {skill.level}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 h-px w-full bg-gradient-to-r from-purple-500/40 to-transparent" />

              </div>
            </motion.article>
          ))}

        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-zinc-500">
            Always learning. Always building. Always improving.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
