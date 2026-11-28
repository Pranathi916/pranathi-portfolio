
import profilePhoto from "../assets/profile/profile.jpg";
import "../app.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">
          <p className="hero-eyebrow">
            COMPUTER SCIENCE & ENGINEERING
          </p>

          <h1>
            Hi, I'm <span>Pranathi.</span>
            <br />
            Building ideas
            <br />
            into reality.
          </h1>

          <h2>Java Full-Stack Developer</h2>

          <p className="hero-description">
            B.Tech Computer Science Engineering student passionate
            about Java, full-stack development, web technologies,
            and building practical software solutions.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              Explore My Work <span>↗</span>
            </a>

           <a
  href="/resume.pdf"
  className="btn-secondary"
  target="_blank"
  rel="noopener noreferrer"
>
  View Resume
</a>
          </div>

          <div className="hero-meta">
            <span className="availability-dot"></span>
            <span>Andhra Pradesh, India</span>
            <span className="meta-divider">•</span>
            <span>Open to internship opportunities</span>
          </div>
        </div>

        {/* RIGHT PROFILE */}
        <div className="hero-visual">
          <div className="profile-orbit orbit-one"></div>
          <div className="profile-orbit orbit-two"></div>

          <div className="profile-frame">
            <img
              src={profilePhoto}
              alt="Pranathi — Java Full-Stack Developer"
              className="profile-image"
            />
          </div>

          <div className="profile-badge">
            <div className="badge-icon">✦</div>
            <div>
              <strong>Curious mind.</strong>
              <p>Consistent progress.</p>
            </div>
          </div>

          <span className="hero-spark spark-one">✳</span>
          <span className="hero-spark spark-two">✦</span>
        </div>

      </div>
    </section>
  );
}

