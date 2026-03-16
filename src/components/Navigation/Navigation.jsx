import "./Navigation.css";

export function Navigation({ logotipas, nuorodos }) {
  return (
    <header className="navigacija">
      <div className="navigacija-logotipas">{logotipas}</div>
      <nav>
        <ul className="navigacija-sarasas">
          {nuorodos.map((nuoroda) => (
            <li key={nuoroda}>{nuoroda}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
