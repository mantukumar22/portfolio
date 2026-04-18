import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink, Github } from "lucide-react";

const GITHUB_USERNAME = "mantukumar22";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
}

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  CSS: "#563d7c",
  HTML: "#e34c26",
  PHP: "#4F5D95",
  Shell: "#89e051",
  Go: "#00ADD8",
};

export function GitHub() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [reposRes, userRes] = await Promise.all([
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=50`
          ),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
        ]);
        if (!reposRes.ok || !userRes.ok) throw new Error("fetch failed");

        const reposData: Repo[] = await reposRes.json();
        const userData: GitHubUser = await userRes.json();

        const sorted = reposData
          .filter((r) => !r.name.toLowerCase().includes(GITHUB_USERNAME.toLowerCase()) || reposData.length <= 6)
          .sort((a, b) => b.stargazers_count - a.stargazers_count || b.forks_count - a.forks_count)
          .slice(0, 6);

        setRepos(sorted);
        setUser(userData);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <section id="github" className="py-24 bg-card/30 relative">
      <div className="container px-6 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4">
            <span className="text-primary font-mono text-xl font-normal">07.</span>
            GitHub Activity
            <div className="h-[1px] bg-border flex-1 ml-4" />
          </h2>

          {/* Stats strip */}
          {user && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              {[
                { label: "Public Repos", value: user.public_repos },
                { label: "Followers", value: user.followers },
                { label: "Following", value: user.following },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex-1 min-w-[120px] bg-background border border-border rounded-xl px-5 py-4 text-center"
                >
                  <p className="text-2xl font-bold text-primary font-mono">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 font-mono">{stat.label}</p>
                </div>
              ))}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[120px] bg-background border border-border rounded-xl px-5 py-4 text-center flex flex-col items-center justify-center gap-1 hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <Github className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                <p className="text-xs text-muted-foreground font-mono group-hover:text-primary transition-colors">
                  @{GITHUB_USERNAME}
                </p>
              </a>
            </motion.div>
          )}

          {/* Contribution graph */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-10 rounded-xl overflow-hidden border border-border bg-background p-4"
          >
            <p className="text-xs font-mono text-muted-foreground mb-3">Contribution Graph</p>
            <img
              src={`https://ghchart.rshah.org/06b6d4/${GITHUB_USERNAME}`}
              alt="GitHub contribution chart"
              className="w-full h-auto opacity-90"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </motion.div>

          {/* Repo cards */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-36 rounded-xl bg-background border border-border animate-pulse"
                />
              ))}
            </div>
          )}

          {error && (
            <p className="text-muted-foreground font-mono text-sm text-center py-8">
              Could not load repositories. Visit{" "}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/{GITHUB_USERNAME}
              </a>{" "}
              directly.
            </p>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group flex flex-col justify-between bg-background border border-border rounded-xl p-5 hover:border-primary/50 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.15)] transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-mono font-semibold text-foreground group-hover:text-primary transition-colors text-sm truncate">
                        {repo.name}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                      {repo.description || "No description provided."}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-4">
                    {repo.language && (
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{
                            backgroundColor:
                              LANG_COLORS[repo.language] ?? "#8b949e",
                          }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                      <Star className="w-3.5 h-3.5" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                      <GitFork className="w-3.5 h-3.5" />
                      {repo.forks_count}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
