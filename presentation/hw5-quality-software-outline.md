---
marp: true
title: Building Quality Software
author: Kalkidan Alemu
theme: default
size: 16:9
paginate: true
style: |
  section {
    font-family: system-ui, sans-serif;
    font-size: 31px;
    color: #1d2935;
    background: #f6f8fa;
  }
  h1, h2 { color: #163757; }
  a { color: #165e81; }
---

# Building Quality Software

Kalkidan Alemu · CSC640

A guide for future team members using the HW3 Todo app and HW4 course management API

---

## Correctness, security, and maintainability

- **Correctness** means the API follows its documented rules, such as saving a course update and returning the new values on the next request.
- **Security** keeps student records private. HW4 checks bearer tokens and verifies that the signed-in student owns the requested record.
- **Maintainability** makes a change easier to locate. Laravel separates routing, request handling, data models, and authentication middleware.

---

## Usability, testability, and operation

- **Usability** comes from feedback people can see. The HW3 Todo app marks finished tasks and updates the item count after changes.
- **Testability** lets teammates rerun a check when behavior changes. HW4 runs the same acceptance suite against both API versions.
- **Performance** calls for measuring response time and resource use under a defined workload.
- **Reproducibility** helps teammates run the same setup and checks with Docker Compose and `run.sh`.

---

## Make requirements verifiable

- Use written acceptance criteria to describe expected requests, responses, and errors before changing an implementation.
- For a course update, retrieve the course afterward to check that the new values were saved. Use a second student’s account to verify the ownership rule.
- Keep the criteria and checks together when requirements change. Each check covers a defined case.

---

## Design separates responsibilities

- Routes map requests to controllers. Eloquent models describe how students, courses, and assignments relate.
- Middleware handles bearer tokens in one place. NGINX, PHP-FPM, and MySQL each run as a Compose service.
- These boundaries give teammates a place to start when behavior changes. Framework conventions, dependencies, and database volumes add maintenance work.

---

## Automate setup and verification

- `run.sh` checks configuration, starts Compose services, waits for MySQL, applies migrations, checks `/up`, and runs acceptance tests.
- `setup.sh` saves the test summary after a successful run.
- A teammate still needs Docker and valid credentials. An existing MySQL volume can retain credentials from its original setup.

---

## What the HW4 comparison shows

**68 of 68 shared acceptance checks passed in both PHP and Laravel.**

The saved runs on different dates show that the behaviors covered by the suite carried over to Laravel. Broader security, performance, and production reliability need separate evidence.

[Full HW4 comparison and recorded test results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/comparison.md)

---

## Before changing an implementation

- Define expected behavior and failure cases before making the change.
- Run the same checks on both versions and record the setup and results.
- Choose which claims need additional checks, such as response time or accessibility.

---

## Sources and acknowledgments

- [Report and attribute definitions](https://kalkidantesfaye34-svg.github.io/csc640-documentation/)
- [HW3 JavaScript Todo demo](https://kalkidantesfaye34-svg.github.io/csc640-documentation/evidence/hw3/javascript-todo/index.html)
- [HW4 tutorial](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/presentation/stage1-api-tutorial.md)
- [Acceptance criteria](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/Stage2-milestone2/acceptance.md)
- Copilot helped organize evidence and draft explanations. OpenAI Codex helped edit the comparison and slides and check the links.
