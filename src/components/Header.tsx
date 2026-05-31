function Header() {
  return (
    <header className="site-header" aria-label="Taka the Shiba navigation">
      <a className="brand" href="#top" aria-label="Taka the Shiba home">
        <span className="brand-mark" aria-hidden="true">TS</span>
        <span>Taka the Shiba</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#highlights">Highlights</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export { Header };
