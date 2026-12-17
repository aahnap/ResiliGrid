# Activity 6 - Telemetry Simulation Review and Testing

## Date

17 December 2026

## Objective

Review the infrastructure telemetry simulation engine for potential
bugs, numerical boundary issues and edge cases using CodeZero.

## Tool Configuration

- Tool: CodeZero
- AI Provider: OpenRouter
- Model: Auto (Free)
- Agent: Code-Zero
- Target File: server/utils/telemetrySimulator.js

## Prompt Provided to CodeZero

Review server/utils/telemetrySimulator.js for potential bugs,
incorrect numerical boundaries, and edge cases.

Suggest improvements and 5 specific test cases.

Only inspect this file. Keep your response concise.
Do not modify files, execute commands, create tasks,
or make Git commits.

## CodeZero Findings

CodeZero identified the following potential issues:

1. Missing validation for null or undefined asset inputs.
2. Missing validation for incorrect numerical boundaries.
3. Negative asset capacity could produce invalid readings.
4. Unknown asset types were silently ignored.
5. Inconsistent structure of returned telemetry readings.
6. Non-deterministic random number generation made boundary
   testing difficult.

## Independent Evaluation

The suggestions were independently evaluated before implementation.

| Suggestion | Decision | Reason |
|---|---|---|
| Asset input validation | Accepted | Prevents invalid input errors |
| Numerical boundary validation | Accepted | Prevents incorrect simulation ranges |
| Negative capacity validation | Accepted | Prevents negative power readings |
| Unknown asset type handling | Accepted | Prevents silent failures |
| Normalize returned readings | Partially accepted | Unavailable temperature and battery readings should not be represented as zero |
| Injectable random number generator | Accepted | Enables deterministic boundary testing |
| Reject negative random boundaries | Rejected | Negative variations are necessary to simulate decreasing battery charge |

## Implementation

The improvements were implemented manually with ChatGPT assistance
after reviewing the CodeZero recommendations.

The following changes were introduced:

- Asset object validation.
- Asset type and operational status validation.
- Capacity validation.
- Battery percentage validation.
- Numerical range validation.
- Consistent telemetry response structure.
- Injectable random number generator.
- Explicit handling of unavailable temperature readings.

CodeZero performed a read-only review and did not directly modify
files, execute commands or create Git commits.

## Files Created or Modified

- server/utils/telemetrySimulator.js
- server/tests/telemetrySimulator.test.js

## Independent Verification

Node.js's built-in testing framework was used to independently
verify the simulation logic.

The five test scenarios suggested by CodeZero were adapted,
and five additional test cases were introduced.

### Test Command

```bash
node --test server/tests/telemetrySimulator.test.js
```

### Test Results

| Test Case | Result |
|---|---|
| Offline solar asset produces no power | Passed |
| Solar generation remains within valid boundaries | Passed |
| Battery percentage cannot exceed 100 | Passed |
| Battery percentage cannot fall below zero | Passed |
| Unknown asset type is rejected | Passed |
| Null asset is rejected | Passed |
| Negative asset capacity is rejected | Passed |
| Zero capacity produces zero solar generation | Passed |
| Substation consumption remains within boundaries | Passed |
| Transformer temperature remains within boundaries | Passed |

### Final Test Summary

- Total tests: 10
- Passed: 10
- Failed: 0
- Skipped: 0
- Pass rate: 100%
- Recorded execution time: 266.0256 milliseconds

## Evidence

### CodeZero Review

![CodeZero Telemetry Review Part 1](../screenshots/telemetry-review%201.png)

![CodeZero Telemetry Review Part 2](../screenshots/telemetry-review%202.png)

![CodeZero Telemetry Review Part 3](../screenshots/telemetry-review%203.png)

### Independent Automated Testing

![Telemetry Test Results](../screenshots/telemetry-tests.png)

## Limitations

The telemetry engine generates demonstration readings and is not
connected to physical electrical infrastructure.

The tests verify software behavior and numerical boundaries,
not real-world electrical accuracy or equipment safety.

## Outcome

The CodeZero review helped identify opportunities to improve
input validation, numerical safety and testability.

The accepted recommendations were implemented and independently
verified through 10 successful automated tests.

This activity demonstrates responsible AI-assisted development,
critical evaluation of AI recommendations and independent
verification of software behavior.

## Status

Completed successfully.