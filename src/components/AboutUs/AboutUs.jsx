import "./AboutUs.css";
import { Typography } from "../Typography/Typography";

export function AboutUs({ pavadinimas, antraste, tekstas }) {
  return (
    <section className="apieMusBlokas">
      <Typography tipas="subantraste">{pavadinimas}</Typography>
      <div className="apieMusTurinys">
        <Typography tipas="antraste2" elementas="h2">
          {antraste}
        </Typography>
        <Typography tipas="pagrindinis">{tekstas}</Typography>
      </div>
    </section>
  );
}
