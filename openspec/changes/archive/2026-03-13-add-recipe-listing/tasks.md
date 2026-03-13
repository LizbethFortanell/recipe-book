## 1. Types and API Layer

- [x] 1.1 Create `src/features/recipes/types.ts` with the `Recipe` interface
- [x] 1.2 Create `src/features/recipes/api/recipesApi.ts` with RTK Query `createApi`, `fetchBaseQuery` base URL `http://localhost:3001`, and `getRecipes` endpoint
- [x] 1.3 Wire `recipesApi` reducer and middleware into `src/store/store.ts`

## 2. UI Components

- [x] 2.1 Create `src/features/recipes/components/RecipeCard.tsx` displaying image (with fallback), name, category, difficulty, and prep time
- [x] 2.2 Create `src/features/recipes/components/RecipeList.tsx` with responsive grid layout, loading state, error state, and empty state

## 3. App Integration

- [x] 3.1 Update `src/App.tsx` to render `RecipeList` as the main content
