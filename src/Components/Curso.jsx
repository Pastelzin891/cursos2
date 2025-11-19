function Curso({ nome, carga, professor }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "8px",
      }}
    >
      <h2>{nome}</h2>
      <p><strong>Carga Horária:</strong> {carga}</p>
      <p><strong>Professor:</strong> {professor}</p>
    </div>
  );
}

export default Curso;
