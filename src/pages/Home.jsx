function Home() {
  return (
    <div className="container py-5">
      <div className="p-5 bg-body-tertiary rounded-3">
        <h1 className="display-4 fw-bold">Benvenuto!</h1>
        <p className="col-md-8 fs-4 text-muted">
          Questa è la pagina principale dell'applicazione.
        </p>
        <p className="lead">
          Stai esplorando un progetto dimostrativo su <strong>React Router</strong>.
          Usa la navbar in alto per navigare tra le pagine senza ricaricare il browser.
        </p>
      </div>
    </div>
  );
}

export default Home;
