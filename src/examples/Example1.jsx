import { useState } from "react";
import Home from "../pages/Home";
import Contacts from "../pages/Contacts";

// ─────────────────────────────────────────────────────────────
// ESEMPIO 1 — Navigazione simulata con useState
//
// Prima di usare React Router, la "pagina corrente" veniva
// spesso gestita con una variabile di stato React.
//
// LIMITI di questo approccio:
//   ✗ L'URL non cambia → non si può condividere il link diretto
//   ✗ Il tasto Avanti/Indietro del browser non funziona
//   ✗ Al refresh si torna sempre alla pagina iniziale
//   ✗ Non c'è supporto per il deep-linking
//
// → Negli esempi successivi vedremo come React Router risolve
//   tutti questi problemi.
// ─────────────────────────────────────────────────────────────

function Example1() {
  // "page" tiene traccia di quale scheda è attiva
  const [page, setPage] = useState("home");

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand fw-bold">Demo useState</span>
          <ul className="navbar-nav ms-auto gap-2">

            {/* Cambiamo "page" con onClick — nessun URL coinvolto */}
            <li className="nav-item">
              <button
                className={`btn btn-link nav-link text-white ${page === "home" ? "fw-bold text-decoration-underline" : ""}`}
                onClick={() => setPage("home")}
              >
                Home
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`btn btn-link nav-link text-white ${page === "contacts" ? "fw-bold text-decoration-underline" : ""}`}
                onClick={() => setPage("contacts")}
              >
                Contatti
              </button>
            </li>

          </ul>
        </div>
      </nav>

      {/*
        Rendering condizionale: mostriamo solo il componente
        corrispondente al valore corrente di "page".
      */}
      <main>
        {page === "home" && <Home />}
        {page === "contacts" && <Contacts />}
      </main>
    </>
  );
}

export default Example1;
