# Software Configuration Management Record

## Project Name

Student Task Management System

## SCM Record

This document is used to record Software Configuration Management activities carried out during the development of the Student Task Management System.

---

# Configuration Items

| CI ID | Configuration Item | Type | Owner | Version/Status |
|---|---|---|---|---|
| CI-01 | Source code | Software | Development Team | v0.1 |
| CI-02 | README.md | Documentation | Team | v0.1 |
| CI-03 | SCM Record (`scm-record.md`) | Documentation | SCM Lead | v0.1 |
| CI-04 | Test cases | Test Artifact | Reviewer/Tester | v0.1 |
| CI-05 | Project configuration files (`.gitignore`) | Configuration | SCM Lead | v0.1 |
| CI-06 | Student task management requirements | Documentation | Team | v0.1 |

## Initial Project Setup

- Created the project folder structure.
- Created the `src` folder for source code.
- Created the `tests` folder for testing files.
- Created the `docs` folder for project documentation.
- Created the `README.md` file.
- Created the initial `scm-record.md` file.
- Created the `.gitignore` file.

## Version Control

Git and GitHub will be used to manage and track changes to the project throughout its development.

## Team Roles

- SCM Lead
- Developers
- Reviewer/Tester

## Date

Practical Day 02

# SCM Baseline Record

- Baseline: Initial Stable Release
- Baseline ID: BL-01
- Version: v0.1.0
- Date: 2026-11-02
- Included Changes: CR-01
- Status: Approved


## Branching Strategy

The project follows a Feature Branch Workflow.

### Main Branch
Contains the stable and integrated version of the Libra Library Management System.

### feature/CR-02-ui-update
Used by Student A to implement user interface improvements.

### feature/CR-03-validation
Used by Student B to implement input validation.

### Justification
The Feature Branch Workflow allows developers to work independently without directly modifying the main branch. It also makes it easier to review, test, and integrate changes while reducing the risk of affecting the stable version of the application.
## Integration Test – CR-02

Feature: UI Update

Test Results:
- Page loads: PASS
- UI works: PASS
- Existing functionality: PASS

Overall Result: PASS
 
## Conflict Resolution Test 

- CR-02 UI: PASS 
- CR-03 Validation: PASS 
- Existing functionality: PASS 
- Overall: PASS  



## Final Baseline

**Baseline ID:** BL-02

**Version:** v1.0.0

### Changes Included
- CR-01
- CR-02
- CR-03
- CR-04

### Branches
- main
- feature/CR-02-ui
- feature/CR-03-validation
- feature/CR-04-final-improvement

### Conflicts
- CON-01

### Pull Requests
- PR-01 (CR-04 GitHub Pull Request #5)

### Final Status
Approved
