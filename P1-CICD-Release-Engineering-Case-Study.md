# P1 --- CI/CD & Release Engineering

> **Case study type:** Previous professional experience\
> **Role:** DevOps Engineer\
> **Organization:** Confidential (previous role)\
> **Focus:** Building CI/CD and production release workflows from the
> ground up\
> **Status:** Experience-based case study; implementation details and
> evidence must be reviewed before publication.

------------------------------------------------------------------------

## 1. Executive Summary

As the first DevOps Engineer in the team, I established the CI/CD and
release-engineering foundation from the ground up. I designed and
implemented Jenkins-based workflows to build and publish Docker images,
deploy application releases, validate deployments, and manage production
traffic transitions.

The work covered the release lifecycle: source-code checkout,
environment preparation, container image builds, registry publishing,
manual production approval, deployment to an inactive release
environment, health validation, traffic switching, smoke testing, and
rollback handling.

The release approach used Docker and Docker Compose for application
runtime management, with host-level Nginx upstream configuration for
Blue-Green traffic routing. The toolchain also included Docker Buildx
for multi-architecture build workflows, HashiCorp Vault for CI/CD
credential integration, and Trivy for container image vulnerability
scanning.

This case study describes the engineering work and patterns I
implemented. It intentionally excludes confidential company names,
internal domains, IP addresses, credentials, repository names, and
production configuration.

## 2. Role and Ownership

I was responsible for establishing and implementing the DevOps release
workflow rather than simply operating a pre-existing pipeline.

My contributions included:

-   Designing the CI/CD workflow and its stages.
-   Building and maintaining Jenkins pipelines.
-   Defining Docker image build and publishing workflows.
-   Working through multi-architecture image build requirements with
    Docker Buildx.
-   Implementing Docker Compose-based application deployment.
-   Designing and implementing Blue-Green release workflows for
    supported applications.
-   Configuring Nginx upstream-based traffic switching.
-   Integrating Jenkins with HashiCorp Vault for secrets and credential
    retrieval.
-   Integrating Trivy image scanning into the build workflow.
-   Implementing deployment validation and rollback considerations.
-   Troubleshooting build, deployment, runtime, and release issues.

**Ownership statement:** The CI/CD and release-engineering foundation
described in this case study was designed and implemented by me. Where
an implementation detail varies by application or pipeline revision, the
published page must describe that variation accurately rather than
implying every application used an identical workflow.

## 3. Context and Engineering Goals

Production application releases involve more than starting a new
container. A repeatable process needs to handle source retrieval,
configuration, image creation, artifact publishing, approval,
deployment, readiness checks, traffic changes, and failure handling.

The engineering goals were to:

1.  Establish a repeatable CI/CD process instead of relying on ad-hoc
    deployment steps.
2.  Standardize Docker image build and publishing.
3.  Support the required target CPU architectures through
    multi-architecture build workflows.
4.  Introduce an explicit approval gate before production changes.
5.  Deploy a new version to an inactive Blue-Green slot before directing
    production traffic to it.
6.  Validate application health before and after traffic switching.
7.  Keep deployment credentials out of source code and ordinary pipeline
    configuration.
8.  Add image vulnerability scanning to the release workflow.
9.  Provide a practical path to abort or roll back an unsuccessful
    release.

These goals describe the intended engineering outcomes. Do not publish
numerical claims such as deployment-time reduction, availability
improvement, or failure-rate reduction unless supported by measured
data.

## 4. Technology Stack

  -----------------------------------------------------------------------
  Technology                          Purpose in the release workflow
  ----------------------------------- -----------------------------------
  Jenkins                             CI/CD orchestration and pipeline
                                      execution

  Docker                              Application containerization and
                                      image creation

  Docker Buildx                       Multi-platform image build workflow

  Docker Compose                      Application and supporting service
                                      lifecycle

  Container registry                  Storage and distribution of built
                                      images

  Nginx                               Reverse proxy and Blue-Green
                                      traffic routing

  HashiCorp Vault                     Centralized retrieval of CI/CD
                                      secrets and credentials

  Trivy                               Container image vulnerability
                                      scanning

  Linux                               Host operating system and
                                      deployment environment

  SSH                                 Remote deployment access
  -----------------------------------------------------------------------

Only list a tool on the public page if it was actually used in the
implementation being described. Keep the tool list aligned with the
evidence and code examples included in the repository.

## 5. CI/CD Workflow

### 5.1 High-level pipeline

The release workflow can be represented as:

``` mermaid
flowchart TD
    A[Source Code Repository] --> B[Jenkins Pipeline]
    B --> C[Checkout Source]
    C --> D[Prepare Environment and Configuration]
    D --> E[Build Docker Image]
    E --> F[Trivy Image Scan]
    F --> G[Push Image to Registry]
    G --> H{Production Approval}
    H -->|Approved| I[Deploy Inactive Release Slot]
    H -->|Rejected| X[Stop Release]
    I --> J[Health Check]
    J --> K{Validation Passed?}
    K -->|No| L[Abort or Recovery Procedure]
    K -->|Yes| M[Switch Nginx Upstream]
    M --> N[Post-switch Smoke Test]
    N --> O[Production Traffic]
```

This is a conceptual representation of the workflow. The actual
Jenkinsfile is the source of truth for exact stage order, conditions,
retry behavior, and failure handling. In particular, do not imply that a
stage is automated if it was performed manually.

### 5.2 Pipeline stages

  -----------------------------------------------------------------------
  Stage                               Responsibility
  ----------------------------------- -----------------------------------
  Checkout                            Retrieve the application source
                                      from its repository.

  Environment preparation             Prepare the environment-specific
                                      configuration required by the build
                                      or deployment.

  Docker build                        Build the application image using
                                      the relevant Dockerfile and build
                                      configuration.

  Image scan                          Run Trivy against the image
                                      according to the configured
                                      vulnerability policy.

  Registry push                       Publish the resulting image with an
                                      identifiable tag.

  Manual approval                     Pause the production release until
                                      an authorized person approves it.

  Deployment                          Deploy the new version to the
                                      inactive Blue-Green environment.

  Pre-switch validation               Check that the new application
                                      instance is healthy before
                                      switching traffic.

  Traffic switch                      Update the Nginx upstream or the
                                      relevant routing configuration to
                                      direct traffic to the new slot.

  Post-switch validation              Run smoke tests against the
                                      production-facing application.

  Recovery                            Abort or execute the documented
                                      rollback procedure when validation
                                      fails.
  -----------------------------------------------------------------------

### 5.3 Build and artifact handling

The pipeline builds Docker images and publishes them to a container
registry. Image tags should make the release identifiable and traceable
to its source revision or release sequence.

For public examples:

-   Use a fictitious image name such as `example-org/sample-app`.
-   Use placeholder tags such as `release-001`.
-   Never publish private registry credentials, access tokens, or
    internal image names.
-   Do not claim immutable tagging or automatic commit-SHA tagging
    unless the actual pipeline implements it.

## 6. Multi-Architecture Docker Builds

I worked with Docker Buildx to support multi-architecture image builds,
including AMD64 and ARM64 targets.

Multi-architecture builds require attention to the architecture of the
build environment, target platforms, base images, dependencies, and any
native binaries included in the resulting image.

### Engineering considerations

-   Specify target platforms explicitly when using Buildx.
-   Verify that base images publish the required architectures.
-   Check architecture-specific dependencies and native extensions.
-   Understand the difference between the Jenkins agent architecture and
    the target image architecture.
-   Validate that the published image manifest includes the intended
    platforms.
-   Test the image on an appropriate runtime architecture where
    possible.

### Example command

The following is a generic illustrative command, not a copy of a
production command:

``` bash
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  --tag example-org/sample-app:release-001 \
  --push \
  .
```

### Challenge: build and target architecture differences

One practical challenge in multi-architecture workflows is building for
a target platform that differs from the architecture of the CI runner.
Buildx configuration, emulation support, base image availability, and
native dependencies can affect the result.

The public case study should include a sanitized example of the actual
issue encountered and the verified resolution. Do not state that a
particular emulation or builder configuration was used unless confirmed
from the implementation.

## 7. Blue-Green Deployment

### 7.1 Release model

I implemented a Blue-Green deployment approach for supported production
applications using Docker Compose and host-level Nginx routing.

The two application slots are maintained separately:

-   **Blue:** One application release slot.
-   **Green:** The alternate application release slot.

At a given time, Nginx routes production requests to the active slot.
The next version is deployed to the inactive slot and validated before
traffic is switched.

### 7.2 Conceptual architecture

``` mermaid
flowchart TB
    U[Users] --> N[Nginx Reverse Proxy]
    N --> R{Active Upstream}
    R --> B[Blue Application Slot]
    R --> G[Green Application Slot]
    B --> BD[Blue Containers and Services]
    G --> GD[Green Containers and Services]
```

The diagram is conceptual. Actual routing, ports, service names, health
checks, and worker topology can differ between applications. Replace the
generic labels with sanitized examples only after checking the real
configuration.

### 7.3 Release sequence

1.  Identify the currently active slot.
2.  Build and publish the new application image.
3.  Deploy the new image to the inactive slot using the relevant Compose
    services.
4.  Check container state and application health.
5.  Investigate and resolve validation failures before proceeding.
6.  Update the Nginx upstream or routing configuration to point to the
    new slot.
7.  Apply the routing change using the actual reload procedure.
8.  Run post-switch smoke tests.
9.  Keep the previous slot available for the recovery window, where
    supported by the application workflow.

### 7.4 Rollback considerations

If the new release fails validation, traffic should not be switched to
it. If a failure is detected after switching, the recovery procedure may
route traffic back to the previously active slot, provided that slot
remains healthy and compatible with the current application state.

Rollback is not automatically safe for every type of change. Database
migrations, irreversible data transformations, queue processing, and
external side effects require separate planning. Do not claim that all
application changes can be rolled back simply by switching Nginx
upstreams.

### 7.5 Application and worker considerations

Some applications include queue workers or other background services in
addition to web containers. These components need to be considered
during a release so that the application and its workers run compatible
versions.

The implementation details may differ by application. Document the
actual worker lifecycle, process manager, and release behavior only
where verified.

## 8. Secrets Management

Jenkins was integrated with HashiCorp Vault to retrieve credentials
needed by CI/CD workflows.

The objective was to avoid placing sensitive values directly in source
code or hardcoding them in pipeline definitions.

The credential integration covered items such as:

-   SSH credentials used for remote deployment.
-   Container registry credentials used for image publishing.

### Security practices for the public example

-   Use placeholders for all secret values.
-   Never include Vault tokens, secret paths that reveal internal
    naming, private keys, or real credential IDs.
-   Do not expose Jenkins credential values in console output.
-   Avoid passing secrets as Docker build arguments unless there is a
    specifically reviewed and safe mechanism.
-   Do not include internal Vault URLs or network addresses.

The public page should describe the integration at a high level and show
only a sanitized example if it is useful.

## 9. Container Image Security Scanning

Trivy was integrated into the image workflow to identify known
vulnerabilities in container images.

The case study may explain:

-   At which point scanning takes place.
-   Which image is scanned.
-   Which vulnerability severities are considered.
-   How the pipeline behaves when findings are detected.

**Important policy detail:** The actual pipeline policy must be
described accurately. If HIGH and CRITICAL findings were reported but
did not fail the pipeline, say that the findings were surfaced while the
pipeline was configured to continue. Do not describe this as an enforced
security gate.

Do not publish claims that images were vulnerability-free. A scan only
reports findings detectable by the scanner and its available
vulnerability database at the time of the scan.

## 10. Validation and Recovery

Deployment validation is an important part of the release process.

Validation can include:

-   Container state checks.
-   Application health endpoint checks.
-   Verification that the expected release is running.
-   Nginx routing verification.
-   Post-switch smoke tests.
-   Review of application and service logs.

The exact checks must match the actual implementation. If a check was
manual, label it as manual rather than automated.

Recovery planning should identify:

-   The failure point.
-   Whether production traffic has already switched.
-   Whether the previous slot is still healthy.
-   Whether a routing reversal is safe.
-   Whether database or background-job changes require additional
    recovery steps.

## 11. Engineering Challenges and Lessons

This section should focus on problems I actually encountered while
building and operating the workflows.

Potential topics based on the work:

### Multi-architecture build compatibility

Handling differences between the CI runner architecture and the target
image platforms required attention to Buildx configuration, base image
support, and architecture-specific dependencies.

### Production release safety

A successful image build does not guarantee a successful production
release. Deployment readiness, health validation, traffic switching, and
post-release verification all need to be considered.

### Credential handling

Deployment automation requires access to sensitive credentials.
Integrating Vault with Jenkins helped centralize credential retrieval
and reduce the need to embed secrets in pipeline code.

### Application and worker coordination

Applications with queue workers or other background processes require
release coordination beyond the web container alone.

### Operational consistency

Building a repeatable pipeline requires handling differences between
applications while keeping the overall release process understandable
and maintainable.

Replace or expand these topics with specific sanitized incidents, root
causes, decisions, and resolutions that can be substantiated.

## 12. Results and Impact

The work established a CI/CD and release-engineering foundation for
supported production applications.

Verified qualitative outcomes that can be described:

-   A Jenkins-based workflow was established for application build and
    deployment.
-   Docker image build and registry publishing became part of the
    release process.
-   Production releases incorporated a manual approval step.
-   Blue-Green deployment was implemented for multiple supported
    applications.
-   Nginx upstream routing was used to switch production traffic between
    release slots.
-   Deployment health checks and smoke tests were incorporated into the
    release workflow.
-   Vault was integrated for CI/CD credential retrieval.
-   Trivy was incorporated into the container image workflow.

Do not add unsupported numerical claims. If reliable measurements become
available, add them with the measurement period, baseline, and method.

## 13. Evidence to Include

The strongest version of this case study should include sanitized
evidence created from the actual implementation.

  -----------------------------------------------------------------------
  Evidence                What it demonstrates    Publication guidance
  ----------------------- ----------------------- -----------------------
  Jenkins pipeline        Pipeline stages and     Hide job names, URLs,
  screenshot              execution flow          usernames, and build
                                                  parameters that reveal
                                                  internal data.

  Sanitized Jenkinsfile   Pipeline structure and  Remove credentials,
  excerpt                 implementation          internal paths,
                                                  repository names, and
                                                  proprietary logic.

  Buildx terminal output  Target platform build   Remove registry names,
                          process                 hostnames, and account
                                                  identifiers.

  Docker Compose excerpt  Separate Blue and Green Replace real service
                          services                names, ports, paths,
                                                  and image names where
                                                  necessary.

  Nginx upstream excerpt  Traffic routing between Use example domains and
                          release slots           ports; remove internal
                                                  network details.

  Health-check evidence   New release validation  Use synthetic output or
                                                  sanitized screenshots.

  Vault integration       Credential retrieval    Never show secret
  example                 pattern                 values, tokens, or
                                                  sensitive Vault paths.

  Trivy output            Image scan integration  Remove private image
                          and policy              references and internal
                                                  metadata.
  -----------------------------------------------------------------------

If real screenshots cannot be safely sanitized, recreate the evidence
using a separate demonstration environment and label it as a
demonstration.

## 14. Confidentiality and Public Disclosure

This case study is based on professional experience in a previous role.
It must not disclose confidential company information.

Before publication, verify that the page and every attached artifact do
not contain:

-   Employer or customer names where disclosure is not authorized.
-   Internal domains, IP addresses, DNS records, or network topology.
-   Private repository names or source code.
-   Credentials, tokens, private keys, or secret values.
-   Internal server names, usernames, or account identifiers.
-   Production screenshots containing customer, employee, or business
    data.
-   Proprietary configuration or operational procedures that should
    remain private.

Use generic names such as `example-org`, `sample-app`,
`app.example.com`, and documentation-only IP ranges. Sanitization must
preserve technical meaning without exposing real infrastructure details.

## 15. Suggested Public Page Layout

The portfolio page can present this case study in the following order:

1.  **Hero:** Title, short summary, role, and technology tags.
2.  **Overview:** Context, responsibility, and engineering goals.
3.  **Architecture:** High-level CI/CD diagram.
4.  **Pipeline:** Jenkins stages and sanitized evidence.
5.  **Multi-Architecture Builds:** Buildx explanation and example.
6.  **Blue-Green Deployment:** Architecture, release sequence, and
    traffic switching.
7.  **Security:** Vault integration and Trivy scanning.
8.  **Validation and Recovery:** Health checks, smoke tests, and
    rollback considerations.
9.  **Challenges and Lessons:** Specific engineering problems and
    resolutions.
10. **Results:** Qualitative outcomes supported by evidence.
11. **Confidentiality Note:** Clarification that sensitive production
    details have been sanitized.

The page should be written as a first-person engineering case study.
Keep the narrative technical, concise, and evidence-driven. Avoid
generic marketing language and unsupported claims.

------------------------------------------------------------------------

## 16. Content Accuracy Checklist

Before publishing, verify each item against the actual implementation:

-   [ ] Jenkins pipeline stages match the real Jenkinsfile.
-   [ ] Buildx target platforms match the platforms actually built.
-   [ ] The role of Docker Compose is described accurately.
-   [ ] The Blue-Green deployment sequence matches the real release
    process.
-   [ ] Nginx switching and reload behavior are correct.
-   [ ] Rollback behavior is described only to the extent implemented
    and tested.
-   [ ] Application health checks and smoke tests are distinguished.
-   [ ] Worker deployment behavior is accurate for each relevant
    application.
-   [ ] Vault integration is described without exposing secret paths or
    values.
-   [ ] Trivy severity policy and pipeline exit behavior are accurate.
-   [ ] Every screenshot and configuration excerpt has been sanitized.
-   [ ] No confidential employer, customer, infrastructure, or
    application information remains.
-   [ ] No unsupported performance, availability, or security metrics
    are claimed.

## 17. Notes for the Portfolio Implementer

Use this Markdown document as the content source for the P1 case-study
page.

The page should be responsive and consistent with the existing portfolio
design system. Preserve the existing visual language, typography,
spacing, navigation, and light/dark theme behavior.

Do not invent screenshots, metrics, customer names, infrastructure
details, or implementation claims. If evidence is not available, use a
clearly labeled conceptual diagram or omit the evidence block.

The page should make the central contribution clear: I established the
CI/CD and release-engineering foundation from the ground up, then
implemented and operated the workflows for supported production
applications.
