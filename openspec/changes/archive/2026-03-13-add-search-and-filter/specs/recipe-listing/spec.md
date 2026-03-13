## MODIFIED Requirements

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
