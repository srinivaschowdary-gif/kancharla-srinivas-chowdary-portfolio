
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import Navbar from "./components/Navbar";
import OrbScene from "./components/3d/OrbScene";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHub from "./components/GitHub";
import Contact from "./components/Contact";
import CommandPalette from "./components/CommandPalette";
import AIChatbot from "./components/AIChatbot";

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080810] text-white">

      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-screen items-center px-6 pb-16 pt-32 md:px-12 lg:px-20"
      >
        <div className="pointer-events-none absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-purple-700/10 blur-[120px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="text-center lg:text-left"
          >
            <p className="mb-6 text-xs font-semibold tracking-[0.3em] text-purple-400 md:text-sm">
              HELLO, WELCOME TO MY PORTFOLIO
            </p>

            <h1 className="text-5xl font-bold leading-tight sm:text-6xl xl:text-7xl">
              I'm{" "}
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-purple-500 bg-clip-text text-transparent">
                Srinivas
              </span>
              <br />
              Chowdary.
            </h1>

            <h2 className="mt-6 text-lg font-medium text-zinc-300 md:text-xl">
              AI Student{" "}
              <span className="text-purple-400">|</span>{" "}
              Developer
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-zinc-400 lg:mx-0 md:text-base">
              I'm KANCHARLA SRINIVAS CHOWDARY, an Artificial
              Intelligence student passionate about building
              intelligent applications and creating meaningful
              digital experiences through technology.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#projects"
                className="flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold transition hover:bg-purple-500"
              >
                Explore Projects
                <ArrowUpRight size={17} />
              </a>

              <a
                href="/resume/kancharla-srinivas-chowdary-resume.pdf"
                download
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-purple-400 hover:text-purple-300"
              >
                Download Resume
              </a>
            </div>

            <div className="mt-9 flex justify-center gap-6 lg:justify-start">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-400 hover:text-purple-400"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-400 hover:text-purple-400"
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>

          {/* 3D ORB */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[450px] lg:h-[550px]"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[100px]" />

            <OrbScene />
          </motion.div>

        </div>

        <a
          href="#about"
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-zinc-500 hover:text-purple-400"
        >
          SCROLL TO EXPLORE
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </section>

      {/* ABOUT */}
      <About />

      {/* SKILLS */}
      <Skills />

      {/* PROJECTS */}
      <Projects />

      {/* GITHUB INTEGRATION */}
      <GitHub />

      {/* CONTACT SECTION */}
      <Contact />

      <CommandPalette />

      {/* Floating AI Chatbot */}
      <AIChatbot />

    </main>
  );
}

export default App;
