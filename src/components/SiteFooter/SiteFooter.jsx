import "./SiteFooter.css";

export function SiteFooter({ pavadinimas, tekstas, nuorodos }) {
  return (
    <footer className="poraste">
      <div>
        <h3 className="poraste-pavadinimas">{pavadinimas}</h3>
        <p className="poraste-tekstas">{tekstas}</p>
      </div>
      <ul className="poraste-nuorodos">
        {nuorodos.map((nuoroda) => (
          <li key={nuoroda}>{nuoroda}</li>
        ))}
      </ul>
    </footer>
  );
}
