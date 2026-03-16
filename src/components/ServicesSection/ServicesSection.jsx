import "./ServicesSection.css";
import { Typography } from "../Typography/Typography";
import { ServiceCard } from "../ServiceCard/ServiceCard";

export function ServicesSection({ pavadinimas, blokoAntraste, korteles }) {
  return (
    <section className="paslaugosBlokas">
      <Typography tipas="subantraste">{pavadinimas}</Typography>
      <div className="paslaugosTurinys">
        <Typography tipas="antraste2" elementas="h2">
          {blokoAntraste}
        </Typography>
        <div className="paslauguTinklelis">
          {korteles.map((kortele, index) => (
            <ServiceCard
              key={`${kortele.pavadinimas}-${index}`}
              pavadinimas={kortele.pavadinimas}
              turinys={kortele.turinys}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
