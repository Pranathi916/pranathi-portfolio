function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="section-heading">
          <p>MY WORK</p>
          <h2>Projects</h2>
        </div>

        <div className="project-list">

          {/* PROJECT 01 */}
          <article className="project-item">

            <div className="project-image">
              <div className="project-image-text">
                NEXONIC
              </div>
            </div>

            <div className="project-details">

              <p className="project-number">
                PROJECT 01
              </p>

              <h3>NEXONIC</h3>

              <h4>
                AI Powered Music Streaming Website
              </h4>

              <p className="project-description">
                An AI powered music streaming web application designed
                to provide users with a complete music experience.
                The application supports secure registration and login,
                music search and streaming, playlists, artists, albums,
                and podcasts.
              </p>

              <div className="project-tech">
                <span>Python</span>
                <span>Django</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>SQLite</span>
                <span>Spotify Web API</span>
              </div>

              <div className="project-actions">

                <a
                  href="https://github.com/Pranathi916/Music_Player.git"
                  className="project-btn"
                >
                  GitHub ↗
                </a>

              </div>

            </div>

          </article>

        </div>

      </div>
    </section>
  );
}

export default Projects;

