# Activity 7 - Backend Code Review and Validation

## Date

17 December 2026

## Objective

Review the project controller for input validation, error handling,
MongoDB query safety and CRUD operation edge cases.

## Tool Configuration

- Tool: CodeZero
- AI Provider: OpenRouter
- Model: Auto (Free)
- Agent: Code-Zero
- Target File: server/controllers/projectController.js

## Prompt Provided to CodeZero

Review server/controllers/projectController.js for input
validation, error handling, MongoDB query safety and
CRUD operation edge cases.

Identify up to 5 actionable issues, classify their
severity, and suggest specific verification tests.

Only inspect this file. Keep your response concise.
Do not modify files, execute commands, create tasks,
or make Git commits.

## CodeZero Findings

| Issue | Reported Severity |
|---|---|
| Insufficient controller-level input validation | High |
| Potential NoSQL injection through query filters | High |
| Potential race condition during concurrent updates | Medium |
| Missing pagination | Medium |
| Exposure of schema details in error messages | Low |

## Independent Evaluation

| Suggestion | Decision | Reason |
|---|---|---|
| Additional input validation | Partially accepted | Existing Mongoose schema already provides validation; controller-level checks strengthen it |
| Query parameter validation | Accepted | Prevents unsupported filters and operator-based query inputs |
| Atomic update operations | Deferred | Existing document-based updates preserve cross-field validation |
| Pagination | Deferred | Requires additional frontend integration and is a future scalability enhancement |
| Generic error messages | Partially accepted | Internal details should be restricted while useful validation feedback is retained |
| Install Joi or Zod | Rejected | Existing validation can be strengthened without additional dependencies |

## Implementation

The accepted recommendations were implemented manually with
ChatGPT assistance after independently evaluating the CodeZero review.

Changes introduced:

- Request body structure validation.
- String and numerical field validation.
- Date format validation.
- Material array and quantity validation.
- Query parameter allowlisting.
- Filter type and enum validation.
- Search length restriction.
- Rejection of duplicate and unsupported query parameters.
- Improved handling of casting errors.
- Rejection of empty update requests.
- Explicit cross-field deadline validation during updates.

The existing Mongoose schema and server configuration were retained.

CodeZero performed a read-only review and did not directly
modify files, execute commands or create Git commits.

## File Modified

- server/controllers/projectController.js

## Independent Verification

The backend was restarted and tested using PowerShell
Invoke-RestMethod against the local REST API.

### Normal API Checks

| Test | Result |
|---|---|
| Backend health endpoint | Passed |
| Retrieve all projects | Passed |
| Filter active projects | Passed |

### Query Validation Tests

| Test | Result |
|---|---|
| Invalid status filter | Passed |
| MongoDB $ne operator input | Passed |
| MongoDB $gt operator input | Passed |
| MongoDB $regex operator input | Passed |
| Duplicate status parameters | Passed |
| Unsupported query parameter | Passed |

All six invalid queries returned HTTP 400.

### Invalid Project Input Tests

| Test | Result |
|---|---|
| Empty project name | Passed |
| Invalid infrastructure type | Passed |
| Invalid status | Passed |
| Negative budget | Passed |
| Non-numeric budget | Passed |
| Invalid date | Passed |
| Deadline before start date | Passed |
| Materials not an array | Passed |
| Negative material quantity | Passed |

All nine invalid project requests returned HTTP 400.

### CRUD Regression Tests

| Test | Result |
|---|---|
| Create project | Passed |
| Retrieve project by ID | Passed |
| Update project | Passed |
| Invalid start date update | Passed |
| Negative budget update | Passed |
| Empty update request | Passed |
| Invalid project ID | Passed |
| Data unchanged after invalid updates | Passed |
| Delete project | Passed |
| Deleted project not found | Passed |

A temporary project was used for regression testing.
Its deletion was verified through an HTTP 404 response.

### Final Verification Summary

| Category | Passed | Failed |
|---|---:|---:|
| Normal API checks | 3 | 0 |
| Query validation | 6 | 0 |
| Invalid project inputs | 9 | 0 |
| CRUD regression | 10 | 0 |
| Total | 28 | 0 |

- Total checks: 28
- Passed: 28
- Failed: 0
- Pass rate: 100%

## Evidence

### CodeZero Review

![Backend Review Part 1](../screenshots/backend-review%201.png)

![Backend Review Part 2](../screenshots/backend-review%202.png)

![Backend Review Part 3](../screenshots/backend-review%203.png)

### Independent Verification

![Query Validation Tests](../screenshots/backend-query-tests.png)

![Project Validation Tests](../screenshots/backend-validation-tests.png)

![CRUD Regression Tests](../screenshots/backend-crud-tests.png)

## Limitations

The tests verify selected input validation, query rejection
and CRUD behavior, rather than complete application security.

Authentication, authorization, pagination and concurrent
update protection remain future enhancements.

Concurrent update behavior and large-scale performance
were not independently tested.

## Outcome

The CodeZero review helped identify opportunities to strengthen
backend validation, query safety and error handling.

Accepted recommendations were implemented and independently
verified through 28 successful API checks.

This activity demonstrates critical evaluation of AI-generated
recommendations and independent verification of software behavior.

## Status

Completed successfully.
