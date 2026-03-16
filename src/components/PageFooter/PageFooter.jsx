import "./PageFooter.css";
import { Typography } from "../Typography/Typography";

export function PageFooter({ pavadinimas, tekstas }) {
  return (
    <footer className="footerBlokas">
      <Typography tipas="subantraste">{pavadinimas}</Typography>
      <div className="footerTurinys">
        <Typography tipas="pagrindinis">{tekstas}</Typography>
      </div>
    </footer>
  );
}
