import "./SectionHeader.css";

export function SectionHeader({ virsutineEilute, antraste, tekstas }) {
  return (
    <section className="skyriausAntraste">
      <p className="skyriausAntraste-virsus">{virsutineEilute}</p>
      <h2 className="skyriausAntraste-pavadinimas">{antraste}</h2>
      <p className="skyriausAntraste-tekstas">{tekstas}</p>
    </section>
  );
}
