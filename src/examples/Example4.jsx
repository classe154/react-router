import { BrowserRouter, Routes, Route, NavLink, Outlet } from "react-router";
import Home from "../pages/Home";
import Contacts from "../pages/Contacts";
import NotFound from "../pages/NotFound";

// ─────────────────────────────────────────────────────────────
// ESEMPIO 4 — Layout condiviso con l'attributo "element" e <Outlet>
//
// Quando più pagine devono condividere navbar/footer, si usa il
// pattern "layout route":
//
//   1. Si crea un componente layout che contiene gli elementi
//      comuni (navbar, footer) e al suo interno <Outlet />.
//
//   2. Si usa <Route element={<MioLayout />}> come Route padre
//      (senza path → corrisponde a qualsiasi URL).
//
//   3. Le Route figlie vengono "iniettate" al posto di <Outlet />
//      nel momento del rendering.
//
// Struttura visiva risultante:
//   ┌──────────────────────┐
//   │  Navbar  (layout)    │
//   ├──────────────────────┤
//   │  <Outlet />          │  ← qui appare Home, Contacts, ecc.
//   ├──────────────────────┤
//   │  Footer  (layout)    │
//   └──────────────────────┘
//
// ⚠ Differenza con l'Esempio 3:
//   Qui la Route padre ha "element" (il layout) ma non ha "path".
//   Non aggiunge prefissi URL, ma avvolge le figlie nell'HTML del layout.
// ─────────────────────────────────────────────────────────────

// Layout definito inline per rendere l'esempio autocontenuto.
// In un progetto reale si mette in src/layouts/ (vedi App.jsx).
function DemoLayout() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand fw-bold">Demo Layout</span>
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contacts" className="nav-link">Contatti</NavLink>
            </li>
          </ul>
        </div>
      </nav>

      <main className="container py-4">
        {/*
          <Outlet /> è il punto di iniezione.
          React Router sostituisce questo tag con il componente
          della rotta figlia attiva (Home, Contacts, NotFound...).
          Se nessuna figlia corrisponde, Outlet non renderizza nulla.
        */}
        <Outlet />
      </main>

      <footer className="bg-secondary text-white text-center py-3">
        <small>Footer sempre visibile grazie al layout</small>
      </footer>
    </>
  );
}

function Example4() {
  return (
    <BrowserRouter>
      <Routes>

        {/*
          Route con element={<DemoLayout />} e senza path:
          questa Route corrisponde a qualsiasi URL.
          Il suo unico scopo è avvolgere le Route figlie nel layout.
        */}
        <Route element={<DemoLayout />}>

          <Route path="/" element={<Home />} />
          <Route path="/contacts" element={<Contacts />} />

          {/*
            Il catch-all va messo DENTRO il layout se vogliamo
            che la pagina 404 abbia ancora navbar e footer.
          */}
          <Route path="*" element={<NotFound />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default Example4;
