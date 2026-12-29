import React from "react";

const handleImageError = (e) => {
  e.currentTarget.style.display = "none";
};

const Github = () => {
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
        <div className="github-info-card">
          <h4>Top Languages</h4>
          <img
            id="github-top-langs"
            src="https://github-readme-stats.vercel.app/api/top-langs/?username=Thiru63&layout=compact&theme=radical"
            alt="Thirumalai E top programming languages on GitHub"
            loading="lazy"
            onError={handleImageError}
          />
        </div>
        <div className="github-info-card">
          <h4 className="github-info-card-title">GitHub Stats</h4>
          <img
            src="https://github-readme-stats.vercel.app/api?username=Thiru63&show_icons=true&theme=radical"
            id="github-stats-card"
            alt="Thirumalai E GitHub statistics summary"
            loading="lazy"
            onError={handleImageError}
          />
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
