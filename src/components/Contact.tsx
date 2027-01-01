
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";

const EMAIL = "kancharlasrinu11@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const mailSubject = encodeURIComponent(form.subject);
    const mailBody = encodeURIComponent(
      `Hello Srinivas,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    );

    const mailtoLink =
      `mailto:${EMAIL}?subject=${mailSubject}&body=${mailBody}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-0 top-20 h-96 w-96 rounded-full bg-purple-700/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-purple-400">
            LET'S CONNECT
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            Get In{" "}
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-300 bg-clip-text text-transparent">
              Touch.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-zinc-400 md:text-base">
            Have an opportunity, an interesting project or
            just want to connect? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1B1729] to-[#0D0B15] p-8 md:p-10"
          >
            <p className="text-xs font-semibold tracking-widest text-purple-400">
              CONTACT INFORMATION
            </p>

            <h3 className="mt-5 text-3xl font-bold leading-tight text-white">
              Let's build something
              <span className="text-purple-400"> amazing.</span>
            </h3>

            <p className="mt-5 text-sm leading-8 text-zinc-400">
              I'm interested in software development,
              artificial intelligence, internships and
              opportunities to collaborate on meaningful projects.
            </p>

            <div className="mt-10 space-y-6">

              <div>
                <p className="mb-2 text-xs text-zinc-500">
                  EMAIL
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all text-sm text-white transition hover:text-purple-400"
                >
                  {EMAIL}
                </a>
              </div>

              <div>
                <p className="mb-3 text-xs text-zinc-500">
                  SOCIAL PROFILES
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://github.com/srinivaschowdary-gif"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-zinc-300 transition hover:border-purple-400 hover:text-purple-300"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-zinc-300 transition hover:border-purple-400 hover:text-purple-300"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>

            </div>

            <div className="mt-12 rounded-2xl border border-purple-400/15 bg-purple-500/[0.06] p-5">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.7)]" />
                <p className="text-sm font-medium text-white">
                  Open to opportunities
                </p>
              </div>

              <p className="mt-3 text-xs leading-6 text-zinc-400">
                Interested in internships, projects and
                learning opportunities.
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-[#12101D] p-8 md:p-10"
          >
            <h3 className="mb-8 text-2xl font-semibold text-white">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="mb-3 block text-sm text-zinc-300">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm text-zinc-300">
                    Your Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500"
                  />
                </div>

              </div>

              <div>
                <label className="mb-3 block text-sm text-zinc-300">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm text-zinc-300">
                  Message
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-900/20 transition hover:-translate-y-1 hover:shadow-purple-500/20"
              >
                Send Message
                <span className="transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </button>

              {submitted && (
                <p className="text-center text-xs leading-6 text-purple-300">
                  Your email application should open with your
                  message. Please send the email to complete submission.
                </p>
              )}

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
