"use client";

import { useState } from "react";
import data from "@/data/exhibits.json";

export default function SuggestForm() {
  const [submitted, setSubmitted] = useState(false);
  const [naziv, setNaziv] = useState("");
  const [godina, setGodina] = useState("");
  const [kategorija, setKategorija] = useState("racunari");
  const [opis, setOpis] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="suggest-card" role="status" aria-live="polite">
        <p className="mono acc">PREDLOG ZABELEŽEN</p>
        <h2>Hvala na doprinosu zbirci!</h2>
        <p className="dim">
          Predlog za eksponat <strong>{naziv}</strong> ({godina}) u kategoriji{" "}
          <strong>{kategorija}</strong> je pripremljen za pregled uredničkog tima.
        </p>
        <button
          type="button"
          className="btn btn-outline sm"
          onClick={() => {
            setSubmitted(false);
            setNaziv("");
            setGodina("");
            setOpis("");
          }}
        >
          Pošalji novi predlog <span>↗</span>
        </button>
      </div>
    );
  }

  return (
    <form className="suggest-card" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="suggest-naziv" className="mono acc">
          NAZIV EKSPONATA
        </label>
        <input
          id="suggest-naziv"
          type="text"
          required
          placeholder="npr. Atari 2600"
          value={naziv}
          onChange={(e) => setNaziv(e.target.value)}
          className="form-input"
        />
      </div>

      <div className="form-split">
        <div className="form-row">
          <label htmlFor="suggest-kategorija" className="mono acc">
            KATEGORIJA
          </label>
          <select
            id="suggest-kategorija"
            value={kategorija}
            onChange={(e) => setKategorija(e.target.value)}
            className="form-input"
          >
            {data.categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="suggest-godina" className="mono acc">
            GODINA
          </label>
          <input
            id="suggest-godina"
            type="text"
            required
            pattern="[0-9]{4}"
            placeholder="1983"
            value={godina}
            onChange={(e) => setGodina(e.target.value)}
            className="form-input"
          />
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="suggest-opis" className="mono acc">
          PRIČA ILI OPIS
        </label>
        <textarea
          id="suggest-opis"
          rows={4}
          required
          placeholder="Kratka priča o uređaju, kako je korišćen ili zašto je poseban..."
          value={opis}
          onChange={(e) => setOpis(e.target.value)}
          className="form-input"
        />
      </div>

      <div>
        <button type="submit" className="btn btn-lime">
          Pošalji predlog <span>↗</span>
        </button>
      </div>
    </form>
  );
}
