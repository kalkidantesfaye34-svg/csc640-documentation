---
marp: true
size: 4:3
paginate: true
---

# Stage 2 Evaluation

**Total: 100 points.** Submit in HW4 Part 3.

See `HW4.md` for common requirements and peer review. The criteria below describe Option 2; Option 1 uses the equivalent for its approved project.

---

## Self-Grading Rules

The same as `stage1_evaluation.md`: submit this evaluation first; then complete the assigned peer reviews after the Part deadline. The instructor confirms the final 0–100 score after considering the self-evaluation, peer reviews, and submitted evidence; peer scores are not averaged mechanically.

---

## Schedule (20 points)

| Criterion                                                                                                                                                    | Points | Earned      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -----: | ----------- |
| Milestones in `HW4_plan_stage2.md` were completed on or before their planned dates; score = 10 × milestones on time ÷ total milestones                       |     10 | [10/10]     |
| Plan vs Actual dates were recorded and kept up to date throughout, and changes are explained (master copy in `plan/`, linked from your Canvas progress page) |     10 | [10/10]     |
| **Total**                                                                                                                                                    | **20** | **[20/20]** |

---

### Evidence

- **Milestone 1 — Laravel API.** Planned Nov. 30 and completed Nov. 30. The implementation commit includes the Laravel acceptance test results showing **68 passed, 0 failed**. [Nov. 30 commit](https://github.com/kalkidantesfaye34-svg/csc640-project/commit/3d96b00) · [Test results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/3d96b00/tests/stage2-laravel-test-results.md)
- **Milestone 2 — Docker and Hugo publication.** Planned Dec. 8. The Docker setup passed **68 checks**, and the Hugo site deployed successfully on **Dec. 8 at 10:47 p.m. Eastern**. [Docker test results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/21afe56/tests/setup-results.md) · [Successful deployment](https://github.com/kalkidantesfaye34-svg/csc640-project/actions/runs/48223470933/job/148029290316)
- I originally entered Dec. 9 as the Part 3 deadline by mistake. I updated the plan to show the official Dec. 10 deadline and recorded Dec. 10 as my actual submission date. [Stage 2 Plan vs Actual](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/plan/hw4_plan_stage2.md)

---

## Implementation and Quality (60 points)

Evaluate everything below on the application **running** (Laravel through `run.sh`, Docker through `setup.sh`); a working program means the automation works.

For Option 1, you earn each row's points by implementing the equivalent feature.

---

| Criterion                                                                                                                                                                                                                    | Points | Earned |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -----: | ------ |
| Stage 1 API contract implemented with Laravel routing/controllers                                                                                                                                                            |      5 | [5/5]  |
| Eloquent models and appropriate relationships; no raw SQL for application database operations                                                                                                                                |      5 | [5/5]  |
| Sanctum or equivalent Bearer authentication: authorized access and invalid/missing-token rejection. For an Option 1 project without protected endpoints, use the instructor-approved equivalent recorded in `acceptance.md`. |      5 | [5/5]  |

---

## Implementation and Quality (cont.)

| Criterion                                                                                                       | Points | Earned  |
| --------------------------------------------------------------------------------------------------------------- | -----: | ------- |
| Same Stage 1 acceptance assertions run against Laravel, with side-by-side results for both versions             |      5 | [5/5]   |
| Adapted shell script with explanation and references                                                            |      5 | [5/5]   |
| `run.sh` starts the Laravel application from documented prerequisites, and the acceptance tests pass against it |     15 | [15/15] |
| Docker/Compose configuration runs the application and its required services                                     |     10 | [10/10] |

---

## Implementation and Quality (cont.)

| Criterion                                                                                         | Points | Earned      |
| ------------------------------------------------------------------------------------------------- | -----: | ----------- |
| `setup.sh` builds and starts the environment, and the acceptance tests pass against the container |     10 | [10/10]     |
| **Total**                                                                                         | **60** | **[60/60]** |

---

### Evidence — Laravel implementation

- **Routing and controllers.** I preserved the Stage 1 API contract for registration, login, logout, courses, and assignments using Laravel routes and controllers. [API contract](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/acceptance.md) · [Routes](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/routes/api.php) · [Controllers](https://github.com/kalkidantesfaye34-svg/csc640-project/tree/main/code/laravel/app/Http/Controllers/Api)
- **Eloquent models and relationships.** I used Eloquent for application database operations. A student has many courses, and a course has many assignments. The Laravel migration defines the tables and foreign keys. [Models](https://github.com/kalkidantesfaye34-svg/csc640-project/tree/main/code/laravel/app/Models) · [Migration](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/database/migrations/0001_01_01_000000_create_users_table.php)

---

### Evidence — Authentication and acceptance tests

- **Bearer authentication.** The middleware accepts valid tokens, returns `401` for missing tokens, and returns `403` for invalid or expired tokens. The tests verify authorized access and confirm that logout revokes access. [Middleware](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/laravel/app/Http/Middleware/BearerTokenMiddleware.php) · [Protected-route results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/0a7f2eb/tests/setup-results.md#L27-L73)
- **Shared acceptance tests.** I ran the same suite against the Stage 1 PHP API and the Stage 2 Laravel API. Each passed **68 checks with 0 failures**. [Shared test suite](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/acceptance.php) · [Side-by-side results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/stage2-laravel-test-results.md#comparison)

---

### Evidence — Shell script and Laravel startup

- **Adapted shell script.** I updated `run.sh` to refresh Composer dependencies when `composer.json` or `composer.lock` changes. The Dec. 1 commit documents the script’s purpose and its Bash, Composer, Docker Compose, and Laravel references. [Script changes and references](https://github.com/kalkidantesfaye34-svg/csc640-project/commit/af7b1f5)
- **Laravel startup with `run.sh`.** The README lists the prerequisites. `run.sh` starts Laravel, applies migrations, waits for `/up`, and runs the acceptance suite. The recorded run passed **68 checks with 0 failures**. [Setup instructions](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/92391cc/README.md#set-up-and-start) · [Recorded command and results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/tests/stage2-laravel-test-results.md#L3-L20)

---

### Laravel startup screenshot

![width:680px Terminal output from run.sh showing the acceptance test summary](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/screenshots/laravel-startup.png?raw=true)

---

### Evidence — Docker setup

- **Docker Compose configuration.** Compose runs PHP-FPM, MySQL, and NGINX. The runner waits for MySQL and checks Laravel through NGINX before starting the acceptance tests. [Compose configuration](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/code/docker-compose.yml) · [Startup checks](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/92391cc/code/laravel/run.sh#L38-L100)
- **Build and test with `setup.sh`.** `setup.sh` calls the runner to build and start the containers and save the acceptance results. The Dec. 10 container run recorded **68 passed, 0 failed**. [`setup.sh`](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/setup.sh) · [Dec. 10 container test report](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/0a7f2eb/tests/setup-results.md)

---

### Docker setup screenshot

![width:680px Terminal output showing the setup.sh acceptance summary and running Docker services](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/screenshots/docker-setup.png?raw=true)

---

## Documentation and Publication (20 points)

| Criterion                                                                                                                         | Points | Earned      |
| --------------------------------------------------------------------------------------------------------------------------------- | -----: | ----------- |
| Hugo tutorial (or an instructor-approved equivalent) adapted from Stage 1; accurate API, setup/run/test instructions and examples |     10 | [10/10]     |
| Half-page `comparison.md`: automation benefits, costs, remaining manual work, and links to test results                           |      5 | [5/5]       |
| GitHub Actions builds and publishes the documentation site to GitHub Pages on push, with working project links                    |      5 | [5/5]       |
| **Total**                                                                                                                         | **20** | **[20/20]** |

GitHub Pages hosts the documentation, not the Laravel API; its deployment is not evidence that the API tests passed.

---

### Evidence — Documentation and publication

- **Hugo tutorial.** I adapted the Stage 1 API tutorial for Laravel. The Hugo site includes Docker setup and startup instructions, authentication and endpoint examples, and commands to run the acceptance tests. [Stage 1 tutorial](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/presentation/stage1-api-tutorial.md) · [Adaptation commit](https://github.com/kalkidantesfaye34-svg/csc640-project/commit/5d631a1) · [Setup guide](https://kalkidantesfaye34-svg.github.io/csc640-project/tutorial/setup/) · [Testing guide](https://kalkidantesfaye34-svg.github.io/csc640-project/tutorial/testing-security/)
- **Stage comparison.** In roughly half a page, I compared the benefits of automated setup and testing, the costs of Docker builds and Composer dependencies, and the configuration and browser checks that still require manual work. The linked reports show **68 passed, 0 failed** for each stage. [Comparison and test results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/comparison.md)

---

- **GitHub Pages publication.** GitHub Actions builds and deploys the Hugo site on pushes to `main`. The Dec. 10 workflow run succeeded, and the published homepage links to the tutorial. [Workflow](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/.github/workflows/hugo-pages.yml) · [Successful Dec. 10 run](https://github.com/kalkidantesfaye34-svg/csc640-project/actions/runs/48685926293) · [Published site](https://kalkidantesfaye34-svg.github.io/csc640-project/)

---

## Final Checks

- [x] Both runnable stages are preserved and clearly identified in GitHub.
- [x] My HW1 GitHub repository has `code/` (app, scripts, Docker, tests/results), `presentation/` (documentation source and comparison), and `plan/` (updated Plan vs Actual).
- [x] README, criteria, and test results are in my HW1 GitHub repository; its link is on my HW1 Canvas progress page.
- [x] No secrets are committed; required build/configuration files are included.
- [x] Cited reused materials and AI assistance; I can explain the code, tests, and design.

---

- [x] I will submit `peer-review.md` (from `peer-review-example.md`) on Canvas (HW4 Part 3 Peer Review).

**Total: [100/100]** (Schedule 20 + Implementation 60 + Documentation 20)
