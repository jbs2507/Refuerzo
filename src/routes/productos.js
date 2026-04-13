const { Router } = require('express'); // Importa la función Router de express para crear un router
const router = Router(); // Crea una instancia de Router

const { productosGet, productosPost, productosPut, productosDelete } =
    require('../controllers/producto'); // Importa los controladores desde el archivo '../controllers/producto'

// Define rutas y asigna controladores a cada ruta

// Ruta para obtener todos los productos (GET '/')
router.get('/', productosGet);

// Ruta para crear un nuevo producto (POST '/')
router.post('/', productosPost);

// Ruta para actualizar un producto existente (PUT '/')
router.put('/', productosPut);

// Ruta para eliminar un producto existente (DELETE '/')
router.delete('/', productosDelete);

// Exporta el router para que esté disponible para otros módulos
module.exports = router;
