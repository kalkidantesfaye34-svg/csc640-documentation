# HW5 Evidence Inventory

**December 1 work:** collect sources and project evidence for the HW5 Quality Software report and Marp presentation.

## Project Sources

- [CSC640 project repository](https://github.com/kalkidantesfaye34-svg/csc640-project)
- [CSC640 documentation repository](https://github.com/kalkidantesfaye34-svg/csc640-documentation)
- [Stage 1 API tutorial](../presentation/stage1-api-tutorial.md)
- [Stage 1 plan](HW4_plan_stage1.md)
- [Stage 2 plan](HW4_plan_stage2.md)
- [Stage 1 evaluation](../evaluation/stage1_evaluation.md)
- [Master plan](master-plan.md)
- [Hugo report draft](../report/content/_index.md)
- [Intended GitHub Pages URL](https://kalkidantesfaye34-svg.github.io/csc640-documentation/) (currently still serves the repository's Jekyll site)

## HW3 Evidence

The HW3 assignment required one Todo application implemented in JavaScript, TypeScript, and React + TypeScript.

Available JavaScript evidence:

- [JavaScript Todo app source and runnable copy](../report/static/evidence/hw3/javascript-todo/)
- [JavaScript Todo screenshot](../report/static/evidence/hw3/javascript-todo/screenshot.png)

Evidence still to collect and link:

- TypeScript Todo source and build configuration.
- React + TypeScript source and package configuration.
- Side-by-side behavior or test results across all three implementations.
- Completed written answers and rubric.
- GitHub revision history showing development progress.

Useful claims:

- JavaScript is the simplest baseline.
- TypeScript adds compile-time type checking.
- React adds component-based structure and state-driven rendering.
- The three implementations can demonstrate tradeoffs between simplicity, safety, structure, and setup cost.

## HW4 Stage 1 Evidence

The Stage 1 project implemented the approved Student Course Management REST API through PHP, MySQL, and NGINX.

Available evidence:

- [Project README and setup](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/README.md)
- [Stage 1 API tutorial](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/presentation/stage1-api-tutorial.md)
- [Stage 1 evaluation](../evaluation/stage1_evaluation.md)
- [Stage 1 plan](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/plan/hw4_plan_stage1.md)
- [Acceptance test source](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/acceptance.php)
- [Stage 1 acceptance results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/stage1-test-results.md)

Verified project evidence:

- All 12 approved API operations were implemented.
- Bearer-token authentication protected course and assignment endpoints.
- 68/68 acceptance checks passed in the latest recorded Stage 1 run.
- The acceptance checks covered successful operations, missing tokens, invalid tokens, expired tokens, and nonexistent resources.
- The browser test page exposes all 12 API operations.
- Docker Compose runs PHP, MySQL, and NGINX.
- The tutorial documents endpoint paths, inputs, outputs, authentication, and examples.

Additional evidence to collect or verify:

- MySQL schema and setup files.
- Browser-test screenshots or recordings.
- Request and response examples.
- GitHub revision history.

## HW4 Stage 2 Evidence

The Stage 2 implementation and plan cover the migration and automation work:

- Reimplement the API with Laravel routes, controllers, Eloquent models, and migrations.
- Implement equivalent Bearer authentication with custom middleware.
- Run the same Stage 1 acceptance assertions against Laravel; the latest recorded run passed 68/68 checks.
- Use `run.sh` to start Laravel and run acceptance tests.
- Docker/Compose supports the Laravel services; the planned `setup.sh` is not present in the repository yet.
- Adapt the API tutorial into Hugo documentation.
- Compare automation benefits, costs, and remaining manual work.
- Add GitHub Actions to build and publish the documentation; this workflow remains to be completed.

Available Stage 2 evidence:

- [Stage 2 plan](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/plan/hw4_plan_stage2.md)
- [Stage 2 acceptance results and comparison](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/stage2-laravel-test-results.md)
- [Laravel routes](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/laravel/routes/api.php)
- [Bearer-token middleware](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/laravel/app/Http/Middleware/BearerTokenMiddleware.php)
- [Laravel `run.sh`](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/code/laravel/run.sh)
- [Hugo report source](../report/content/_index.md)

Still to complete or verify:

- Hugo build and deploy workflow is in place and passes, but the Pages source is still configured for branch/Jekyll deployment. Set it to GitHub Actions and rerun the [Hugo deployment workflow](https://github.com/kalkidantesfaye34-svg/csc640-documentation/actions/workflows/deploy-hugo.yml).
- Planned `setup.sh`, if still required.
- Automation benefit/cost comparison and remaining manual work.

## HW5 Rubric Mapping

| HW5 criterion | Evidence needed |
|---|---|
| Quality attributes and importance | HW3 implementation differences and HW4 quality requirements |
| Process, design, and automation, including tradeoffs | TypeScript/React differences, Laravel, Docker, scripts, and GitHub Actions |
| HW3/HW4 support and acknowledged limitations | Screenshots, acceptance results, saved output, and documented gaps |
| Organization and usability | One coherent report and one aligned Marp presentation |
| Own understanding and source acknowledgment | Original analysis, course sources, reused material, and AI-assistance statement |

## Source and AI-Acknowledgment List

- Course assignment files and rubric.
- CSC640 lecture/course materials.
- HW3 and HW4 project evidence.
- Reused source and official documentation must include an attribution.
- AI assistance must be listed honestly in the final report or presentation.
- The final evidence should use public links rather than private local paths.

## December 1 Completion Check

- [x] Located available HW3 and HW4 materials.
- [x] Reviewed the HW5 deliverables and rubric topics.
- [x] Identified project evidence already in the documentation repository.
- [x] Identified missing evidence that must be linked publicly.
- [x] Add public links for available HW3 JavaScript and HW4 project evidence.
- [ ] Add HW3 TypeScript and React + TypeScript links and comparison results.
- [ ] Preserve a dated revision history throughout December.
