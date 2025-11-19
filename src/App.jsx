import Curso from "./Components/Curso";


function App() {
  const cursos = [
    { nome: "Programação Web", carga: "40h", professor: "Marcos Silva" },
    { nome: "Banco de Dados", carga: "30h", professor: "Ana Pereira" },
    { nome: "Engenharia de Software", carga: "50h", professor: "João Costa" }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lista de Cursos</h1>

      
      {cursos.map((curso, index) => (
        <Curso
          key={curso}
          nome={curso.nome}
          carga={curso.carga}
          professor={curso.professor}
        />
      ))}
    </div>
  );
}

export default App;
