import { useParams } from "react-router";

function Users() {
  // useParams() legge i segmenti dinamici dell'URL.
  // Es: se il path è "users/:userId" e l'URL è "/users/42",
  // allora userId === "42".
  const { userId } = useParams();

  return (
    <div className="container py-4">
      <h1 className="mb-4">Profilo Utente</h1>
      <div className="card" style={{ maxWidth: "400px" }}>
        <div className="card-body">
          <img src="/imgs/sadcat.webp" className="card-img-top" alt="" />
          <h5 className="card-title">Utente #{userId}</h5>
          <p className="card-text text-muted">
            Questo componente ha ricevuto il parametro{" "}
            <code>:userId</code> direttamente dall'URL.
          </p>
          <span className="badge bg-primary fs-6">ID: {userId}</span>
        </div>
      </div>
    </div>
  );
}

export default Users;
