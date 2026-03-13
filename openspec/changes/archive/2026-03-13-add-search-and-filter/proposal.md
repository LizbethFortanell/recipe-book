## Why

With 10 recipes already in the system and more expected, users need a way to quickly find specific recipes. Browsing the full grid is inefficient — text search and category filtering let users narrow results instantly.

## What Changes

- Add a text search input that filters recipes by name and description (case-insensitive)
- Add a category dropdown populated from `GET /categories`
- Both filters work in combination (intersection)
- Display a result counter ("X recetas encontradas")
- Show an appropriate empty state when filters match no recipes (distinct from the "no data" state)

## Capabilities

### New Capabilities
- `search-and-filter`: Text search and category filter controls with combined filtering logic and result count

### Modified Capabilities
- `recipe-listing`: Adding filtered empty state — when filters match no recipes, show a "no results" message with option to clear filters (distinct from the existing API empty state)

## Impact

- **New files**: RTK Query endpoint for `GET /categories`, Category type, SearchBar component, CategoryFilter component, filter toolbar component
- **Modified files**: `recipesApi.ts` (add categories endpoint), `RecipeList.tsx` (integrate filters, add result count, add filtered empty state)
- **APIs**: Consumes `GET http://localhost:3001/categories` via RTK Query
- **Dependencies**: No new dependencies
