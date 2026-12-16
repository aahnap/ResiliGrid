# Activity 3 - REST API Development

## Objective
Develop REST APIs for power grid infrastructure
project management and dashboard analytics.

## Implementation
- Created project controllers and routes.
- Implemented CRUD operations.
- Implemented project search and filtering.
- Added rule-based budget, deadline and material risk analysis.
- Implemented dashboard statistics and risk alerts.
- Added validation and HTTP error handling.

## API Endpoints
- GET /api/health
- GET /api/projects
- GET /api/projects/:id
- POST /api/projects
- PUT /api/projects/:id
- DELETE /api/projects/:id
- GET /api/dashboard

## CodeZero Usage
Implementation was completed manually with AI-assisted
guidance following the OpenRouter request-limit issue
encountered during Activity 2.

## Testing
API functionality was tested using PowerShell
Invoke-RestMethod and browser-based GET requests.

- Project creation: Passed
- Project retrieval: Passed
- Project update: Passed
- Project deletion: Passed
- Search and filtering: Passed
- Dashboard calculations: Passed
- Risk analysis: Passed
- Invalid ID handling: Passed
- Missing project handling: Passed
- Invalid budget rejection: Passed

## Known Improvement
Deadline calculations currently use UTC dates.
Reporting timezone consistency will be reviewed
during final testing.

## Result
All implemented REST endpoints were successfully
tested with MongoDB Atlas.