import "./PropsList.css";

export function PropsList({ pavadinimas, eilutes, pastaba }) {
  return (
    <section className="propsSarasas">
      <h2 className="propsSarasas-pavadinimas">{pavadinimas}</h2>
      <dl className="propsSarasas-lentele">
        {eilutes.map((eilute) => (
          <div className="propsSarasas-eilute" key={eilute.pavadinimas}>
            <dt>{eilute.pavadinimas}</dt>
            <dd>{eilute.paaiskinimas}</dd>
          </div>
        ))}
      </dl>
      <p className="propsSarasas-pastaba">{pastaba}</p>
    </section>
  );
}
