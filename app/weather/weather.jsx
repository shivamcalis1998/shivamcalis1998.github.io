"use client";
import { useEffect, useState } from "react";

const cities = {
  Gurugram: [28.46, 77.03],
  Bikaner: [28.02, 73.31],
  Jaipur: [26.91, 75.79],
  Delhi: [28.61, 77.21],
  Bengaluru: [12.97, 77.59],
  Mumbai: [19.08, 72.88],
  Kolkata: [22.57, 88.36],
  Chennai: [13.08, 80.27],
  Hyderabad: [17.39, 78.49],
  London: [51.51, -0.13],
  Tokyo: [35.68, 139.69],
  "New York": [40.71, -74.01],
};
export default function Weather() {
  const [city, select] = useState("Gurugram");
  const [forecast, setForecast] = useState(null);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const [latitude, longitude] = cities[city];
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      timezone: "auto",
      forecast_days: "3",
      daily:
        "temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    });
    const timer = setTimeout(() => controller.abort(), 12000);
    let active = true;
    setForecast(null);
    fetch("https://api.open-meteo.com/v1/forecast?" + params, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw Error();
        return res.json();
      })
      .then(({ daily }) => {
        if (!daily?.time?.length) throw Error();
        if (active) setForecast(daily);
      })
      .catch(() => {
        if (active) setForecast(false);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [city, attempt]);
  return (
    <section>
      <p>Three-day forecast · Local dates</p>
      <h1>
        City weather<span>.</span>
      </h1>
      <select
        aria-label="City"
        value={city}
        onChange={(e) => select(e.target.value)}
      >
        {Object.keys(cities).map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
      <div aria-live="polite" className="days">
        {forecast === false ? (
          <div>
            Forecast unavailable.{" "}
            <button onClick={() => retry((n) => n + 1)}>Try again</button>
          </div>
        ) : !forecast ? (
          "Loading forecast…"
        ) : (
          forecast.time.map((date, i) => (
            <article key={date}>
              <time dateTime={date}>
                {new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })}
              </time>
              <strong>{Math.round(forecast.temperature_2m_max[i])}°C</strong>
              Low {Math.round(forecast.temperature_2m_min[i])}°C
              <br />
              Chance of rain {forecast.precipitation_probability_max[i] ?? "–"}%
            </article>
          ))
        )}
      </div>
    </section>
  );
}
