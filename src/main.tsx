import "./styles.css";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Products } from "./components/Products";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import type { Product } from "./components/Products";

const highlights: readonly Product[] = [
  {
    name: "Photo archive",
    status: "Coming soon",
    description:
      "A curated place for the best Taka photos without sending everyone through a social feed.",
    href: "mailto:isaachsek@gmail.com",
    linkLabel: "Submit a Taka photo",
  },
  {
    name: "Updates",
    status: "Planned",
    description:
      "A simple update stream for milestones, favorite spots, and the occasional important announcement.",
    href: "mailto:isaachsek@gmail.com",
    linkLabel: "Contact Isaac",
  },
];

function App() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Products products={highlights} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export { App };
