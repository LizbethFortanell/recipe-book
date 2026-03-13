## Context

La aplicación Recipe Book tiene un listado de recetas funcional con búsqueda y filtro por categoría, pero no existe navegación entre vistas ni una página de detalle. Las RecipeCard son estáticas y no responden a clics. No hay router configurado. El backend (JSON Server) ya soporta `GET /recipes/:id` de forma nativa.

## Goals / Non-Goals

**Goals:**
- Permitir navegar del listado al detalle de una receta y viceversa
- Mostrar toda la información de una receta en una vista dedicada
- Establecer el sistema de ruteo de la aplicación para futuras vistas

**Non-Goals:**
- Edición o eliminación de recetas
- Recetas relacionadas o sugerencias
- Compartir recetas o funcionalidad social
- SEO o server-side rendering

## Decisions

### 1. React Router v7 para navegación
Usar `react-router-dom` v7 con `BrowserRouter`, `Routes` y `Route` en App.tsx.

- **Alternativa considerada**: Ruteo manual con estado global. Descartado por complejidad innecesaria y pérdida de navegación con historial del browser.
- **Razón**: Es el estándar de facto para React SPAs, soporta navegación declarativa y parámetros de ruta.

### 2. Endpoint RTK Query `getRecipeById`
Agregar un endpoint `getRecipeById` en `recipesApi.ts` que haga `GET /recipes/:id`.

- **Alternativa considerada**: Seleccionar la receta del cache del listado con `selectFromResult`. Descartado porque requiere que el listado se haya cargado previamente (falla si el usuario accede directamente por URL).
- **Razón**: Garantiza que el detalle funcione independientemente de la navegación previa. RTK Query maneja cache automáticamente.

### 3. Estructura de archivos dentro de `features/recipes/`
Crear el componente `RecipeDetail.tsx` dentro de `features/recipes/components/` y una página `RecipeDetailPage.tsx` en `features/recipes/pages/`.

- **Razón**: Mantiene la convención de features por dominio. La página maneja el ruteo (extraer `id` de params) y el componente se enfoca en la presentación.

### 4. Navegación con `<Link>` en RecipeCard
Envolver la RecipeCard con `<Link to={/recipes/${id}}>` en lugar de usar `onClick` + `useNavigate`.

- **Razón**: Semántica HTML correcta, soporte nativo de abrir en nueva pestaña (ctrl+click), y accesibilidad.

## Risks / Trade-offs

- **[Breaking change en App.tsx]** → Envolver toda la app en `BrowserRouter` es un cambio en la raíz. Mitigación: cambio mínimo y bien acotado.
- **[Request adicional por receta]** → Cada visita al detalle hace un fetch aunque la receta ya esté en cache del listado. Mitigación: RTK Query cachea por argumento, visitas repetidas usan cache. Aceptable para la escala del proyecto.
