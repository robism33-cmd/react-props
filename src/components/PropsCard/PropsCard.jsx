import "./PropsCard.css";

export function PropsCard({ numeris, pavadinimas, aprasymas }) {
  return (
    <article className="propsKortele">
      <p className="propsKortele-numeris">{numeris}</p>
      <h3 className="propsKortele-pavadinimas">{pavadinimas}</h3>
      <p className="propsKortele-aprasymas">{aprasymas}</p>
    </article>
  );
}
