// IA-CONSULTA: Cómo organizar las rutas del módulo de inventario
// IA-SUGERENCIA: Router de Express con prefijo /api para versionado futuro
// IA-DECISION: Un archivo de rutas por módulo de negocio. Si crece, se puede dividir
//   en productos.routes.ts y alertas.routes.ts. Por ahora un solo archivo es suficiente
//   dado que todas las rutas pertenecen al mismo dominio de inventario.

import { Router } from 'express';
import { getProductos, postMovimiento, getAlertas } from '../controllers/productos.controller';

const router = Router();

router.get('/productos', getProductos);
router.post('/productos/:id/movimiento', postMovimiento);
router.get('/alertas', getAlertas);

export default router;
