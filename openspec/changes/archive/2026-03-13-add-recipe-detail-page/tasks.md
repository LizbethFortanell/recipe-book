## 1. Setup y dependencias

- [x] 1.1 Instalar `react-router-dom` como dependencia del proyecto

## 2. Configurar ruteo

- [x] 2.1 Envolver la aplicación con `BrowserRouter` en `main.tsx`
- [x] 2.2 Configurar rutas en `App.tsx`: `/` para el listado y `/recipes/:id` para el detalle

## 3. API endpoint

- [x] 3.1 Agregar endpoint `getRecipeById` en `recipesApi.ts` que haga `GET /recipes/:id`

## 4. Página de detalle

- [x] 4.1 Crear `RecipeDetailPage.tsx` en `features/recipes/pages/` que extraiga el `id` de los params y use el hook `useGetRecipeByIdQuery`
- [x] 4.2 Crear `RecipeDetail.tsx` en `features/recipes/components/` con la presentación completa: imagen grande, nombre, descripción, ingredientes, pasos numerados, categoría, dificultad y tiempo
- [x] 4.3 Implementar estados de loading, error y receta no encontrada en la página de detalle
- [x] 4.4 Agregar botón/enlace para volver al listado (`/`)

## 5. Navegación desde el listado

- [x] 5.1 Envolver `RecipeCard` con `<Link>` para navegar a `/recipes/:id` al hacer clic
