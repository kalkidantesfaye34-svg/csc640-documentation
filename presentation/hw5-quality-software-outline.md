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

- **Usability** helps people see whether an action worked. The HW3 Todo app marks finished tasks and updates the total when tasks are added or removed.
- **Testability** lets teammates rerun a check when behavior changes. HW4 runs the same acceptance suite against both API versions.
- **Performance** calls for measuring response time and resource use under a defined workload.
- **Reproducibility** helps teammates run the same setup and checks with Docker Compose and `run.sh`.

---

## Verify a user-facing change

- In HW3, add two tasks, complete one, and clear completed tasks. The unfinished task should remain and the count should read **1 todo**.
- A Chrome check confirmed that behavior. Reloading clears the list because this version keeps tasks in memory.
- Keep the same browser check when moving to TypeScript or React. Types help check the data model, and components help organize the UI.

[Try the Todo demo](https://kalkidantesfaye34-svg.github.io/csc640-documentation/evidence/hw3/javascript-todo/index.html)

---

## Test the course-update contract

- The owner updates the course and gets **200**. Read it back and compare the saved name and code.
- A second student tries to read, update, or delete the same course and gets **404** in each case.
- Verify those same outcomes in PHP and Laravel. The December 10 Docker run records both checks passing.

[API criteria](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/acceptance.md#course-endpoints) · [Recorded checks](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/d142cbe/tests/setup-results.md#L27-L33)

---

## Design separates responsibilities

- Routes map requests to controllers. Eloquent models describe how students, courses, and assignments relate.
- Middleware handles bearer tokens in one place. NGINX, PHP-FPM, and MySQL each run as a Compose service.
- These boundaries give teammates a place to start when behavior changes. Framework conventions, dependencies, and database volumes add maintenance work.

---

## Automate setup and verification

- `run.sh` checks configuration, starts Compose services, waits for MySQL, applies migrations, checks `/up`, and runs acceptance tests.
- `setup.sh` calls `run.sh`, which saves the acceptance test summary.
- A teammate still needs Docker and valid credentials. An existing MySQL volume can retain credentials from its original setup.

---

## What the HW4 comparison shows

**68 of 68 shared acceptance checks passed in both PHP and Laravel.**

The saved runs on different dates show that the behaviors covered by the suite carried over to Laravel. Broader security, performance, and production reliability need separate evidence.

[Full HW4 comparison and recorded test results](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/comparison.md)

---

## Before changing an implementation

- Keep the contract and assertions stable during a framework migration. Change them together when the requirement changes.
- If an update succeeds but the read returns old data, inspect the controller's update and read paths. For an ownership failure, inspect the student-scoped queries.
- For performance, compare both versions on the same dataset and workload and measure response times and errors.

---

## Sources and acknowledgments

- [Report and attribute definitions](https://kalkidantesfaye34-svg.github.io/csc640-documentation/)
- [CSC640 Todo course examples](https://github.com/nkuase/csc640/tree/main/code/2%20High%20level%20languages%20-%20Todo%20app)
- [HW4 Stage 1 API tutorial](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/presentation/stage1-api-tutorial.md)
- [Acceptance criteria](https://github.com/kalkidantesfaye34-svg/csc640-project/blob/main/acceptance.md)
- Copilot helped organize evidence and draft explanations. OpenAI Codex helped edit the report and slides and verify the Todo workflow, evidence links, and PDF.
