function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-inner">
        <p className="eyebrow">Official Shiba headquarters</p>
        <h1>Small dog. Strong opinions. Excellent domain name.</h1>
        <p className="hero-copy">
          Taka the Shiba gets a proper corner of the internet for photos,
          updates, and whatever else a very serious Shiba decides is important.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#highlights">View highlights</a>
          <a className="button secondary" href="mailto:isaachsek@gmail.com">Contact Isaac</a>
        </div>
      </div>
    </section>
  );
}

export { Hero };
