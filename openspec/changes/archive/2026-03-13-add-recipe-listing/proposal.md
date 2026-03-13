## Why

The app currently shows only a placeholder heading with no content. Users need a main page that displays all available recipes so they can browse and discover what to cook. This is the foundational feature that makes the app usable.

## What Changes

- Add an RTK Query API slice for fetching recipes from `GET /recipes`
- Create a recipe listing page that displays all recipes as responsive cards
- Each card shows: image, name, category, difficulty, and preparation time
- Wire the Redux store with the new API middleware
- Replace the placeholder App content with the recipe listing

## Capabilities

### New Capabilities
- `recipe-listing`: Fetching and displaying a browsable grid of recipe cards with image, name, category, difficulty, and preparation time

### Modified Capabilities
<!-- None — this is the first feature on a fresh project -->

## Impact

- **New files**: RTK Query API slice, RecipeCard component, RecipeList page component, TypeScript types for Recipe
- **Modified files**: `store.ts` (add API reducer/middleware), `App.tsx` (render recipe listing)
- **APIs**: Consumes `GET http://localhost:3001/recipes` via RTK Query
- **Dependencies**: No new dependencies — all required packages are already installed
