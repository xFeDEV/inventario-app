// IA-CONSULTA: Entry point para la API REST del módulo de inventario
// IA-SUGERENCIA: Separar app (configuración Express) de server (escucha de puerto)
// IA-DECISION: Separar app.ts de server.ts permite importar app en tests sin levantar
//   el servidor HTTP. Patrón estándar recomendado para testabilidad en Express.

import express from 'express';
import cors from 'cors';
import inventarioRoutes from './routes/inventario.routes';
import { errorHandler, notFoundHandler } from './middlewares/error-handler';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', inventarioRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
