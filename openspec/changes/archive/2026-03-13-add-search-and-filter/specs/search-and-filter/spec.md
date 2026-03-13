## ADDED Requirements

### Requirement: Text search filters recipes by name and description
The system SHALL provide a text input that filters the displayed recipes. The search SHALL match against recipe name and description, case-insensitive.

#### Scenario: Search matches recipe name
- **WHEN** the user types "chilaquiles" in the search input
- **THEN** only recipes whose name contains "chilaquiles" (case-insensitive) are displayed

#### Scenario: Search matches recipe description
- **WHEN** the user types "cremoso" in the search input
- **THEN** recipes whose description contains "cremoso" (case-insensitive) are displayed

#### Scenario: Search with no matches
- **WHEN** the user types a search term that matches no recipes
- **THEN** the system displays a "no results" empty state

#### Scenario: Empty search shows all recipes
- **WHEN** the search input is empty
- **THEN** all recipes are displayed (subject to other active filters)

### Requirement: Category filter from API
The system SHALL provide a dropdown populated with categories fetched from `GET /categories` that filters recipes by their category.

#### Scenario: Categories loaded from API
- **WHEN** the filter toolbar renders
- **THEN** the category dropdown is populated with all categories from the API plus an "all categories" option

#### Scenario: Filter by category
- **WHEN** the user selects a category from the dropdown
- **THEN** only recipes matching that category are displayed

#### Scenario: Show all categories
- **WHEN** the user selects the "all categories" option
- **THEN** all recipes are displayed (subject to other active filters)

### Requirement: Combined filters
The system SHALL apply search text and category filter in combination (intersection).

#### Scenario: Both filters active
- **WHEN** the user has typed "frijoles" in search and selected "Desayuno" as category
- **THEN** only recipes that match both the search text AND the selected category are displayed

### Requirement: Result count display
The system SHALL display the count of recipes matching the current filters.

#### Scenario: Results found
- **WHEN** filters match 3 recipes
- **THEN** the system displays "3 recetas encontradas"

#### Scenario: Single result
- **WHEN** filters match 1 recipe
- **THEN** the system displays "1 receta encontrada"

#### Scenario: No results
- **WHEN** filters match 0 recipes
- **THEN** the system displays "0 recetas encontradas" alongside the empty state
