function Navbar() {
  return (
    <header className="site-header">
      <div className="brand">Florex Studio</div>
      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#technology">Tech</a>
        <a href="#projects">Work</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a className="button button--secondary nav-cta" href="#contact">
          Contact
        </a>
      </nav>
    </header>
  )
}

export default Navbar
