import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import Home from "../pages/Home";
import Contacts from "../pages/Contacts";
import NotFound from "../pages/NotFound";

// ─────────────────────────────────────────────────────────────
// ESEMPIO 2 — Utilizzo base di React Router
//
// Componenti chiave:
//
//   BrowserRouter  → abilita la navigazione tramite HTML5 History API.
//                    Deve avvolgere TUTTO il codice che usa il router.
//
//   Routes         → contenitore che confronta l'URL corrente con
//                    le sue Route figlie e renderizza la prima che
//                    corrisponde (dall'alto verso il basso).
//
//   Route          → associa un "path" URL a un componente (element).
//
//   NavLink        → come <a href>, ma non ricarica la pagina.
//                    Aggiunge automaticamente la classe "active"
//                    quando il link corrisponde all'URL corrente.
//
// URL risultanti:
//   /           → <Home />
//   /contacts   → <Contacts />
//   /*          → <NotFound />   ← catch-all: cattura tutto il resto
// ─────────────────────────────────────────────────────────────

function Example2() {
  return (
    // BrowserRouter fornisce il contesto di routing a tutti i suoi figli
    <BrowserRouter>

      {/* La navbar può stare qui perché è dentro BrowserRouter */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container">
          <span className="navbar-brand fw-bold">Demo Router Base</span>
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              {/*
                "end" impedisce che il link "/" sia considerato
                "active" anche per path come "/contacts".
                Senza "end", "/" matcha qualsiasi URL che inizia con "/".
              */}
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contacts" className="nav-link">
                Contatti
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      {/*
        Routes scorre le Route dall'alto verso il basso e
        renderizza la prima il cui path corrisponde all'URL corrente.
        ⚠ Solo UNA Route viene renderizzata alla volta.
      */}
      <Routes>

        {/* http://localhost:5173/ */}
        <Route path="/" element={<Home />} />

        {/* http://localhost:5173/contacts */}
        <Route path="/contacts" element={<Contacts />} />

        {/*
          path="*" è il catch-all: cattura qualsiasi URL
          che non corrisponde alle Route definite sopra.
          Usato tipicamente per la pagina 404.
          Va sempre messo per ULTIMO.
        */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default Example2;
