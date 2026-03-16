import "./App.css";
import { Typography } from "./components/Typography/Typography";
import { Navbar } from "./components/Navbar/Navbar";
import { PageHeader } from "./components/PageHeader/PageHeader";
import { ServicesSection } from "./components/ServicesSection/ServicesSection";
import { AboutUs } from "./components/AboutUs/AboutUs";
import { PageFooter } from "./components/PageFooter/PageFooter";

const navigacijosNuorodos = ["Pradzia", "Paslaugos", "Apie mus", "Kontaktai"];
const paslauguKorteles = [
  { pavadinimas: "Paslauga komponentas", turinys: "koks norisi turinys" },
  { pavadinimas: "Paslauga komponentas", turinys: "koks norisi turinys" },
  { pavadinimas: "Paslauga komponentas", turinys: "koks norisi turinys" },
];

function App() {
  return (
    <div className="app-componentas">
      <Typography tipas="antraste">App komponentas</Typography>

      <Navbar
        pavadinimas="Navbar komponentas"
        puslapioAntraste="Puslapio pavadinimas"
        nuorodos={navigacijosNuorodos}
      />

      <PageHeader
        pavadinimas="Header komponentas"
        antraste="Antraste, paragrafas ir mygtukas"
        tekstas="Sis turinys centruotas siame header'yje"
        mygtukoTekstas="Mygtukas"
      />

      <main className="pagrindinis">
        <ServicesSection
          pavadinimas="Paslaugos komponentas"
          blokoAntraste="Bloko antraste"
          korteles={paslauguKorteles}
        />

        <AboutUs
          pavadinimas="ApieMus komponentas"
          antraste="Bloko antraste"
          tekstas="Tekstas su arba be nuotraukos"
        />
      </main>

      <PageFooter
        pavadinimas="Footer komponentas"
        tekstas="Pora paragrafu, gal dar kazkas"
      />
    </div>
  );
}

export default App;
