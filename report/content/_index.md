---
title: "Building Quality Software"
description: "A practical guide for future members of a software team."
---

# Building Quality Software

This report is for future team members who need to make software dependable, understandable, and practical to change. It uses course concepts and evidence from my HW3 Todo app and HW4 Student Course Management API to explain the decisions behind software quality.

Start with the [course-update walkthrough](#course-update-walkthrough) before changing the API, or use the [Todo walkthrough](#hw3-todo-applications) to see how to verify a user-facing change.

## Quality Attributes {#quality-attributes}

Quality attributes describe how well software works for users and maintainers, beyond whether a feature exists.

### Functional correctness

Features should behave according to their documented requirements. In HW4, the PHP and Laravel implementations were run against the same acceptance checks. The recorded result for each was **68 passed, 0 failed**. This supports the checked behaviors, but it does not prove that every possible input or production condition is correct.

### Security

Authentication and access control are part of quality because the API stores student data. The API requires bearer tokens for protected course and assignment operations. The shared acceptance checks cover missing, invalid, expired, and revoked tokens, as well as student data ownership. The implementation stores token hashes rather than raw tokens. These checks provide evidence for specific controls; they are not a complete security audit.

### Maintainability

Code is easier to change when responsibilities and relationships are visible. The Laravel version separates API routes, controllers, models, and bearer-token middleware. For example, the `Course` model declares its user and assignment relationships. This organization provides a clearer place to extend behavior, at the cost of learning framework conventions and managing more dependencies.

### Usability

People need feedback to tell whether an action worked and what they can do next. The HW3 Todo app keeps completed tasks visibly checked, updates the total when tasks are added or removed, and disables **Clear Completed** when there is nothing to clear. Those signals make routine actions easier to verify. Keyboard and screen-reader usability would need their own checks. [Todo walkthrough](#hw3-todo-applications)

### Testability

A change is easier to verify when its expected behavior can be asserted independently of the implementation. For a course update, the shared suite checks the response and then reads the saved record. That second request catches a regression where the API returns success but fails to save the new values. [Update assertion](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/d142cbe/tests/acceptance.php#L583-L609)

### Performance

Slow responses can interrupt work even when the returned data is correct. To compare PHP and Laravel, use the same machine, dataset, and request workload for both and report the 95th-percentile response time and error rate. The acceptance runs establish functional behavior for the cases tested. Performance remains to be measured. [Recorded comparison](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/comparison.md)

### Reproducibility

A teammate should be able to set up and verify the project using documented steps. Docker Compose supports the Stage 1 environment, while the Laravel `run.sh` starts the services, checks readiness, runs migrations, and executes the shared acceptance suite. Docker and correctly configured environment variables remain prerequisites.

## Process {#process}

The project uses milestones to make work verifiable. The plans record the completed Stage 1 and Stage 2 milestones. Acceptance checks are reused across the PHP and Laravel implementations, so the comparison checks whether both versions preserve the documented API behavior.

**Benefit:** Reusing one suite separates implementation choice from behavior. The team can detect a PHP/Laravel regression and compare both implementations against the same 68 assertions rather than relying on subjective feature descriptions.

**Cost:** Milestones and acceptance documents require ongoing ownership and maintenance. Updating a requirement means coordinating the criteria, test, and implementation, and the suite verifies selected assertions rather than every possible input or production condition.

- [Master project plan](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/plan/master-plan.md)
- [Stage 1 plan](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/plan/hw4_plan_stage1.md)
- [Stage 2 plan](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/plan/hw4_plan_stage2.md)

### Course-update walkthrough

1. Start with the contract. The owner updates a course with `PUT /api/courses/{id}` and gets `200`. Reading the course afterward should return the new name and code. An authenticated student who does not own the course gets `404`. [Course endpoint criteria](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/acceptance.md#course-endpoints)
2. Check the behavior at the API boundary. The test sends the update, reads the record back, and asserts both values. A second account separately attempts to read, update, and delete the course. [Update assertion](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/d142cbe/tests/acceptance.php#L583-L609) · [Ownership assertion](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/d142cbe/tests/acceptance.php#L647-L673)
3. Compare with the saved evidence. The December 10 Docker run shows both checks passing. If a future update returns `200` with old data on the next read, start with the controller's update and read paths. If only the second student's check fails, start with the queries that scope courses to the signed-in student. [Named results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/d142cbe/tests/setup-results.md#L27-L33) · [Laravel course controller](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/app/Http/Controllers/Api/CourseController.php)

The migration lesson is to keep the contract and its tests stable during a framework change. When a requirement changes, update the contract, assertion, and implementation together so reviewers can tell which behavior changed and why.

## Design {#design}

The API uses bearer authentication to protect course and assignment operations. This keeps authentication information in a request header and lets middleware check a token before a protected route runs. The design must also handle expiry, revocation, and the relationship between a student and their records.

In the Laravel implementation, routes connect requests to controllers; models represent entities and their relationships. For example, the `Course` model relates a course to its owner and assignments. This is more structured than putting all behavior in one place, but introduces framework conventions and dependencies.

- [Laravel API routes](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/routes/api.php)
- [Bearer-token middleware](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/app/Http/Middleware/BearerTokenMiddleware.php)
- [Course model](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/app/Models/Course.php)

**Benefit:** Routes, controllers, models, middleware, and migrations establish explicit boundaries. Laravel bearer tokens are opaque 64-character values stored only as SHA-256 hashes, expire after 24 hours, and are revoked on logout. Ownership checks prevent one student from reading or changing another student's courses and assignments.

**Cost:** Laravel and Composer add framework conventions and dependency-management work. Docker also introduces images, services, volumes, ports, and environment-configuration concerns. More structure can add indirection, and debugging requires understanding framework behavior.

**Problem encountered:** setup depends on real credentials in `code/.env`. `run.sh` rejects placeholder database passwords and stops before services start. Existing Docker volumes can also retain an older database user or password when `.env` changes; the project README documents how to reconcile that state.

## Automation {#automation}

Automated acceptance checks reduce repetitive manual verification and make it practical to compare implementations using the same behaviors. The recorded Stage 1 and Stage 2 results each show 68 passing checks and no failures.

The Laravel `run.sh` coordinates environment checks, Docker Compose startup, database readiness, migrations, an API health check, and the acceptance suite. This shortens repeat setup, while making Docker, valid local environment configuration, and script maintenance part of the workflow.

The December 4, 2026 setup run finished at 10:02 p.m. Eastern time (December 5 at 03:02 UTC) with 68 passed and 0 failed. The current `setup.sh` calls `run.sh`, which saves the acceptance summary to `tests/setup-results.md` when the tests report totals.

**Benefit:** One entry point reduces manual setup and fails early instead of continuing with a partially initialized system. Bash strict error handling, Docker health checks, database/API polling, migrations, and the named acceptance summary make repeat verification measurable.

**Cost:** Automation does not remove prerequisites. Docker Desktop, available ports, valid credentials, and script maintenance remain necessary. Polling and container startup add complexity to repeated runs.

**Problem encountered:** automation exposed configuration problems rather than hiding them. A missing `.env` or placeholder passwords stop setup; database or NGINX readiness failure displays logs. This is safer than testing against an invalid system, but the developer must configure credentials and rerun setup.

- [Stage 1 acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/stage1-test-results.md)
- [Stage 2 Laravel acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/stage2-laravel-test-results.md)
- [Latest setup acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/setup-results.md)
- [Setup script](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/setup.sh)
- [Laravel run script](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/run.sh)
- [Shared acceptance test source](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/acceptance.php)

The [Hugo deployment workflow](https://github.com/kalkidantesfaye34-svg/csc640-documentation/actions/workflows/deploy-hugo.yml) builds and publishes this report to GitHub Pages.

## HW4 Stage 1 vs Stage 2 comparison {#hw4-stage-1-vs-stage-2-comparison}

The PHP baseline and Laravel rewrite each passed all 68 shared acceptance checks. Reusing the suite let the team verify that the tested API behavior carried over through the framework change. Performance, broader security, and production reliability require separate evidence.

[Read the full HW4 comparison for test results, benefits, costs, and remaining manual work](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/comparison.md).

## Evidence {#evidence}

### HW3: Todo applications

The JavaScript implementation runs directly in the browser without a build step. One in-memory array holds the tasks. Event handlers change it, and `renderTodos()` rebuilds the list, count, and button state from the same data. Deriving the count from the array keeps it in sync when several completed tasks are removed at once. [JavaScript source](https://github.com/kalkidantesfaye34-svg/csc640-documentation/blob/main/report/static/evidence/hw3/javascript-todo/app.js)

The following workflow was checked in headless Chrome on December 10, 2026 using the repository copy. Open the demo with an empty list and reproduce the same steps. [Run the demo](https://kalkidantesfaye34-svg.github.io/csc640-documentation/evidence/hw3/javascript-todo/index.html) · [Local run instructions](https://github.com/kalkidantesfaye34-svg/csc640-documentation/blob/main/report/static/evidence/hw3/javascript-todo/README.md)

| Try this | Observed result |
|---|---|
| Enter only spaces and select **Add**. | The list stays empty at **0 todos**. |
| Add `Draft tests` and `Review results`. | Both tasks appear and the count reads **2 todos**. |
| Check `Draft tests`. | The task is marked complete and **Clear Completed** becomes available. The total stays at **2 todos**. |
| Select **Clear Completed**, then delete `Review results`. | Clearing keeps the unfinished task at **1 todo**. Deleting it returns the count to **0 todos**. |
| Add another task and reload the page. | The task disappears. This version stores state in memory for the current page session. |

For a small page, plain JavaScript keeps setup simple. A TypeScript version can check the shape of a task and function inputs during development. React can put state and rendering into components as the interface grows, with dependencies and build steps to maintain. Keep the same browser checks across those implementations to verify what the user sees. The linked TypeScript and React versions are course references. The observed results above cover the JavaScript app. [Course TypeScript example](https://github.com/nkuase/csc640/tree/main/code/2%20High%20level%20languages%20-%20Todo%20app/2-todo-typescript) · [Course React example](https://github.com/nkuase/csc640/tree/main/code/2%20High%20level%20languages%20-%20Todo%20app/3-todo-react)

![JavaScript Todo app showing its task list and controls](https://kalkidantesfaye34-svg.github.io/csc640-documentation/evidence/hw3/javascript-todo/screenshot.png)

### HW4: Student Course Management API

- [Project README and setup instructions](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/README.md)
- [Stage 1 API tutorial](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/presentation/stage1-api-tutorial.md) (request examples, setup, and endpoint behavior)
- [Shared acceptance criteria](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/acceptance.md)
- [Acceptance test source](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/acceptance.php)
- [Stage 1 acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/stage1-test-results.md)
- [Stage 2 Laravel acceptance results and comparison](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/stage2-laravel-test-results.md)
- [December 4 Eastern setup and acceptance output](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/21afe56dbbf891d39dca2f6b041a58cacfd5f481/tests/setup-results.md)
- [Setup automation](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/setup.sh) and [Laravel run script](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/run.sh)
- [Docker Compose services](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/docker-compose.yml)

The team presentation accompanies this report. [Marp source](https://github.com/kalkidantesfaye34-svg/csc640-documentation/blob/main/presentation/hw5-quality-software-outline.md) · [Presentation PDF](https://github.com/kalkidantesfaye34-svg/csc640-documentation/blob/main/presentation/hw5-quality-software.pdf)

## Tradeoffs and Limitations {#tradeoffs}

| Choice | Benefit supported by the project | Cost or limitation |
|---|---|---|
| Reuse one acceptance suite for PHP and Laravel | The recorded results make behavior comparison concrete: 68 checks passed for each version. | Passing checks cover only their assertions; they do not establish performance, accessibility, or freedom from all defects. |
| Use Laravel routes, controllers, and models | The code has explicit framework-level boundaries and model relationships. | Framework conventions and Composer dependencies add setup and learning costs. |
| Run the API with Docker Compose and `run.sh` | The script automates service startup, readiness checks, migrations, and tests. | Teammates need Docker and must configure environment variables correctly. |
| Use bearer-token authentication | Protected routes can verify identity before accessing student data. | Token expiry, revocation, secure storage, and ownership checks require ongoing implementation and testing. |

## Revision History

- **November 10–20, 2026.** Wrote the API acceptance criteria, then expanded the Stage 1 acceptance tests and recorded the results. [Acceptance criteria revision](https://github.com/kalkidantesfaye34-svg/csc640-project/commit/8b4f44a) · [Stage 1 test revision](https://github.com/kalkidantesfaye34-svg/csc640-project/commit/054151b)
- **November 30.** Implemented the Laravel routes, Eloquent models, and migrations and recorded the comparison with the PHP baseline. [Laravel implementation and results](https://github.com/kalkidantesfaye34-svg/csc640-project/commit/3d96b00)
- **December 1–2.** Collected the HW3 and HW4 evidence, then built the first Hugo report with the runnable JavaScript demo. [Evidence inventory revision](https://github.com/kalkidantesfaye34-svg/csc640-documentation/commit/5cba648) · [Initial Hugo report](https://github.com/kalkidantesfaye34-svg/csc640-documentation/commit/c3f8d5a)
- **December 4–6.** Documented process, design, and automation tradeoffs, added a recorded Docker setup run, and finished the HW4 comparison. [Tradeoffs revision](https://github.com/kalkidantesfaye34-svg/csc640-documentation/commit/414bc6b) · [Docker setup evidence](https://github.com/kalkidantesfaye34-svg/csc640-project/commit/21afe56) · [HW4 comparison revision](https://github.com/kalkidantesfaye34-svg/csc640-project/commit/6953a7a)
- **December 8.** Revised the report and Marp presentation and added the slide PDF. [Report and presentation revision](https://github.com/kalkidantesfaye34-svg/csc640-documentation/commit/c216955)

## Sources and Acknowledgments {#sources}

- The CSC640 course examples informed the JavaScript, TypeScript, and React comparison. [Course Todo examples](https://github.com/nkuase/csc640/tree/main/code/2%20High%20level%20languages%20-%20Todo%20app)
- Copilot helped organize evidence, draft and edit explanations, and set up the Hugo site. OpenAI Codex helped edit the comparison and slides, trace the report's claims to source and results, and verify the Todo workflow and links.
