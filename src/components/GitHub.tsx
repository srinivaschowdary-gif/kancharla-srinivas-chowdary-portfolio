
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const USERNAME = "srinivaschowdary-gif";

interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
}

interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export default function GitHub() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubData() {
      try {
        setLoading(true);
        setError("");

        const [profileResponse, repoResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=6`,
            { signal: controller.signal }
          ),
        ]);

        if (!profileResponse.ok || !repoResponse.ok) {
          throw new Error(
            "Unable to load GitHub information. Please try again later."
          );
        }

        const profileData: GitHubProfile = await profileResponse.json();
        const repoData: GitHubRepository[] = await repoResponse.json();

        setProfile(profileData);
        setRepositories(repoData);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading GitHub data."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGitHubData();

    return () => controller.abort();
  }, []);

  return (
    <section
      id="github"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute left-0 top-20 h-96 w-96 rounded-full bg-purple-700/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-purple-400">
            MY OPEN SOURCE JOURNEY
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            GitHub{" "}
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-300 bg-clip-text text-transparent">
              Activity.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-zinc-400 md:text-base">
            Explore my coding journey, repositories and
            development experiments.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="rounded-3xl border border-white/10 bg-[#12101D] p-12 text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
            <p className="text-sm text-zinc-400">
              Loading GitHub profile...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-3xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <p className="text-red-300">{error}</p>
            <a
              href={`https://github.com/${USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm text-purple-400 hover:text-purple-300"
            >
              Visit GitHub Profile ↗
            </a>
          </div>
        )}

        {/* Profile and repositories */}
        {!loading && !error && profile && (
          <>
            {/* Profile card */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-[#1B1729] to-[#0D0B15] p-7 md:grid-cols-[1.5fr_1fr] md:p-10"
            >
              <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">

                <img
                  src={profile.avatar_url}
                  alt={`${profile.login} GitHub avatar`}
                  className="h-24 w-24 rounded-2xl border border-purple-400/30 object-cover shadow-lg shadow-purple-900/20"
                />

                <div>
                  <p className="text-xs tracking-widest text-purple-400">
                    GITHUB DEVELOPER
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    {profile.name || profile.login}
                  </h3>

                  <p className="mt-1 text-sm text-zinc-400">
                    @{profile.login}
                  </p>

                  {profile.bio && (
                    <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">
                      {profile.bio}
                    </p>
                  )}

                  {profile.location && (
                    <p className="mt-2 text-xs text-zinc-500">
                      {profile.location}
                    </p>
                  )}

                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500"
                  >
                    Visit GitHub ↗
                  </a>
                </div>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-3 gap-3 self-center">
                {[
                  {
                    label: "Repositories",
                    value: profile.public_repos,
                  },
                  {
                    label: "Followers",
                    value: profile.followers,
                  },
                  {
                    label: "Following",
                    value: profile.following,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-purple-400/10 bg-purple-500/[0.06] p-4 text-center"
                  >
                    <p className="text-2xl font-bold text-white">
                      {stat.value}
                    </p>

                    <p className="mt-2 text-[10px] leading-4 text-zinc-400 sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Repository heading */}
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">
                Recent Repositories
              </h3>

              <a
                href={`${profile.html_url}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-purple-400 hover:text-purple-300"
              >
                View All ↗
              </a>
            </div>

            {/* Repository cards */}
            {repositories.length === 0 ? (
              <p className="rounded-2xl border border-white/10 p-8 text-center text-zinc-400">
                No public repositories available yet.
              </p>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {repositories.map((repo, index) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    whileHover={{ y: -6 }}
                    className="group rounded-2xl border border-white/10 bg-[#12101D] p-6 transition hover:border-purple-500/50"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-sm font-semibold text-purple-400">
                        REPOSITORY
                      </span>

                      <span className="text-lg text-zinc-500 transition group-hover:text-purple-400">
                        ↗
                      </span>
                    </div>

                    <h4 className="break-words text-lg font-semibold text-white transition group-hover:text-purple-300">
                      {repo.name}
                    </h4>

                    <p className="mt-3 min-h-14 text-sm leading-6 text-zinc-400">
                      {repo.description || "No description provided yet."}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 text-xs text-zinc-400">
                      {repo.language && (
                        <span className="rounded-full bg-purple-500/10 px-3 py-1.5 text-purple-300">
                          {repo.language}
                        </span>
                      )}

                      <span>★ {repo.stargazers_count}</span>

                      <span>⑂ {repo.forks_count}</span>
                    </div>

                    <p className="mt-4 text-[11px] text-zinc-600">
                      Updated{" "}
                      {new Date(repo.updated_at).toLocaleDateString()}
                    </p>
                  </motion.a>
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
}
