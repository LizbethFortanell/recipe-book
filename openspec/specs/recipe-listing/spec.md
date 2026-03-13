### Requirement: Fetch recipes from API
The system SHALL fetch the list of recipes from `GET /recipes` using RTK Query when the recipe listing page mounts.

#### Scenario: Successful fetch
- **WHEN** the recipe listing page loads
- **THEN** the system fetches all recipes from the API and displays them as cards

#### Scenario: Loading state
- **WHEN** the API request is in progress
- **THEN** the system displays a loading indicator

#### Scenario: Error state
- **WHEN** the API request fails
- **THEN** the system displays an error message to the user

#### Scenario: Empty state
- **WHEN** the API returns an empty array
- **THEN** the system displays a message indicating no recipes are available

#### Scenario: Filtered empty state
- **WHEN** the API returns recipes but active filters match none of them
- **THEN** the system displays a "no results" message suggesting to adjust or clear filters

### Requirement: Display recipe cards with required information
Each recipe card SHALL display the recipe image, name, category, difficulty, and preparation time.

#### Scenario: Card displays all fields
- **WHEN** a recipe is rendered as a card
- **THEN** the card shows the recipe image, name, category, difficulty level, and preparation time

#### Scenario: Missing image fallback
- **WHEN** a recipe has no image or the image fails to load
- **THEN** the card displays a placeholder image

### Requirement: Responsive card grid layout
The recipe listing SHALL display cards in a responsive grid that adapts to the viewport width.

#### Scenario: Mobile viewport
- **WHEN** the viewport is less than 640px wide
- **THEN** the grid displays 1 card per row

#### Scenario: Tablet viewport
- **WHEN** the viewport is between 640px and 1024px
- **THEN** the grid displays 2 cards per row

#### Scenario: Desktop viewport
- **WHEN** the viewport is 1024px or wider
- **THEN** the grid displays 3 cards per row
