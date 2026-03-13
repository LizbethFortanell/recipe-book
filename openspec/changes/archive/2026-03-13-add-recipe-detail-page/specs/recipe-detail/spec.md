## ADDED Requirements

### Requirement: Navigate from listing to recipe detail
The system SHALL navigate to `/recipes/:id` when the user clicks on a recipe card in the listing.

#### Scenario: Click on recipe card
- **WHEN** the user clicks on a recipe card in the listing
- **THEN** the application navigates to `/recipes/:id` where `:id` is the recipe's ID

#### Scenario: Open in new tab
- **WHEN** the user ctrl+clicks (or cmd+clicks) on a recipe card
- **THEN** the recipe detail opens in a new browser tab

### Requirement: Display full recipe information
The recipe detail page SHALL display all recipe data: large image, name, description, ingredients list, numbered steps, category, difficulty, and preparation time.

#### Scenario: View complete recipe detail
- **WHEN** the user navigates to `/recipes/:id` for an existing recipe
- **THEN** the page displays:
  - The recipe image in a large format
  - The recipe name as the page heading
  - The full description text
  - A list of all ingredients
  - The preparation steps displayed as a numbered/ordered list
  - The category as a badge or label
  - The difficulty level as a badge or label
  - The preparation time in minutes

### Requirement: Fetch individual recipe from API
The system SHALL fetch recipe data from `GET /recipes/:id` using RTK Query.

#### Scenario: Successful recipe fetch
- **WHEN** the detail page loads for a valid recipe ID
- **THEN** the system fetches the recipe from the API and displays its data

#### Scenario: Loading state
- **WHEN** the recipe data is being fetched
- **THEN** the page displays a loading indicator

#### Scenario: Recipe not found
- **WHEN** the user navigates to `/recipes/:id` with a non-existent ID
- **THEN** the page displays a "recipe not found" message

#### Scenario: Fetch error
- **WHEN** the API request fails
- **THEN** the page displays an error message

### Requirement: Navigate back to listing
The recipe detail page SHALL include a button or link to return to the recipe listing.

#### Scenario: Click back button
- **WHEN** the user clicks the back/return button on the detail page
- **THEN** the application navigates back to the recipe listing at `/`

### Requirement: Direct URL access
The recipe detail page SHALL be accessible directly via URL without navigating from the listing first.

#### Scenario: Direct URL navigation
- **WHEN** the user enters `/recipes/:id` directly in the browser address bar
- **THEN** the recipe detail page loads and displays the recipe data correctly
