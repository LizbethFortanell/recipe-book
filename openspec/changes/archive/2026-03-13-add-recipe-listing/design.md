## Context

The Recipe Book app is a greenfield React + TypeScript project with Vite, RTK Query, and Tailwind CSS v4. The Redux store exists but has no reducers. The app renders a placeholder heading. A JSON Server mock API serves recipe data at `http://localhost:3001/recipes`.

## Goals / Non-Goals

**Goals:**
- Display all recipes in a responsive card grid fetched via RTK Query
- Establish the feature-based folder structure (`features/recipes/`)
- Set up the first RTK Query API slice as a pattern for future features

**Non-Goals:**
- Filtering, sorting, or search — future changes
- Recipe detail page or routing
- Pagination or infinite scroll
- Creating, editing, or deleting recipes

## Decisions

### 1. Feature-based folder structure

Place all recipe-related code under `src/features/recipes/`.

```
src/features/recipes/
  api/recipesApi.ts      — RTK Query API slice
  components/
    RecipeCard.tsx        — Single recipe card
    RecipeList.tsx        — Grid of recipe cards
  types.ts               — Recipe TypeScript interface
```

**Why over flat structure**: Scales better as features are added. Keeps domain logic co-located.

### 2. Single RTK Query API slice with `createApi`

Define a `recipesApi` using `createApi` with `fetchBaseQuery` pointed at `http://localhost:3001`. Export the generated `useGetRecipesQuery` hook.

**Why**: RTK Query handles caching, loading states, and error states out of the box. This is the prescribed pattern for the project.

### 3. Tailwind CSS v4 for styling

Use Tailwind utility classes directly in components. Responsive grid with `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` for the card layout.

**Why over CSS modules or styled-components**: Already in the stack, zero config needed, consistent with Tailwind v4 approach.

### 4. Recipe data shape

```typescript
interface Recipe {
  id: number;
  name: string;
  image: string;
  category: string;
  difficulty: string;
  prepTime: string;
}
```

Derived from the expected JSON Server schema. Kept minimal for this change.

## Risks / Trade-offs

- **[Mock API contract]** → The Recipe type is assumed from the change description. If `db.json` has different field names, the API slice will need adjustment. Mitigation: verify against actual `db.json` during implementation.
- **[No error UI]** → RTK Query provides error state but we'll use a simple text message for now. Mitigation: acceptable for MVP; a shared error component can be added later.
- **[Images]** → Recipe cards expect an `image` URL. If images are missing or broken, cards will look incomplete. Mitigation: use a fallback/placeholder image.
