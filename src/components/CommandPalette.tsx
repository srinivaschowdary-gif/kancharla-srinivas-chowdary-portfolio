
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const commands = [
  { name: "Go to Home", section: "home", category: "Navigation" },
  { name: "About Me", section: "about", category: "Navigation" },
  { name: "My Skills", section: "skills", category: "Navigation" },
  { name: "My Projects", section: "projects", category: "Navigation" },
  { name: "GitHub", section: "github", category: "Navigation" },
  { name: "Contact Me", section: "contact", category: "Navigation" },
  { name: "View Resume", section: "resume", category: "Actions" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setOpen((previous) => !previous);
      }

      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredCommands = commands.filter((command) =>
    command.name.toLowerCase().includes(query.toLowerCase())
  );

  const executeCommand = (section: string) => {
    setOpen(false);
    setQuery("");

    if (section === "resume") {
  const link = document.createElement("a");

  link.href = "/public/My_Resume.pdf";
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return;
}

    window.location.hash = section;
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-7 left-7 z-40 rounded-full border border-purple-400/30 bg-[#171222] px-5 py-3 text-sm text-purple-200 shadow-xl transition hover:border-purple-400 hover:bg-purple-900/30"
      >
        <span className="mr-2">⌘</span>
        Command
        <span className="ml-3 rounded border border-white/10 px-2 py-1 text-xs text-zinc-400">
          Ctrl K
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 backdrop-blur-md"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setOpen(false);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-purple-400/20 bg-[#15111F] shadow-2xl shadow-purple-950/40"
            >
              <div className="border-b border-white/10 p-5">
                <p className="mb-3 text-xs font-semibold tracking-widest text-purple-400">
                  PORTFOLIO COMMAND CENTER
                </p>

                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search pages and actions..."
                  className="w-full bg-transparent text-white outline-none placeholder:text-zinc-500"
                />
              </div>

              <div className="max-h-80 overflow-y-auto p-3">
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((command) => (
                    <button
                      key={command.section}
                      onClick={() => executeCommand(command.section)}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-4 text-left text-sm text-zinc-300 transition hover:bg-purple-500/15 hover:text-white"
                    >
                      <span>{command.name}</span>
                      <span className="text-xs text-zinc-500">
                        {command.category}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="p-6 text-center text-sm text-zinc-500">
                    No matching commands found.
                  </p>
                )}
              </div>

              <div className="flex justify-between border-t border-white/10 px-5 py-4 text-xs text-zinc-500">
                <span>Navigate your portfolio</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
