import React, { useState } from "react";
import { activities } from "./data.js";

// ─────────────────────────────────────────────────────────────
// 1) ActivityCard — shfaq NJË aktivitet.
//    Merr të dhënat nga prindi përmes props ({ activity }).
//    Nuk ka gjendje (state) të vetën: vetëm shfaq atë që i jepet.
// ─────────────────────────────────────────────────────────────
function ActivityCard({ activity }) {
  const isFree = activity.price === 0;
  const isFull = activity.places === 0;

  return (
    <article className="card">
      <h3>{activity.title}</h3>
      <p className="muted">{activity.category}</p>
      <p>Çmimi: {isFree ? "Falas" : activity.price + " €"}</p>
      <p>{isFull ? "Nuk ka vende të lira" : "Vende të lira: " + activity.places}</p>
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// 2) FilterBar — fusha e kërkimit + zgjedhja e kategorisë.
//    Vlerat (search, category) NUK ruhen këtu, por te App.
//    FilterBar vetëm i shfaq dhe, kur përdoruesi shkruan/zgjedh,
//    thërret funksionet onSearchChange / onCategoryChange që i dha App.
//    Kjo quhet "input i kontrolluar": value vjen nga state-i.
// ─────────────────────────────────────────────────────────────
function FilterBar({ search, onSearchChange, category, onCategoryChange, categories }) {
  return (
    <div className="controls">
      <label>
        Kërko:{" "}
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="p.sh. poster"
        />
      </label>

      <label>
        Kategoria:{" "}
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="Të gjitha">Të gjitha</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3) App — komponenti kryesor.
//    Mban gjendjen (useState) dhe vendos çfarë shfaqet.
// ─────────────────────────────────────────────────────────────
export default function App() {
  // useState kthen [vlera, funksioni që e ndryshon vlerën]
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Të gjitha");

  // Lista e kategorive pa përsëritje, e nxjerrë nga data.js
  // (Set heq duplikatet: ["Praktikë", "Shkencë", "Art"]).
  const categories = [...new Set(activities.map((a) => a.category))];

  // Filtrimi bëhet gjatë render-it: sa herë ndryshon state-i,
  // React e thërret App përsëri dhe kjo listë llogaritet nga e para.
  const text = search.trim().toLowerCase(); // "POSTER" → "poster"
  const visible = activities.filter((activity) => {
    const matchesText = activity.title.toLowerCase().includes(text);
    const matchesCategory = category === "Të gjitha" || activity.category === category;
    return matchesText && matchesCategory;
  });

  return (
    <>
      <header>
        <h1>Katalogu i aktiviteteve</h1>
      </header>

      <main>
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
        />

        {/* Numri i rezultateve */}
        <output>U gjetën {visible.length} aktivitete</output>

        {/* Gjendja bosh ose lista me karta */}
        {visible.length === 0 ? (
          <p className="error">Asnjë aktivitet nuk përputhet me kërkimin.</p>
        ) : (
          <div className="grid">
            {visible.map((activity) => (
              // key i thotë React-it cila kartë është cila
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
