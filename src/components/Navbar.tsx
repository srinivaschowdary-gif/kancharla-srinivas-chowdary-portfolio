
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const GITHUB_URL =
  "https://github.com/srinivaschowdary-gif";

const LINKEDIN_URL = "https://www.linkedin.com/";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full px-3 py-3 sm:px-5 sm:py-5"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#100E1B]/90 px-4 py-3 shadow-2xl shadow-purple-950/20 backdrop-blur-xl sm:px-5 sm:py-4">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="shrink-0 text-lg font-bold tracking-tight text-white sm:text-xl"
        >
          KSC<span className="text-purple-400">.DEV</span>
        </a>

        {/* Desktop Navigation - 1024px and above */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="whitespace-nowrap text-sm text-zinc-400 transition-colors duration-300 hover:text-purple-400"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-5">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 transition hover:text-white"
          >
            GitHub
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-zinc-400 transition hover:text-white"
          >
            LinkedIn
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-purple-600 px-4 py-2.5 text-sm font-medium text-white transition duration-300 hover:bg-purple-500 hover:shadow-lg hover:shadow-purple-500/30 xl:px-5"
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Tablet and Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="shrink-0 rounded-lg p-2 text-white transition hover:bg-white/10 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Tablet and Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#100E1B]/95 p-5 shadow-xl shadow-purple-950/20 backdrop-blur-xl lg:hidden"
          >
            {/* Navigation Links */}
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={closeMenu}
                className="block border-b border-white/5 py-4 text-sm text-zinc-300 transition-colors hover:text-purple-400"
              >
                {item.name}
              </a>
            ))}

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-6">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-400 transition hover:text-white"
              >
                GitHub ↗
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-400 transition hover:text-white"
              >
                LinkedIn ↗
              </a>
            </div>

            {/* Contact Button */}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-purple-500"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
