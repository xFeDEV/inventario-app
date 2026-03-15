import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`[Inventario API] Servidor corriendo en http://localhost:${PORT}`);
  console.log(`[Inventario API] Endpoints disponibles:`);
  console.log(`  GET  http://localhost:${PORT}/api/productos`);
  console.log(`  GET  http://localhost:${PORT}/api/productos?categoria=Electrónica`);
  console.log(`  GET  http://localhost:${PORT}/api/productos?bajoMinimo=true`);
  console.log(`  POST http://localhost:${PORT}/api/productos/:id/movimiento`);
  console.log(`  GET  http://localhost:${PORT}/api/alertas`);
});
