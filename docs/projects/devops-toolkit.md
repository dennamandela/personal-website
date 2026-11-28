# DevOps Toolkit
## Building a Read-Only Operations Toolkit for DEV Environment Troubleshooting

**Project Type:** DevOps Engineering / Internal Developer Tooling  
**Status:** GitLab Integration Implemented — Further Hardening In Progress  
**Primary Language:** Python  
**Architecture:** Modular Integration-Based CLI Toolkit  
**Environment Scope:** DEV

---

## 1. Executive Summary

DevOps troubleshooting often requires engineers to access multiple platforms to understand the condition of an application deployment, investigate pipeline failures, inspect job execution logs, and verify infrastructure-related information.

These activities are commonly performed through separate interfaces and tools, requiring engineers to navigate between systems and manually correlate information.

To address this problem, DevOps Toolkit was designed as a centralized, read-only operations utility.

The initial implementation focuses on GitLab integration, providing programmatic access to:

- GitLab project information.
- Pipeline history.
- Pipeline job information.
- Job execution traces.
- API connectivity and authentication validation.

The toolkit uses a modular architecture to separate configuration management, HTTP communication, external integrations, and security-related functionality.

The initial implementation demonstrates that a reusable operations toolkit can be developed without requiring administrative access or introducing deployment-changing capabilities.

**Current achievement:** GitLab API integration, pagination, HTTP error handling, job trace retrieval, and initial sensitive-data redaction have been implemented and tested.

---

## 2. Problem Statement

### Operational Challenges

When investigating DEV environment issues, engineers may need to inspect several components independently.

Typical activities include:

1. Identifying the relevant application project.
2. Checking recent pipeline executions.
3. Finding failed pipeline jobs.
4. Retrieving job execution logs.
5. Understanding whether the failure occurred during build, image publishing, or deployment.

Without a unified interface, these activities require repetitive navigation and manual information gathering.

### Engineering Problem

The objective was to create a reusable interface that simplifies read-only operational investigation while respecting existing access restrictions.

The solution needed to satisfy these requirements:

- Centralized access to supported DevOps systems.
- Read-only operations by default.
- Secure credential management.
- Consistent API error handling.
- Pagination support for large result sets.
- Reusable integration components.
- Automated testing without requiring live infrastructure access.

---

## 3. Project Objectives

The initial development phase established five objectives.

| Objective | Description |
|---|---|
| Centralization | Provide a consistent interface for operational data retrieval. |
| Security | Avoid embedding credentials in source code. |
| Reliability | Implement timeout, retry, and error handling. |
| Maintainability | Separate integrations from core functionality. |
| Testability | Support unit testing through mocked dependencies. |

The initial scope deliberately excludes operations that modify the environment.

The toolkit does not perform deployment, pod restart, resource deletion, configuration modification, or cleanup operations.

---

## 4. System Architecture

The toolkit follows a modular architecture.

### Architecture Components

**Core Layer**

Responsible for shared application functionality:

- Configuration management.
- HTTP communication.
- Exception handling.
- Security and log redaction.

**Integration Layer**

Responsible for communicating with external DevOps platforms.

The first implemented integration is GitLab.

Future integrations are planned for Jenkins, Harbor, and OpenShift.

**Testing Layer**

Provides automated unit tests and live integration verification.

### Architecture Diagram

```mermaid
flowchart TB
    USER["DevOps Engineer"]

    subgraph TOOLKIT["DevOps Toolkit"]
        CLI["CLI / Application Interface"]

        subgraph CORE["Core Layer"]
            CONFIG["Configuration Manager"]
            HTTP["HTTP Client"]
            ERROR["Exception Handling"]
            SECURITY["Log Redactor"]
        end

        subgraph INTEGRATIONS["Integration Layer"]
            GITLAB["GitLab Client"]
            JENKINS["Jenkins Client - Planned"]
            HARBOR["Harbor Client - Planned"]
            OCP["OpenShift Client - Planned"]
        end
    end

    GITLAB_API["GitLab REST API"]
    TESTS["Automated Test Suite"]

    USER --> CLI
    CLI --> CONFIG
    CLI --> GITLAB
    GITLAB --> HTTP
    HTTP --> ERROR
    GITLAB --> SECURITY
    HTTP --> GITLAB_API

    JENKINS -.-> HTTP
    HARBOR -.-> HTTP
    OCP -.-> HTTP

    TESTS -.-> CORE
    TESTS -.-> GITLAB
```

The diagram distinguishes implemented functionality from planned integrations.

---

## 5. Operational Workflow

The initial operational workflow focuses on investigating a GitLab pipeline.

### Workflow Diagram

```mermaid
flowchart TD
    START["Start Investigation"]
    CONFIG["Load Runtime Configuration"]
    VALIDATE["Validate GitLab Configuration"]
    CONNECT["Test GitLab API Connection"]
    PROJECT["Retrieve Project Information"]
    PIPELINE["Retrieve Pipeline History"]
    JOB["Retrieve Pipeline Jobs"]
    TRACE["Retrieve Job Execution Trace"]
    REDACT["Apply Sensitive Data Redaction"]
    OUTPUT["Return Sanitized Trace and Results"]
    ERROR["Handle API / Network Error"]
    END["End Investigation"]

    START --> CONFIG
    CONFIG --> VALIDATE
    VALIDATE --> CONNECT
    CONNECT --> PROJECT
    PROJECT --> PIPELINE
    PIPELINE --> JOB
    JOB --> TRACE
    TRACE --> REDACT
    REDACT --> OUTPUT
    OUTPUT --> END

    VALIDATE -.-> ERROR
    CONNECT -.-> ERROR
    PROJECT -.-> ERROR
    PIPELINE -.-> ERROR
    JOB -.-> ERROR
    TRACE -.-> ERROR
    ERROR --> END
```

### Workflow Explanation

**Step 1 — Configuration Loading**

The application loads its GitLab URL, API token, timeout, retry configuration, and TLS verification settings.

**Step 2 — API Connectivity**

The toolkit verifies connectivity by requesting project information.

**Step 3 — Project Discovery**

The application retrieves project metadata using the GitLab API.

**Step 4 — Pipeline Inspection**

The toolkit retrieves pipeline history, including results across multiple pages.

**Step 5 — Job Investigation**

The toolkit retrieves jobs associated with a selected pipeline.

**Step 6 — Log Retrieval**

The toolkit retrieves the execution trace of a selected job.

**Step 7 — Sensitive Data Redaction**

The trace passes through a redaction layer before being returned by the GitLab client.

---

## 6. Implementation Evidence

### 6.1 Configuration Management

Configuration is handled through a dedicated settings component.

Key configuration values:

- `GITLAB_URL`
- `GITLAB_TOKEN`
- `HTTP_TIMEOUT_SECONDS`
- `HTTP_MAX_RETRIES`
- `HTTP_VERIFY_TLS`

Environment variables take precedence over `.env` values.

Credentials are not intended to be stored in application source code.

The implementation also validates URL format, timeout, retry count, and TLS configuration.

### 6.2 HTTP Client

A reusable HTTP client was implemented using:

- Python Requests.
- Requests Session.
- HTTPAdapter.
- urllib3 Retry.

Implemented capabilities:

| Capability | Implementation |
|---|---|
| Connection timeout | Configurable |
| Request timeout | Configurable |
| Retry | Configurable |
| Retry status codes | 429, 500, 502, 503, 504 |
| TLS verification | Configurable |
| Authentication error | HTTP 401 |
| Authorization error | HTTP 403 |
| Resource not found | HTTP 404 |
| Rate limit handling | HTTP 429 |
| Pagination | X-Next-Page header |

Only GET, HEAD, and OPTIONS are configured as retryable HTTP methods.

The GitLab integration currently exposes read operations.

### 6.3 GitLab Integration

The GitLab client provides the following methods:

| Method | Purpose |
|---|---|
| `test_connection()` | Verify API connectivity |
| `get_projects()` | Retrieve accessible projects |
| `get_project_by_path()` | Retrieve a project by namespace and path |
| `get_pipelines()` | Retrieve pipeline history |
| `get_jobs()` | Retrieve pipeline jobs |
| `get_job_trace()` | Retrieve a job execution trace |

Project paths are URL-encoded before being sent to the API.

Pagination is handled by the shared HTTP client, with a configurable page limit.

### 6.4 Security and Log Redaction

A dedicated log redaction component was introduced under the core security package.

Its purpose is to reduce the risk of exposing sensitive values when retrieving CI/CD job traces.

Initial supported patterns include:

- Password-like values.
- Token-like values.
- API keys and secrets.
- Authorization headers.
- Bearer and Basic credentials.
- PEM private key blocks.

The redaction layer is integrated into `GitLabClient.get_job_trace()`.

**Security limitation:** Regex-based redaction cannot guarantee detection of every secret format. It is an additional safeguard, not a replacement for GitLab masking, credential management, access control, or careful handling of logs.

### 6.5 Repository Structure

The implementation follows a modular source layout.

```text
devops-toolkit/
├── src/
│   └── devops_toolkit/
│       ├── __init__.py
│       ├── core/
│       │   ├── __init__.py
│       │   ├── config.py
│       │   ├── exceptions.py
│       │   ├── http_client.py
│       │   └── security/
│       │       ├── __init__.py
│       │       └── redaction.py
│       └── integrations/
│           ├── __init__.py
│           └── gitlab.py
├── tests/
│   ├── test_config.py
│   ├── test_http_client.py
│   ├── test_gitlab_client.py
│   ├── test_gitlab_client_unit.py
│   └── test_redaction.py
├── .env.example
├── .gitignore
└── requirements.txt
```

The live integration test and automated unit tests are kept separate.

---

## 7. Engineering Decisions

### Decision 1 — Read-Only by Default

The toolkit was intentionally designed around read-only API operations.

**Reasoning:**

- Reduce operational risk.
- Avoid unintended changes to DEV resources.
- Align implementation with limited infrastructure permissions.
- Allow the toolkit to be used for investigation without deployment authority.

### Decision 2 — Reusable HTTP Client

Instead of implementing HTTP logic separately in each integration, a shared HTTP client handles common concerns.

**Reasoning:**

- Consistent timeout behavior.
- Consistent retry policy.
- Centralized error mapping.
- Easier testing and maintenance.
- Reusable foundation for future integrations.

### Decision 3 — Environment-Based Credentials

Credentials are injected through environment variables rather than hardcoded in source files.

**Reasoning:**

- Avoid accidental credential exposure in Git repositories.
- Separate application code from runtime configuration.
- Support future integration with an approved secret manager.

### Decision 4 — Pagination Support

GitLab project and pipeline data can exceed a single API response page.

**Decision:**

Implement pagination using the GitLab response header `X-Next-Page`.

**Reasoning:**

Prevent incomplete data retrieval when investigating projects or pipeline history.

A maximum page limit is enforced to avoid uncontrolled retrieval.

### Decision 5 — Mock-Based Unit Testing

The GitLab client uses the shared HTTP client as a dependency.

**Decision:**

Mock the HTTP client during GitLab client unit testing.

**Reasoning:**

- Avoid unnecessary API calls.
- Avoid requiring live credentials.
- Make tests repeatable.
- Verify endpoint construction and parameter handling independently.

### Decision 6 — Separate Security Layer

Log redaction is implemented as a separate core security component.

**Reasoning:**

The same security utility can eventually be reused by other integrations, including Jenkins.

---

## 8. Testing Strategy and Results

Testing is divided into two categories.

### 8.1 Automated Unit Testing

The current verified test results:

| Test Suite | Passed |
|---|---:|
| HTTP Client | 15 |
| GitLab Client | 11 |
| Log Redactor | 6 |
| **Total** | **32** |

Latest recorded execution:

```text
collected 32 items

32 passed in 0.17s
```

The test coverage includes:

**HTTP Client**

- HTTP status mapping.
- Successful response handling.
- Timeout handling.
- Connection errors.
- Retry configuration.
- Multi-page pagination.
- Pagination termination.
- Maximum page enforcement.
- Invalid pagination header handling.

**GitLab Client**

- Client initialization.
- JSON response handling.
- Connection verification.
- Project retrieval.
- Project path encoding.
- Pipeline retrieval.
- Job retrieval.
- Job trace retrieval.
- Resource cleanup.
- Context manager behavior.
- Sensitive-data redaction integration.

**Log Redactor**

- Password redaction.
- Token redaction.
- Authorization header redaction.
- Private key redaction.
- Normal log preservation.
- Invalid input handling.

### 8.2 Live GitLab Integration Verification

A live integration test was executed against the configured GitLab environment.

Recorded output:

```text
GitLab connection: OK
Project: [REDACTED PROJECT PATH]
Project ID: [REDACTED]
Total projects: 346
Total pipelines: 150
Total jobs: 3
Job trace retrieved: True
Job trace length: 4897
```

This confirms that the configured credential could successfully access the tested project, retrieve project listings, retrieve pipeline history, list jobs, and retrieve a job trace at the time of testing.

The live integration test is distinct from the automated unit test suite.

---

## 9. Security Considerations

The project follows a least-privilege approach.

### Credential Management

- Use approved credentials.
- Request only the permissions required by the integration.
- Keep secrets outside source code.
- Exclude `.env` from version control.
- Use an approved secret manager for future shared deployment.

### Access Control

The GitLab integration uses an API credential with read-oriented access.

The current implementation does not introduce write operations.

### Operational Safety

The toolkit does not restart services, deploy applications, delete resources, or modify infrastructure.

### Remaining Security Work

- Expand redaction test cases.
- Validate secret handling across different log formats.
- Review dependency versions and vulnerability exposure.
- Introduce structured logging with sensitive-data safeguards.
- Establish a dedicated service account or approved shared credential before broader internal usage.

---

## 10. Current Limitations

The current implementation is an initial engineering prototype, not a fully deployed production service.

Known limitations:

1. GitLab is the only implemented platform integration.
2. The current interface is client-based; a complete CLI experience remains future work.
3. Log redaction is pattern-based and cannot guarantee detection of all secret formats.
4. No centralized monitoring or telemetry integration has been implemented.
5. No formal multi-user deployment or shared credential lifecycle has been established.
6. Live integration testing currently depends on external GitLab availability and valid credentials.

These limitations are explicitly documented to distinguish verified functionality from future development.

---

## 11. Roadmap

### Phase 1 — GitLab Integration

**Current focus**

- API connectivity.
- Project discovery.
- Pipeline history.
- Job information.
- Job trace retrieval.
- Pagination.
- HTTP error handling.
- Initial log redaction.

### Phase 2 — Security and Reliability Hardening

- Expand redaction coverage.
- Improve test cases.
- Review configuration validation.
- Add structured logging.
- Review dependency management.
- Improve documentation.

### Phase 3 — Jenkins Integration

Planned capabilities:

- Job information.
- Build history.
- Build status.
- Build console output.
- Read-only API authentication.

### Phase 4 — Harbor Integration

Planned capabilities:

- Project information.
- Repository listing.
- Artifact metadata.
- Image tag inspection.

### Phase 5 — OpenShift Integration

Planned capabilities:

- Namespace inspection.
- Pod status.
- Deployment information.
- Service and route inspection.
- Read-only cluster interaction within authorized project permissions.

### Phase 6 — Unified Operations Interface

- Consistent command structure.
- Combined operational reports.
- Standardized error output.
- Optional JSON reporting.
- Documentation and usage examples.

---

## 12. Expected Engineering Impact

The toolkit is intended to reduce repetitive information gathering during DEV troubleshooting.

Expected benefits:

- Faster access to operational information.
- Less repetitive navigation across DevOps platforms.
- More consistent troubleshooting workflows.
- Reusable integration architecture.
- Reduced risk of accidental environment modification.
- A foundation for future internal developer tooling.

These are intended benefits; quantitative time savings have not yet been measured.

---

## 13. Conclusion

DevOps Toolkit demonstrates an incremental approach to building internal operational tooling.

Instead of introducing a large platform with broad infrastructure permissions, the project starts with a focused read-only integration and establishes reusable foundations for future development.

The GitLab implementation provides evidence of API connectivity, pagination, pipeline and job retrieval, HTTP resilience, automated testing, and initial log sanitization.

The next engineering priority is to strengthen security and reliability before expanding the toolkit to additional DevOps platforms.

**Project direction:** Build a secure, modular, read-only operations toolkit that helps engineers investigate DEV environment issues through a consistent interface.