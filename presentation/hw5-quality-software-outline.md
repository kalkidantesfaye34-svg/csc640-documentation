---
marp: true
theme: default
paginate: true
---

# Building Quality Software

### HW3 and HW4 evidence

- Audience: future software team members
- Main idea: quality comes from deliberate process, design, and verification choices

---

## Quality attributes: behavior and protection

- **Correctness and reliability:** users need features to match requirements.
  - HW4's PHP and Laravel APIs each passed 68 acceptance checks.
- **Security:** student data needs authentication and ownership protection.
  - HW4 uses bearer tokens, expiry/revocation, hashed token storage, and ownership checks.
- **Maintainability:** clear responsibilities make changes easier to reason about.
  - Laravel separates routes, controllers, models, and middleware.

---

## Quality attributes: experience and operation

- **Usability:** people need understandable interfaces and feedback.
  - HW3's JavaScript Todo page demonstrates add, complete, delete, and clear actions.
- **Testability:** repeatable checks make regressions visible.
  - HW4 reuses one acceptance suite across both implementations.
- **Performance:** response time and resource use matter as workload grows.
  - No benchmark is available; acceptance pass counts are not performance evidence.
- **Portability and reproducibility:** teammates need a dependable setup.
  - Docker Compose and `run.sh` automate services, migrations, readiness checks, and acceptance tests.

---

## Process reduces uncertainty

- Stage 1 PHP is a baseline; Stage 2 Laravel preserves the API contract.
- Written acceptance criteria describe expected requests, responses, and errors.
- Reusing 68 checks makes behavior comparison measurable.
- Tradeoff: criteria and tests require maintenance and only cover selected cases.

---

## Design separates responsibilities

- Laravel routes connect requests to controllers.
- Eloquent models express data and relationships; middleware checks bearer tokens.
- NGINX, PHP-FPM, and MySQL run as Docker Compose services.
- Benefit: boundaries make local changes easier to locate.
- Cost: framework conventions, Composer dependencies, Docker configuration, and volumes add learning and troubleshooting work.

---

## Automation: repeat setup and verification

- `setup.sh` invokes Laravel `run.sh` and saves the test summary.
- `run.sh` checks configuration, starts Compose services, waits for MySQL, applies migrations, checks `/up`, and runs acceptance tests.
- Benefit: fewer manual steps and earlier, explicit setup failures.
- Costs/problems: Docker and valid credentials are prerequisites; an existing volume may retain old database credentials.

---

## HW4 comparison: what the tests show

| Implementation | Saved run | Result |
|---|---|---:|
| Stage 1 PHP | Nov. 30, 2026 | 68 passed, 0 failed |
| Stage 2 Laravel | Dec. 4 Eastern (Dec. 5, 03:02 UTC) | 68 passed, 0 failed |

- Same 68 acceptance checks cover authentication, CRUD, validation, and ownership.
- Supports preservation of tested behavior; does not prove a quality or performance improvement.
- Runs are on different dates, not a same-day benchmark.

---

## Takeaways and evidence

- Choose structures that make responsibilities and expectations visible.
- Automate repeatable checks, but document prerequisites and failure modes.
- Treat passing tests as evidence for those tests—not proof of all quality attributes.
- [Report and attribute definitions](https://kalkidantesfaye34-svg.github.io/csc640-documentation/)
- [HW4 tutorial](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/presentation/stage1-api-tutorial.md)
- [Acceptance criteria](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/acceptance.md)
- [HW4 results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/stage2-laravel-test-results.md) · [Dec. 4 local setup output](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/tests/setup-results.md)
