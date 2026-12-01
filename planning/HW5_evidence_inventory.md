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

## HW3 Evidence

The HW3 assignment required one Todo application implemented in JavaScript, TypeScript, and React + TypeScript.

Evidence to collect and link:

- JavaScript Todo source and running screenshot.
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

- [Project overview and setup](../README.md)
- [Stage 1 API tutorial](../presentation/stage1-api-tutorial.md)
- [Stage 1 evaluation](../evaluation/stage1_evaluation.md)
- [Stage 1 plan](HW4_plan_stage1.md)

Verified project evidence:

- All 12 approved API operations were implemented.
- Bearer-token authentication protected course and assignment endpoints.
- 35/35 acceptance checks passed.
- The acceptance checks covered successful operations, missing tokens, invalid tokens, expired tokens, and nonexistent resources.
- The browser test page exposes all 12 API operations.
- Docker Compose runs PHP, MySQL, and NGINX.
- The tutorial documents endpoint paths, inputs, outputs, authentication, and examples.

Evidence to collect or verify in the project repository:

- Acceptance test source.
- Saved pass/fail test results.
- MySQL schema and setup files.
- Browser-test screenshots or recordings.
- Request and response examples.
- GitHub commit history.

## HW4 Stage 2 Evidence

The Stage 2 plan describes the planned migration and automation work:

- Reimplement the API with Laravel routes, controllers, Eloquent models, and migrations.
- Implement Sanctum or equivalent Bearer authentication.
- Run the same Stage 1 acceptance assertions against Laravel.
- Add `run.sh` to start Laravel and run acceptance tests.
- Add Docker/Compose and `setup.sh` to automate container setup and testing.
- Adapt the API tutorial into Hugo documentation.
- Compare automation benefits, costs, and remaining manual work.
- Add GitHub Actions to build and publish the documentation.

Evidence to collect or verify:

- Laravel route, controller, model, migration, and authentication source.
- PHP-versus-Laravel side-by-side acceptance-test results.
- `run.sh` output.
- Docker/Compose output.
- `setup.sh` output.
- Hugo documentation source and public GitHub Pages link.
- Automation benefit/cost comparison.
- GitHub Actions workflow and build history.
- Remaining manual setup or deployment work.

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
- [ ] Replace evidence gaps with repository links and test results.
- [ ] Preserve a dated revision history throughout December.
