import { Link } from "react-router";

function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <h2 className="mb-3">Pagina non trovata</h2>
      <p className="text-muted mb-4">
        La rotta che hai cercato non esiste. Controlla l'URL o torna alla home.
      </p>
      <Link to="/" className="btn btn-primary">
        Torna alla Home
      </Link>
    </div>
  );
}

export default NotFound;
