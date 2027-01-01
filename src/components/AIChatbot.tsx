
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

type Message = {
  role: "bot" | "user";
  text: string;
};

const portfolioInfo = {
  name: "KANCHARLA SRINIVAS CHOWDARY",
  education: "B.Tech student specializing in Artificial Intelligence.",
  skills: "Java, Python, React, TypeScript, JavaScript, HTML, CSS, FastAPI, PostgreSQL, and MongoDB.",
  projects:
    "My projects include an AI-Powered E-Commerce Marketplace, Library Management System, and MiST Unisex Salon Management System.",
  github: "https://github.com/srinivaschowdary-gif",
  mainProject:
    "The AI-Powered E-Commerce Marketplace is a multi-vendor marketplace with customer, seller, and admin roles. It uses React, TypeScript, FastAPI, PostgreSQL, and Gemini AI.",
  contact: "You can contact me through the Contact section of this portfolio.",
};

function getBotResponse(message: string): string {
  const text = message.toLowerCase();

  if (/hello|hi|hey|good morning|good evening/.test(text)) {
    return `Hello! 👋 I'm ${portfolioInfo.name}'s portfolio assistant. What would you like to know?`;
  }

  if (/who are you|about|introduce|your name|srinivas/.test(text)) {
    return `I'm the portfolio assistant for ${portfolioInfo.name}. ${portfolioInfo.education}`;
  }

  if (/education|college|study|degree|student/.test(text)) {
    return portfolioInfo.education;
  }

  if (/skill|technology|tech stack|programming|language/.test(text)) {
    return `Here are the technologies I work with: ${portfolioInfo.skills}`;
  }

  if (/project|work|portfolio/.test(text)) {
    return portfolioInfo.projects;
  }

  if (/e-commerce|ecommerce|marketplace|main project/.test(text)) {
    return portfolioInfo.mainProject;
  }

  if (/library/.test(text)) {
    return "The Library Management System is an academic project built using HTML, CSS, Java, Spring Boot, and MongoDB.";
  }

  if (/salon|mist/.test(text)) {
    return "MiST Unisex Salon Management is a salon management project concept using Next.js, TypeScript, Tailwind CSS, and Supabase.";
  }

  if (/github|repository|repo|source code/.test(text)) {
    return `You can explore my GitHub repositories here: ${portfolioInfo.github}`;
  }

  if (/contact|email|hire|connect/.test(text)) {
    return portfolioInfo.contact;
  }

  if (/resume|cv/.test(text)) {
    return "You can view my resume using the View Resume option in the portfolio command palette.";
  }

  if (/thank/.test(text)) {
    return "You're welcome! 😊 Feel free to ask me anything else.";
  }

  return "That's an interesting question! I can tell you about my education, skills, projects, GitHub, and contact information. What would you like to know?";
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hi! 👋 Welcome to my portfolio. I'm your AI portfolio assistant. Ask me anything about my skills, projects, or background!",
    },
  ]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      role: "user",
      text: trimmed,
    };

    const botMessage: Message = {
      role: "bot",
      text: getBotResponse(trimmed),
    };

    setMessages((previous) => [...previous, userMessage, botMessage]);
    setInput("");
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/30"
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 flex h-[480px] w-[min(360px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-purple-500/30 bg-[#130d24] shadow-2xl shadow-purple-950/50"
          >
            <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-purple-700 to-pink-600 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                <Bot size={22} />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-white">
                  Portfolio Assistant
                </h3>
                <p className="text-xs text-purple-100">
                  Ask me about my portfolio
                </p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 transition hover:text-white"
                aria-label="Close chatbot"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-2 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "bot" && (
                    <div className="rounded-full bg-purple-600/30 p-2 text-purple-300">
                      <Bot size={16} />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "rounded-br-sm bg-purple-600 text-white"
                        : "rounded-bl-sm border border-white/10 bg-white/5 text-gray-200"
                    }`}
                  >
                    {message.text}
                  </div>

                  {message.role === "user" && (
                    <div className="rounded-full bg-pink-500/20 p-2 text-pink-300">
                      <User size={16} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 p-3">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask something..."
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-purple-500"
                />

                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="rounded-xl bg-purple-600 p-3 text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
