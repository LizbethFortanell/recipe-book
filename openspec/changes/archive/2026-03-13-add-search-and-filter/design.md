## Context

The recipe listing page displays all recipes in a card grid via RTK Query (`useGetRecipesQuery`). There are currently no filtering or search capabilities. The mock API exposes `GET /categories` which returns category objects (`{id, name}`). All filtering will be client-side since the full recipe list is already fetched.

## Goals / Non-Goals

**Goals:**
- Add text search across recipe name and description
- Add category filter populated from the API
- Show combined result count
- Differentiate between "no data from API" and "no filter matches"

**Non-Goals:**
- Server-side filtering or query params
- Debounced search (dataset is small, instant filtering is fine)
- Persisting filter state across navigation or page reloads
- Filter by difficulty or prep time

## Decisions

### 1. Client-side filtering with `useMemo`

Filter the already-fetched `recipes` array in `RecipeList` using `useMemo` based on search text and selected category. No additional API calls needed.

**Why over server-side**: The dataset is small (loaded in full), client-side filtering gives instant feedback, and JSON Server's query capabilities are limited.

### 2. Add `getCategories` endpoint to existing `recipesApi`

Extend the existing `recipesApi` slice with a `getCategories` query rather than creating a separate API slice.

**Why**: Both endpoints share the same base URL and domain. A single API slice keeps the store configuration simple.

### 3. Local component state for filter values

Use `useState` in `RecipeList` for `searchText` and `selectedCategory`. No Redux state needed.

**Why over Redux state**: Filter state is local UI concern, not shared across components. Keeps things simple.

### 4. Filter toolbar as a section above the grid

Place search input and category dropdown in a horizontal bar above the recipe grid, inside `RecipeList`. No separate wrapper component needed — keep it in `RecipeList` to avoid prop drilling.

**Why**: Single component owns data, filters, and display. Extraction can happen later if complexity grows.

## Risks / Trade-offs

- **[Category type]** → `GET /categories` returns `{id: number, name: string}`. If the shape changes, the type and dropdown will need updating. Mitigation: verify against `db.json`.
- **[Performance on large datasets]** → Client-side filtering on every keystroke works fine for ~10-50 recipes but won't scale to thousands. Mitigation: acceptable for current scope; debouncing or server-side filtering can be added later.
