import { BrowserRouter, Routes, Route } from "react-router";

import PageLayout from "./layouts/PageLayout";
import Home from "./pages/Home";
import Contacts from "./pages/Contacts";
import Users from "./pages/Users";
import NotFound from "./pages/NotFound";

// ─────────────────────────────────────────────────────────────
// App.jsx — Esempio completo
//
// Questo file riunisce tutti i concetti degli esempi precedenti:
//
//   ① BrowserRouter + Routes + Route       (vedi Example2)
//   ② Layout con Outlet                    (vedi Example4)
//   ③ Rotte annidate                       (vedi Example3)
//   ④ Rotta "index"   → path implicito "/"
//   ⑤ Rotta parametrica → path "users/:userId"
//   ⑥ Prop "Component" → sintassi alternativa a "element"
// ─────────────────────────────────────────────────────────────

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/*
          ⑥ Component={PageLayout} è equivalente a element={<PageLayout />}.
          Si preferisce "Component" quando non si passano props al componente,
          perché evita di creare un nuovo elemento JSX ad ogni render.

          Questa Route non ha "path" → è una layout route: corrisponde
          a qualsiasi URL e avvolge le figlie nel layout (navbar + footer).
        */}
        <Route Component={PageLayout}>

          {/*
            ④ index: sostituisce path="".
            Corrisponde ESATTAMENTE all'URL del padre (qui "/").
            Più esplicito di path="" e chiarisce l'intenzione.
            → http://localhost:5173/
          */}
          <Route index Component={Home} />

          {/* → http://localhost:5173/contacts */}
          <Route path="contacts" Component={Contacts} />

          {/*
            ⑤ ":userId" è un segmento dinamico (parametro).
            Tutto ciò che segue "/users/" viene catturato come "userId".
            Il componente Users legge il valore con useParams().
            → http://localhost:5173/users/42
          */}
          <Route path="users/:userId" Component={Users} />

          {/*
            Catch-all posizionato DENTRO il layout:
            così anche la pagina 404 mostra navbar e footer.
            → http://localhost:5173/qualsiasi-cosa
          */}
          <Route path="*" Component={NotFound} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
