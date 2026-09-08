import { createFileRoute } from "@tanstack/react-router";
import "../styles/portfolio.css";
import PortfolioApp from "../components/portfolio/PortfolioApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meriem Benfekhadou — Ingénieure Logicielle Full Stack" },
      {
        name: "description",
        content:
          "Ingénieure logicielle (Master en Ingénierie Logicielle, USTHB) chez IT Dev — Filière FNI : applications web, mobile et desktop, architecture Microservices.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Meriem Benfekhadou — Ingénieure Logicielle Full Stack" },
      {
        property: "og:description",
        content:
          "Portfolio : expérience, architecture Microservices, compétences et projets web, mobile et desktop.",
      },
    ],

    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap",
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return <PortfolioApp />;
}
