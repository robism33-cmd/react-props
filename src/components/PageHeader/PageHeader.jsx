import "./PageHeader.css";
import { Typography } from "../Typography/Typography";

export function PageHeader({ pavadinimas, antraste, tekstas, mygtukoTekstas }) {
  return (
    <section className="headerBlokas">
      <Typography tipas="subantraste">{pavadinimas}</Typography>
      <div className="headerCentras">
        <Typography tipas="antraste2" elementas="h2">
          {antraste}
        </Typography>
        <Typography tipas="pagrindinis">{tekstas}</Typography>
        <button className="headerMygtukas">{mygtukoTekstas}</button>
      </div>
    </section>
  );
}
