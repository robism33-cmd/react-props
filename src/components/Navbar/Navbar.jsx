import "./Navbar.css";
import { Typography } from "../Typography/Typography";

export function Navbar({ pavadinimas, puslapioAntraste, nuorodos }) {
  return (
    <section className="navbarBlokas">
      <Typography tipas="subantraste">{pavadinimas}</Typography>
      <div className="navbarTurinys">
        <Typography tipas="antraste2" elementas="h1">
          {puslapioAntraste}
        </Typography>
        <ul className="navbarSarasas">
          {nuorodos.map((nuoroda) => (
            <li key={nuoroda}>{nuoroda}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
