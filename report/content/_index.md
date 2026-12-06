---
title: "Building Quality Software"
description: "A practical guide for future members of a software team."
---

# Building Quality Software

This report is for future team members who need to make software dependable, understandable, and practical to change. It uses course concepts and evidence from my HW3 Todo applications and HW4 Student Course Management API to explain the decisions behind software quality—not just list tools or claim that a project is “high quality.”

The report is a work in progress. The HW4 repository currently provides implementation and test evidence. This site includes the available HW3 JavaScript Todo app and screenshot; public evidence for the TypeScript and React + TypeScript apps still needs to be added.

## Quality Attributes {#quality-attributes}

Quality attributes describe how well software works for users and maintainers, beyond whether a feature exists.

### Functional correctness

Features should behave according to their documented requirements. In HW4, the PHP and Laravel implementations were run against the same acceptance checks. The recorded result for each was **68 passed, 0 failed**. This supports the checked behaviors, but it does not prove that every possible input or production condition is correct.

### Security

Authentication and access control are part of quality because the API stores student data. The API requires bearer tokens for protected course and assignment operations. The shared acceptance checks cover missing, invalid, expired, and revoked tokens, as well as student data ownership. The implementation stores token hashes rather than raw tokens. These checks provide evidence for specific controls; they are not a complete security audit.

### Maintainability

Code is easier to change when responsibilities and relationships are visible. The Laravel version separates API routes, controllers, models, and bearer-token middleware. For example, the `Course` model declares its user and assignment relationships. This organization provides a clearer place to extend behavior, at the cost of learning framework conventions and managing more dependencies.

### Reproducibility

A teammate should be able to set up and verify the project using documented steps. Docker Compose supports the Stage 1 environment, while the Laravel `run.sh` starts the services, checks readiness, runs migrations, and executes the shared acceptance suite. Docker and correctly configured environment variables remain prerequisites.

## Process {#process}

The project uses milestones to make work verifiable. The master plan records completed Stage 1 work and planned Stage 2 work. Acceptance checks are reused across the PHP and Laravel implementations, so the comparison checks whether both versions preserve the documented API behavior.

**Benefit:** Reusing one suite separates implementation choice from behavior. The team can detect a PHP/Laravel regression and compare both implementations against the same 68 assertions rather than relying on subjective feature descriptions.

**Cost:** Milestones and acceptance documents require ongoing ownership and maintenance. Updating a requirement means coordinating the criteria, test, and implementation, and the suite verifies selected assertions rather than every possible input or production condition.

- [Master project plan](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/plan/master-plan.md)
- [Stage 1 plan](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/plan/hw4_plan_stage1.md)
- [Stage 2 plan](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/plan/hw4_plan_stage2.md)

The plans also help surface unfinished work: the Stage 2 plan includes documentation publication and automation deliverables that should only be described as complete once their implementation and results are available.

## Design {#design}

The API uses bearer authentication to protect course and assignment operations. This keeps authentication information in a request header and lets middleware check a token before a protected route runs. The design must also handle expiry, revocation, and the relationship between a student and their records.

In the Laravel implementation, routes connect requests to controllers; models represent entities and their relationships. For example, the `Course` model relates a course to its owner and assignments. This is more structured than putting all behavior in one place, but introduces framework conventions and dependencies.

- [Laravel API routes](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/laravel/routes/api.php)
- [Bearer-token middleware](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/laravel/app/Http/Middleware/BearerTokenMiddleware.php)
- [Course model](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/laravel/app/Models/Course.php)

**Benefit:** Routes, controllers, models, middleware, and migrations establish explicit boundaries. Laravel bearer tokens are opaque 64-character values stored only as SHA-256 hashes, expire after 24 hours, and are revoked on logout. Ownership checks prevent one student from reading or changing another student's courses and assignments.

**Cost:** Laravel and Composer add framework conventions and dependency-management work. Docker also introduces images, services, volumes, ports, and environment-configuration concerns. More structure can add indirection, and debugging requires understanding framework behavior.

**Problem encountered:** setup depends on real credentials in `code/.env`. `run.sh` rejects placeholder database passwords and stops before services start. Existing Docker volumes can also retain an older database user or password when `.env` changes; the project README documents how to reconcile that state.

## Automation {#automation}

Automated acceptance checks reduce repetitive manual verification and make it practical to compare implementations using the same behaviors. The recorded Stage 1 and Stage 2 results each show 68 passing checks and no failures.

The Laravel `run.sh` coordinates environment checks, Docker Compose startup, database readiness, migrations, an API health check, and the acceptance suite. This shortens repeat setup, while making Docker, valid local environment configuration, and script maintenance part of the workflow.

The saved setup run reports 68 passed and 0 failed. Its timestamp is December 5, 2026 at 03:02 UTC, which is December 4 at 10:02 p.m. in the project's Eastern time zone. `setup.sh` wraps `run.sh`, captures the acceptance summary, and saves it to `tests/setup-results.md`.

**Benefit:** One entry point reduces manual setup and fails early instead of continuing with a partially initialized system. Bash strict error handling, Docker health checks, database/API polling, migrations, and the named acceptance summary make repeat verification measurable.

**Cost:** Automation does not remove prerequisites. Docker Desktop, available ports, valid credentials, and script maintenance remain necessary. Polling and container startup add complexity to repeated runs.

**Problem encountered:** automation exposed configuration problems rather than hiding them. A missing `.env` or placeholder passwords stop setup; database or NGINX readiness failure displays logs. This is safer than testing against an invalid system, but the developer must configure credentials and rerun setup.

- [Stage 1 acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/stage1-test-results.md)
- [Stage 2 Laravel acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/stage2-laravel-test-results.md)
- [Setup acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/setup-results.md)
- [Setup script](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/setup.sh)
- [Laravel run script](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/laravel/run.sh)
- [Shared acceptance test source](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/acceptance.php)

The repository includes a GitHub Actions workflow to build and deploy this Hugo report. Deployment requires the repository's Pages source to be set to **GitHub Actions** in **Settings → Pages**.

## HW4 Stage 1 vs Stage 2 comparison {#hw4-stage-1-vs-stage-2-comparison}

The two implementations can be compared using the same 68 acceptance checks. The saved Stage 1 PHP run on November 30 reports **68 passed, 0 failed**. The saved Laravel setup run completed at **03:02 UTC on December 5** (**10:02 p.m. Eastern on December 4**) and also reports **68 passed, 0 failed**. The suite exercises registration, authentication, token expiry and revocation, course and assignment CRUD, validation, and ownership checks.

| Implementation | Recorded run | Result | What the result supports |
|---|---|---:|---|
| Stage 1 PHP API | November 30, 2026 | 68 passed, 0 failed | The baseline passed the documented acceptance checks. |
| Stage 2 Laravel API | December 4, 2026 Eastern (December 5 UTC) | 68 passed, 0 failed | The Laravel implementation passed the same checks in the saved setup run. |

Equal pass counts support continuity of the tested API behavior through the reimplementation. They do **not** show that Laravel is more correct, faster, more secure, or more reliable overall. The saved Stage 1 result is from an earlier date, so this is not a same-day controlled benchmark. The suite covers only its assertions; performance testing, broader security review, and production-scale testing are separate work.

## Evidence {#evidence}

### HW3: Todo applications

HW3 compares the same Todo behavior in JavaScript, TypeScript, and React + TypeScript. This can illustrate the tradeoffs between a simple baseline, static type checking, and component-based structure.

- [HW3 course examples](https://github.com/nkuase/csc640/tree/main/code/2%20High%20level%20languages%20-%20Todo%20app) are learning references, not evidence of my own implementation.
- [Try the JavaScript Todo app](evidence/hw3/javascript-todo/index.html)
- [View the JavaScript Todo screenshot](evidence/hw3/javascript-todo/screenshot.png)
- [JavaScript app source](https://github.com/kalkidantesfaye34-svg/csc640-documentation/blob/main/report/static/evidence/hw3/javascript-todo/app.js) and [run instructions](https://github.com/kalkidantesfaye34-svg/csc640-documentation/blob/main/report/static/evidence/hw3/javascript-todo/README.md)
- **TypeScript and React + TypeScript evidence:** links and comparative results still need to be added.

![JavaScript Todo app screenshot](evidence/hw3/javascript-todo/screenshot.png)

### HW4: Student Course Management API

- [Project README and setup instructions](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/README.md)
- [Stage 1 API tutorial](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/presentation/stage1-api-tutorial.md) (request examples, setup, and endpoint behavior)
- [Shared acceptance criteria](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/acceptance.md)
- [Acceptance test source](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/acceptance.php)
- [Stage 1 acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/stage1-test-results.md)
- [Stage 2 Laravel acceptance results and comparison](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/stage2-laravel-test-results.md)
- [December 4 Eastern setup and acceptance output](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/setup-results.md)
- [Setup automation](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/setup.sh) and [Laravel run script](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/laravel/run.sh)
- [Docker Compose services](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/docker-compose.yml)

See the [comparison above](#hw4-stage-1-vs-stage-2-comparison) for the dated results and limits on what they demonstrate. A [Marp presentation outline](https://github.com/kalkidantesfaye34-svg/csc640-documentation/blob/main/presentation/hw5-quality-software-outline.md) is available as a starting point for the team presentation.

## Tradeoffs and Limitations {#tradeoffs}

| Choice | Benefit supported by the project | Cost or limitation |
|---|---|---|
| Reuse one acceptance suite for PHP and Laravel | The recorded results make behavior comparison concrete: 68 checks passed for each version. | Passing checks cover only their assertions; they do not establish performance, accessibility, or freedom from all defects. |
| Use Laravel routes, controllers, and models | The code has explicit framework-level boundaries and model relationships. | Framework conventions and Composer dependencies add setup and learning costs. |
| Run the API with Docker Compose and `run.sh` | The script automates service startup, readiness checks, migrations, and tests. | Teammates need Docker and must configure environment variables correctly. |
| Use bearer-token authentication | Protected routes can verify identity before accessing student data. | Token expiry, revocation, secure storage, and ownership checks require ongoing implementation and testing. |

The HW3 comparison should be completed when links and results for all three personal implementations are available. The project evidence also does not replace a broader security or performance evaluation.

## Sources and Acknowledgments {#sources}

- CSC640 course examples and project materials are linked above.
- Project implementation, plans, tutorials, and test results are linked to their repositories.
- Add any additional sources used while completing the report.
- AI assistance (Copilot) helped organize the evidence, draft and edit explanations, and set up this Hugo site. Verify the claims against the linked project files before final submission.
