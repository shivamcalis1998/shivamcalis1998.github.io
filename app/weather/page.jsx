import { readFileSync } from "node:fs";
import { cwd } from "node:process";
import Weather from "./weather";
import "./weather.css";

export const metadata = { title: "City weather forecast | Shivam Swami" };

export default function ForecastPage() {
  const source = readFileSync(cwd() + "/app/weather/weather.jsx", "utf8");
  return (
    <main className="weather">
      <a href="/">← Shivam Swami</a>
      <Weather />
      <footer>
        Forecast data from <a href="https://open-meteo.com/">Open-Meteo</a> ·{" "}
        <a href="#source">View source</a>
      </footer>
      <section id="source">
        <h2>Forecast source</h2>
        <pre tabIndex={0}>{source}</pre>
      </section>
    </main>
  );
}
