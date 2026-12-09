const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let materias = [
  { id: 1, nombre: "Matematica", cupo: 10 },
  { id: 2, nombre: "Programacion", cupo: 10 },
  { id: 3, nombre: "Base de Datos", cupo: 10 }
];

let inscripciones = [];

app.get("/api/materias", (req, res) => {

  let resultado = materias.map(materia => {

    let cantidad = inscripciones.filter(
      i => i.materiaId === materia.id
    ).length;

    return {
      ...materia,
      disponibles: materia.cupo - cantidad
    };
  });

  res.json(resultado);
});

app.get("/api/inscripciones", (req, res) => {

  res.json(inscripciones);

});

app.post("/api/inscripciones", (req, res) => {

  const { nombre, apellido, dni, email, materiaId } = req.body;

  const materia = materias.find(
    m => m.id === Number(materiaId)
  );

  if (!materia) {
    return res.status(404).json({
      mensaje: "Materia no encontrada"
    });
  }

  const repetido = inscripciones.find(
    i => i.dni === dni && i.materiaId === materia.id
  );

  if (repetido) {
    return res.status(400).json({
      mensaje: "El alumno ya esta inscripto"
    });
  }

  const cantidad = inscripciones.filter(
    i => i.materiaId === materia.id
  ).length;

  if (cantidad >= materia.cupo) {
    return res.status(400).json({
      mensaje: "No hay cupos disponibles"
    });
  }

  const nuevaInscripcion = {
    id: inscripciones.length + 1,
    nombre,
    apellido,
    dni,
    email,
    materiaId: materia.id,
    materia: materia.nombre
  };

  inscripciones.push(nuevaInscripcion);

  res.json({
    mensaje: "Inscripcion realizada correctamente"
  });

});

app.listen(3000, () => {
  console.log("Servidor iniciado en puerto 3000");
});