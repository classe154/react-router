import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import Home from "../pages/Home";
import Contacts from "../pages/Contacts";
import NotFound from "../pages/NotFound";

// ─────────────────────────────────────────────────────────────
// ESEMPIO 3 — Rotte annidate tramite l'attributo "path"
//
// Le Route possono essere annidate: la Route padre definisce un
// prefisso condiviso, le Route figlie ereditano quel prefisso.
//
// Struttura:
//   <Route path="sezione">            ← prefisso "/sezione"
//     <Route path="" ... />           → /sezione
//     <Route path="contacts" ... />   → /sezione/contacts
//   </Route>
//
// ⚠ Differenza fondamentale con l'Esempio 4:
//   Qui la Route padre ha SOLO "path", non ha "element".
//   Serve unicamente a raggruppare il prefisso URL:
//   non renderizza nulla di proprio e non crea alcun layout.
// ─────────────────────────────────────────────────────────────

function Example3() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-warning">
        <div className="container">
          <span className="navbar-brand fw-bold text-dark">Demo Rotte Annidate</span>
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              {/* I NavLink usano il path assoluto completo */}
              <NavLink to="/sezione" end className="nav-link text-dark">
                Home Sezione
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/sezione/contacts" className="nav-link text-dark">
                Contatti Sezione
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      <Routes>

        {/*
          Route padre: definisce il prefisso "sezione".
          Non ha element → non aggiunge alcun HTML, raggruppa solo i path.
          I figli ereditano il prefisso: il loro path finale sarà
          "/sezione" + il loro path relativo.
        */}
        <Route path="sezione">

          {/* path="" → corrisponde esattamente a /sezione */}
          <Route path="" element={<Home />} />

          {/* path="contacts" → corrisponde a /sezione/contacts */}
          <Route path="contacts" element={<Contacts />} />

        </Route>

        {/* Catch-all per qualsiasi URL fuori da /sezione/... */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default Example3;
