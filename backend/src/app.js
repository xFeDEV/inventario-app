// IA-CONSULTA: Entry point para la API REST del módulo de inventario
// IA-SUGERENCIA: Express.js como framework HTTP por su madurez y ecosistema
// IA-DECISION: Express es liviano, ampliamente adoptado y suficiente para una API REST CRUD.
//   No se justifica un framework más pesado (NestJS) para el alcance de esta prueba.

const express = require('express');
const app = express();

app.use(express.json());

module.exports = app;
