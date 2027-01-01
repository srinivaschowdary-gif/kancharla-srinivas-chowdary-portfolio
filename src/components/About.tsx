
import { motion } from "motion/react";

const details = [
  {
    number: "01",
    title: "Education",
    subtitle: "B.Tech — Artificial Intelligence",
    description:
      "G. Pullaiah College of Engineering and Technology. Exploring artificial intelligence, programming and modern technologies.",
    tag: "Education",
    className: "md:col-span-2",
  },
  {
    number: "02",
    title: "My Focus",
    subtitle: "AI & Software Development",
    description:
      "Interested in artificial intelligence, full-stack development and building useful applications.",
    tag: "Technology",
    className: "md:col-span-1",
  },
  {
    number: "03",
    title: "My Approach",
    subtitle: "Learn. Build. Improve.",
    description:
      "I believe in learning through practical projects, solving problems and continuously improving.",
    tag: "Mindset",
    className: "md:col-span-1",
  },
  {
    number: "04",
    title: "Career Goal",
    subtitle: "Aspiring Software Developer",
    description:
      "Developing strong programming and problem-solving skills while preparing for opportunities in the IT industry.",
    tag: "Career",
    className: "md:col-span-2",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-20 top-20 h-80 w-80 rounded-full bg-purple-700/10 blur-[120px]" />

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
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            About{" "}
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-300 bg-clip-text text-transparent">
              Me.
            </span>
          </h2>

          <p className="mt-6 max-w-3xl text-sm leading-8 text-zinc-400 md:text-base">
            I'm KANCHARLA SRINIVAS CHOWDARY, an Artificial Intelligence
            student passionate about technology, software development
            and building intelligent digital experiences. I enjoy
            exploring new technologies and turning ideas into practical
            applications.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {details.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{ y: -7 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1B1729] to-[#0D0B15] p-7 transition-colors duration-300 hover:border-purple-500/50 md:p-9 ${item.className}`}
            >
              {/* Card glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-purple-600/10 blur-3xl transition duration-500 group-hover:bg-purple-500/25" />

              <div className="relative z-10 flex h-full flex-col justify-between gap-10">

                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-widest text-purple-400">
                      {item.number}
                    </span>

                    <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs text-purple-300">
                      {item.tag}
                    </span>
                  </div>

                  <p className="mb-3 text-sm text-zinc-500">
                    {item.title}
                  </p>

                  <h3 className="text-2xl font-semibold leading-snug text-white md:text-3xl">
                    {item.subtitle}
                  </h3>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
                    {item.description}
                  </p>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-purple-500/50 to-transparent" />

              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
