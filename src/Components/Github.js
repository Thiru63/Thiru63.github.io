import React, { useEffect, useState } from "react";
import { FaBook, FaStar, FaCodeBranch, FaUsers } from "react-icons/fa";

const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Java: "#b07219",
  Kotlin: "#a97bff",
  Python: "#3572a5",
  PHP: "#4f5d95",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

const handleImageError = (e) => {
  e.currentTarget.style.display = "none";
};

const Github = () => {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    repos: 21,
    stars: 0,
    forks: 0,
    followers: 0,
    languages: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function fetchGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/Thiru63"),
          fetch("https://api.github.com/users/Thiru63/repos?per_page=100"),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          if (active) setLoading(false);
          return;
        }

        const user = await userRes.json();
        const repos = await reposRes.json();

        const ownRepos = Array.isArray(repos)
          ? repos.filter((r) => !r.fork)
          : [];
        const totalStars = ownRepos.reduce(
          (sum, r) => sum + (r.stargazers_count || 0),
          0
        );
        const totalForks = ownRepos.reduce(
          (sum, r) => sum + (r.forks_count || 0),
          0
        );

        const langCounts = {};
        ownRepos.forEach((r) => {
          if (r.language) {
            langCounts[r.language] = (langCounts[r.language] || 0) + 1;
          }
        });

        const totalLangRepos = Object.values(langCounts).reduce(
          (sum, c) => sum + c,
          0
        );
        const topLanguages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({
            name,
            count,
            pct: Math.round((count / totalLangRepos) * 100),
            color: LANG_COLORS[name] || "#f9004d",
          }));

        if (active) {
          setProfile(user);
          setStats({
            repos: user.public_repos ?? ownRepos.length,
            stars: totalStars,
            forks: totalForks,
            followers: user.followers ?? 0,
            languages: topLanguages,
          });
          setLoading(false);
        }
      } catch {
        if (active) setLoading(false);
      }
    }

    fetchGitHubData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="github-info-wrapper" aria-label="GitHub statistics">
      <h1>
        My <b>Stats</b>
      </h1>

      <div className="stats-block">
        <div className="github-info-card">
          <h4 className="github-info-card-title">GitHub Streak</h4>
          <img
            src="https://github-readme-streak-stats.herokuapp.com?user=Thiru63&theme=dark"
            id="github-streak-stats"
            alt="Thirumalai E GitHub contribution streak"
            loading="lazy"
            onError={handleImageError}
          />
        </div>
      </div>

      <div className="stats-block stats-second">
        <div className="github-info-card ghCustomCard" id="github-top-langs">
          <h4>Top Languages</h4>
          {loading ? (
            <p className="ghLoading">Loading languages…</p>
          ) : stats.languages.length > 0 ? (
            <div className="ghLangList">
              <div className="ghLangBar">
                {stats.languages.map((lang) => (
                  <span
                    key={lang.name}
                    style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                    title={`${lang.name}: ${lang.pct}%`}
                  />
                ))}
              </div>
              <div className="ghLangGrid">
                {stats.languages.map((lang) => (
                  <div className="ghLangItem" key={lang.name}>
                    <span
                      className="ghLangDot"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="ghLangName">{lang.name}</span>
                    <span className="ghLangPct">{lang.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="ghLoading">View languages on GitHub</p>
          )}
        </div>

        <div className="github-info-card ghCustomCard" id="github-stats-card">
          <h4>GitHub Stats</h4>
          <div className="ghStatsGrid">
            <div className="ghStatItem">
              <FaBook className="ghStatIcon" />
              <span className="ghStatVal">{stats.repos}</span>
              <span className="ghStatLabel">Public Repos</span>
            </div>
            <div className="ghStatItem">
              <FaStar className="ghStatIcon" />
              <span className="ghStatVal">{stats.stars}</span>
              <span className="ghStatLabel">Total Stars</span>
            </div>
            <div className="ghStatItem">
              <FaCodeBranch className="ghStatIcon" />
              <span className="ghStatVal">{stats.forks}</span>
              <span className="ghStatLabel">Total Forks</span>
            </div>
            <div className="ghStatItem">
              <FaUsers className="ghStatIcon" />
              <span className="ghStatVal">{stats.followers}</span>
              <span className="ghStatLabel">Followers</span>
            </div>
          </div>
          {profile?.html_url && (
            <a
              className="careerLink"
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Thiru63
            </a>
          )}
        </div>
      </div>

      <div className="stats-third">
        <div className="github-info-card">
          <h4>GitHub Calendar</h4>
          <img
            className="react-activity-calendar"
            src="https://ghchart.rshah.org/Thiru63"
            alt="Thirumalai E GitHub contribution calendar"
            loading="lazy"
            onError={handleImageError}
          />
        </div>
      </div>
    </section>
  );
};

export default Github;
