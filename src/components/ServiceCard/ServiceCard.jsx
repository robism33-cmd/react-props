import "./ServiceCard.css";
import { Typography } from "../Typography/Typography";

export function ServiceCard({ pavadinimas, turinys }) {
  return (
    <article className="paslaugosKortele">
      <Typography tipas="antraste2" elementas="h3">
        {pavadinimas}
      </Typography>
      <Typography tipas="pagrindinis">({turinys})</Typography>
    </article>
  );
}
