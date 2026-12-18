import React, { useState } from "react";
import { items } from "./data.js";
import { selectExpenses, sumExpenses, isOver } from "./logic.js";
const budget = 20;
function Card({ item }) {
  const [query, setQuery] = useState("Të gjitha")
  value = {query}
  onChange { e => e.target.value}

  
  return <article className="card">
    {isOver && <p>Buxheti u kalua: {sumExpenses(shown)} </p>}
    {!isOver && <p>Brenda buxhetit: {sumExpenses(shown)} </p>}

    

  </article>;
}

export default function App() {
  return <main>
    <h1>Menaxhimi i shpenzimeve</h1>
    <label>Kategoria <select >
        <option>Të gjitha</option><option>Ushqim</option><option>Transport</option>
        <option>Studime</option><option>Argëtim</option>
      </select></label>
    <div className="grid" > 

    </div>
    
  </main>;
}
