function Navbar() {
  return (
    <nav className="navbar">

      <a href="#home" className="logo">
        PRANATHI<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#certifications">Certifications</a>
        <a href="#contact">Contact</a>
      </div>

      <a
        href="mailto:pranathip581@gmail.com"
        className="nav-hire"
      >
        Hire Me ↗
      </a>

    </nav>
  );
}

export default Navbar;