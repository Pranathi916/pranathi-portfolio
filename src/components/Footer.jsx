
function Footer() {
  return (
    <footer className="footer">
      <a className="logo" href="#home">P<span>.</span></a>
      <p>Made with intention & curiosity.</p>
      <a href="#home">Back to top ↑</a>
      <span>© {new Date().getFullYear()} Pranathi</span>
    </footer>
  );
}

export default Footer;

