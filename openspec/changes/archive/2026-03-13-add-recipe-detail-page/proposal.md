## Why

La aplicación actualmente muestra un listado de recetas pero no permite ver los detalles completos de cada una. Los usuarios necesitan poder consultar ingredientes, pasos de preparación y toda la información de una receta para poder cocinarla.

## What Changes

- Instalar React Router y configurar rutas para el listado (`/`) y el detalle (`/recipes/:id`)
- Agregar endpoint RTK Query para obtener una receta individual (`GET /recipes/:id`)
- Crear página de detalle que muestre: imagen grande, nombre, descripción, ingredientes, pasos numerados, categoría, dificultad y tiempo de preparación
- Hacer las RecipeCard navegables (clic lleva al detalle)
- Incluir botón de regreso al listado desde la vista de detalle

## Capabilities

### New Capabilities
- `recipe-detail`: Página de detalle de receta individual con visualización completa de datos y navegación desde/hacia el listado

### Modified Capabilities

## Impact

- **Código**: App.tsx (agregar router), RecipeCard (agregar navegación), recipesApi (nuevo endpoint), nueva página RecipeDetail
- **Dependencias**: Agregar `react-router-dom`
- **API**: Usar endpoint existente `GET /recipes/:id` de JSON Server (soportado por defecto)
