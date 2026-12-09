
import { useState } from "react";
import { useEffect } from "react";

function App() {

  const [materias, setMaterias] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [dni, setDni] = useState("");
  const [email, setEmail] = useState("");
  const [materiaId, setMateriaId] = useState("");

  const [mensaje, setMensaje] = useState("");

  function cargarMaterias() {

    fetch("http://localhost:3000/api/materias")
      .then(res => res.json())
      .then(data => setMaterias(data));

  }

  function cargarInscripciones() {

    fetch("http://localhost:3000/api/inscripciones")
      .then(res => res.json())
      .then(data => setInscripciones(data));

  }

  useEffect(() => {
    cargarMaterias();
    cargarInscripciones();
  }, []);

  function inscribir(e) {

    e.preventDefault();

    if (
      nombre === "" ||
      apellido === "" ||
      dni === "" ||
      email === "" ||
      materiaId === ""
    ) {
      return;
    }

    const datos = {
      nombre,
      apellido,
      dni,
      email,
      materiaId
    };

    fetch("http://localhost:3000/api/inscripciones", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(datos)

    })
      .then(res => res.json())
      .then(data => {

        setMensaje(data.mensaje);

        cargarMaterias();
        cargarInscripciones();

        setNombre("");
        setApellido("");
        setDni("");
        setEmail("");
        setMateriaId("");

      });

  }

  return (

    <div>

      <h1>Inscripciones a materias</h1>

      <h2>Materias disponibles</h2>

      <table>

        <thead>
          <tr>
            <th>Materia</th>
            <th>Cupo total</th>
            <th>Cupos disponibles</th>
          </tr>
        </thead>

        <tbody>

          {materias.map(materia => (

            <tr key={materia.id}>
              <td>{materia.nombre}</td>
              <td>{materia.cupo}</td>
              <td>{materia.disponibles}</td>
            </tr>

          ))}

        </tbody>

      </table>

      <h2>Inscribir alumno</h2>

      <form onSubmit={inscribir}>

        <label>Nombre:</label>
        <input
          value={nombre}
          onChange={e => setNombre(e.target.value)}
        />

        <label>Apellido:</label>
        <input
          value={apellido}
          onChange={e => setApellido(e.target.value)}
        />

        <label>DNI:</label>
        <input
          value={dni}
          onChange={e => setDni(e.target.value)}
        />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <label>Materia:</label>

        <select
          value={materiaId}
          onChange={e => setMateriaId(e.target.value)}
        >

          <option value="">Seleccionar materia</option>

          {materias.map(materia => (

            <option
              key={materia.id}
              value={materia.id}
              disabled={materia.disponibles === 0}
            >
              {materia.nombre}
            </option>

          ))}

        </select>

        <button type="submit">
          Inscribirse
        </button>

      </form>

      <p>{mensaje}</p>

      <h2>Alumnos inscriptos</h2>

      <table>

        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>DNI</th>
            <th>Email</th>
            <th>Materia</th>
          </tr>
        </thead>

        <tbody>

          {inscripciones.map(inscripcion => (

            <tr key={inscripcion.id}>
              <td>{inscripcion.nombre}</td>
              <td>{inscripcion.apellido}</td>
              <td>{inscripcion.dni}</td>
              <td>{inscripcion.email}</td>
              <td>{inscripcion.materia}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default App;
