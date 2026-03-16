import "./HeroSection.css";

export function HeroSection({
  etikete,
  antraste,
  tekstas,
  pagrindinisMygtukas,
  antrinisMygtukas,
}) {
  return (
    <section className="hero">
      <p className="hero-etikete">{etikete}</p>
      <h1 className="hero-antraste">{antraste}</h1>
      <p className="hero-tekstas">{tekstas}</p>
      <div className="hero-mygtukai">
        <button className="hero-mygtukas hero-mygtukas-pagrindinis">
          {pagrindinisMygtukas}
        </button>
        <button className="hero-mygtukas">{antrinisMygtukas}</button>
      </div>
    </section>
  );
}
