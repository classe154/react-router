import { Outlet, NavLink } from "react-router";

// PageLayout è il componente di layout condiviso.
// Viene usato come Route padre in App.jsx:
//
//   <Route Component={PageLayout}>
//     <Route index Component={Home} />
//     <Route path="contacts" Component={Contacts} />
//   </Route>
//
// Tutti i figli vengono renderizzati al posto di <Outlet />.

function PageLayout() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand fw-bold">React Router</span>

          <ul className="navbar-nav ms-auto gap-2">
            {/*
              NavLink è come <a>, ma aggiunge automaticamente
              la classe CSS "active" quando il link corrisponde
              all'URL corrente.
              La prop "end" su Home evita che rimanga "active"
              anche quando si visita /contacts o /users/...
            */}
            <li className="nav-item">
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contacts" className="nav-link">
                Contatti
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/users/42" className="nav-link">
                Utente #42
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      <main className="container py-4">
        {/*
          Outlet è il "segnaposto" dove React Router inserisce
          il componente della rotta figlia attiva.
          Senza Outlet le rotte figlie non vengono mai visualizzate.
        */}
        <Outlet />
      </main>

      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <small>&copy; 2025 — React Router Demo</small>
      </footer>
    </>
  );
}

export default PageLayout;
