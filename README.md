# React Router — Guida Pratica

Progetto dimostrativo per il corso di sviluppo frontend. Gli esempi mostrano l'evoluzione da una navigazione artigianale con `useState` fino a un'app completa con React Router.

---

## Concetti teorici

### Cos'è una SPA e perché serve un router?

Una **Single Page Application (SPA)** è un'applicazione web che carica una sola pagina HTML e aggiorna il contenuto dinamicamente senza mai ricaricare il browser.

Il problema: il browser gestisce la navigazione tramite URL, ma una SPA ha un solo file HTML. Un **router** risolve questo problema sincronizzando l'URL con il componente React da visualizzare, sfruttando la **HTML5 History API** (`pushState`, `popState`) per modificare la barra degli indirizzi senza inviare richieste al server.

### Installazione

```bash
pnpm add react-router
```

> A partire dalla versione 7, il pacchetto si chiama `react-router` (non più `react-router-dom`).

---

## Componenti principali

| Componente | Ruolo |
|---|---|
| `<BrowserRouter>` | Provider del contesto di routing. Deve avvolgere tutta l'app (o la parte che usa il router). |
| `<Routes>` | Contenitore che confronta l'URL corrente con le sue `<Route>` figlie e renderizza la **prima** che corrisponde. |
| `<Route>` | Associa un `path` URL a un componente (`element` o `Component`). |
| `<Link>` | Ancora di navigazione. Aggiorna l'URL senza ricaricare la pagina. |
| `<NavLink>` | Come `<Link>`, ma aggiunge automaticamente la classe `active` quando il link corrisponde all'URL corrente. |
| `<Outlet>` | Segnaposto nei layout: indica dove React Router deve inserire il componente della rotta figlia attiva. |

## Hook principali

| Hook | Descrizione |
|---|---|
| `useParams()` | Legge i segmenti dinamici dell'URL (es. `:userId`). |
| `useNavigate()` | Naviga programmaticamente via codice (es. dopo un submit). |
| `useLocation()` | Accede all'oggetto `location` corrente (pathname, search, state…). |

---

## Gli esempi in dettaglio

### Esempio 1 — Navigazione simulata con `useState`

**File:** `src/examples/Example1.jsx`

Prima di usare un router, la navigazione veniva spesso simulata con una variabile di stato React che teneva traccia della "pagina corrente". Il componente mostrava il contenuto giusto tramite rendering condizionale.

```jsx
const [page, setPage] = useState("home");

{page === "home" && <Home />}
{page === "contacts" && <Contacts />}
```

**Limiti di questo approccio:**
- L'URL non cambia → non si può condividere il link diretto alla pagina
- Il tasto Avanti/Indietro del browser non funziona
- Al refresh si torna sempre alla pagina iniziale
- Non c'è supporto per il deep-linking (aprire una pagina specifica da un URL esterno)

---

### Esempio 2 — Router base con più rotte e catch-all

**File:** `src/examples/Example2.jsx`

Introduce i quattro componenti fondamentali di React Router.

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/"         element={<Home />} />
    <Route path="/contacts" element={<Contacts />} />
    <Route path="*"         element={<NotFound />} />  {/* catch-all */}
  </Routes>
</BrowserRouter>
```

- `BrowserRouter` deve avvolgere tutto il codice che usa il router.
- `Routes` seleziona la prima `Route` il cui `path` corrisponde all'URL corrente.
- `path="*"` è il **catch-all**: cattura qualsiasi URL non abbinato dalle Route precedenti. Va sempre messo per **ultimo**.
- `NavLink` con la prop `end` su "/" evita che rimanga `active` anche quando si visita `/contacts`.

---

### Esempio 3 — Rotte annidate tramite `path`

**File:** `src/examples/Example3.jsx`

Le `Route` possono essere annidate. La Route padre definisce un **prefisso condiviso**; le Route figlie ereditano quel prefisso nel loro path finale.

```jsx
<Route path="sezione">
  <Route path=""         element={<Home />} />     {/* → /sezione         */}
  <Route path="contacts" element={<Contacts />} /> {/* → /sezione/contacts */}
</Route>
```

> **Nota:** La Route padre ha solo `path`, **non** ha `element`. Non renderizza nulla di proprio: serve esclusivamente a raggruppare i path. Questo la distingue dall'Esempio 4.

---

### Esempio 4 — Layout condiviso con `element` e `<Outlet>`

**File:** `src/examples/Example4.jsx`  
**Layout:** `src/layouts/PageLayout.jsx`

Quando più pagine condividono navbar e footer, si usa il pattern **layout route**:

1. Si crea un componente layout con gli elementi comuni e `<Outlet />` al centro.
2. Si usa `<Route element={<Layout />}>` come Route padre (senza `path`).
3. Le Route figlie vengono "iniettate" al posto di `<Outlet />`.

```jsx
// Nel layout:
<>
  <Navbar />
  <main>
    <Outlet />   {/* ← qui appare la pagina figlia attiva */}
  </main>
  <Footer />
</>

// Nelle Routes:
<Route element={<DemoLayout />}>
  <Route path="/"         element={<Home />} />
  <Route path="/contacts" element={<Contacts />} />
  <Route path="*"         element={<NotFound />} />
</Route>
```

> **⚠ Catch-all e layout:** se si vuole che anche la pagina 404 mostri navbar e footer, il `path="*"` va messo **dentro** il layout route, non fuori.

> **Differenza con l'Esempio 3:** qui la Route padre ha `element` (il layout) ma non ha `path`. Non aggiunge prefissi URL, avvolge solo le figlie nell'HTML del layout.

---

### App.jsx — Esempio completo

**File:** `src/App.jsx`

Riunisce tutti i concetti precedenti e introduce tre novità:

#### `index` — rotta predefinita del padre

```jsx
<Route Component={PageLayout}>
  <Route index Component={Home} />    {/* → / */}
  ...
</Route>
```

`index` è equivalente a `path=""` ma più esplicito: indica la rotta "default" che viene mostrata quando l'URL corrisponde esattamente al padre.

#### Rotta parametrica con `:nomeParametro`

```jsx
<Route path="users/:userId" Component={Users} />
```

Il segmento `:userId` è dinamico: cattura qualsiasi valore in quella posizione dell'URL e lo rende disponibile nel componente tramite `useParams()`.

```jsx
// In Users.jsx
const { userId } = useParams();  // es. "42" per /users/42
```

#### `Component` vs `element`

| Sintassi | Quando usarla |
|---|---|
| `element={<MioComp />}` | Quando devi passare props al componente. |
| `Component={MioComp}` | Quando non passi props (React Router crea l'elemento internamente). |

Entrambe sono equivalenti per l'uso base.

---

## Struttura del progetto

```
src/
├── examples/
│   ├── Example1.jsx   # Navigazione con useState (senza router)
│   ├── Example2.jsx   # Router base: BrowserRouter, Routes, Route, NavLink
│   ├── Example3.jsx   # Rotte annidate tramite "path"
│   └── Example4.jsx   # Layout condiviso con element e Outlet
├── layouts/
│   └── PageLayout.jsx # Layout con navbar, Outlet, footer
├── pages/
│   ├── Home.jsx
│   ├── Contacts.jsx
│   ├── Users.jsx      # Usa useParams() per leggere :userId dall'URL
│   └── NotFound.jsx   # Pagina 404
├── App.jsx            # Esempio completo finale
└── main.jsx           # Entry point — importa Bootstrap
```

---

## Avvio del progetto

```bash
pnpm install
pnpm dev
```

L'applicazione sarà disponibile su `http://localhost:5173`.

Per provare i singoli esempi, importare il componente desiderato in `main.jsx` al posto di `<App />`.
