function Contacts() {
  return (
    <div className="container py-4">
      <h1 className="mb-4">Contatti</h1>
      <p className="text-muted mb-3">
        Qui trovi le informazioni di contatto dell'azienda.
      </p>
      <img src="/imgs/sadcat.webp" className="img-fluid" alt="" />
      <ul className="list-group list-group-flush">
        <li className="list-group-item">
          <strong>Email:</strong> info@example.com
        </li>
        <li className="list-group-item">
          <strong>Telefono:</strong> +39 02 1234567
        </li>
        <li className="list-group-item">
          <strong>Indirizzo:</strong> Via Roma 1, Milano
        </li>
      </ul>
    </div>
  );
}

export default Contacts;
