# P2 --- Monitoring & Observability Engineering

> **Case study type:** Previous professional experience\
> **Role:** DevOps Engineer\
> **Organization:** Confidential (previous role)\
> **Focus:** Establishing production monitoring, centralized logging,
> dashboards, and alerting from the ground up\
> **Status:** Experience-based case study; implementation details and
> evidence must be reviewed before publication.

------------------------------------------------------------------------

## 1. Executive Summary

As part of establishing the DevOps foundation, I designed and
implemented monitoring and observability capabilities for production
infrastructure and applications.

The work focused on collecting infrastructure metrics, visualizing
operational signals, centralizing application and web-server logs, and
configuring alerts for conditions that required investigation. The
monitoring stack included Prometheus, Grafana, Node Exporter,
Alertmanager, and Blackbox Exporter. Centralized logging used Grafana
Loki with Grafana Alloy as the log collector.

The monitoring environment covered seven production virtual machines,
with visibility into CPU, memory, disk, network, inode utilization, host
availability, and SSL certificate expiry. Logging integrations covered
multiple application environments and services, with
application-specific collection configurations.

The objective was to make operational conditions easier to observe and
investigate, rather than relying only on manual server checks or
isolated log files.

This case study describes the engineering work and operational patterns
I implemented. It excludes confidential company names, internal domains,
IP addresses, credentials, log contents, and production configuration.

## 2. Role and Ownership

I established and implemented monitoring and centralized logging
capabilities as part of the DevOps foundation.

My contributions included:

-   Setting up Prometheus-based infrastructure metrics collection.
-   Deploying and configuring Node Exporter on production virtual
    machines.
-   Building Grafana dashboards for infrastructure visibility.
-   Configuring Alertmanager notification workflows.
-   Creating alerting for CPU, memory, host availability, and inode
    utilization.
-   Using Blackbox Exporter for endpoint and SSL certificate monitoring.
-   Establishing centralized log collection with Grafana Alloy and
    Grafana Loki.
-   Migrating log collection configurations from Promtail to Grafana
    Alloy.
-   Configuring application and Nginx log collection.
-   Organizing log streams with labels such as environment and team.
-   Troubleshooting metrics collection, log ingestion, and observability
    issues.

**Ownership statement:** The monitoring and logging foundation described
here was built and configured by me. The public page must distinguish
components I implemented directly from existing application
instrumentation or infrastructure dependencies.

## 3. Context and Engineering Goals

Production systems need reliable operational visibility to help
engineers understand whether infrastructure and applications are
functioning as expected.

Without centralized metrics, dashboards, logs, and alerts, investigation
can require checking multiple servers and log sources manually.
Important conditions may also go unnoticed until users report an issue.

The engineering goals were to:

1.  Establish consistent infrastructure metrics collection across
    production virtual machines.
2.  Provide dashboards for operational visibility.
3.  Detect selected resource and availability conditions through
    alerting.
4.  Monitor endpoint availability and SSL certificate expiry.
5.  Centralize application and Nginx logs.
6.  Make logs easier to filter by environment and service context.
7.  Standardize log collection using Grafana Alloy.
8.  Support production troubleshooting with metrics and logs as
    complementary signals.

These are qualitative goals. Do not publish numerical claims about
incident reduction, mean time to resolution, uptime improvement, or
alert accuracy unless supported by measured data.

## 4. Technology Stack

  Technology          Purpose
  ------------------- --------------------------------------------
  Prometheus          Metrics collection and time-series storage
  Grafana             Dashboards and operational visualization
  Node Exporter       Linux host metrics
  Alertmanager        Alert routing and notifications
  Blackbox Exporter   Endpoint probing and SSL-related checks
  Grafana Loki        Centralized log storage and querying
  Grafana Alloy       Log collection and forwarding
  Linux               Production host environment

Only list technologies that were actually used in the implementation
being documented. Do not imply that every application exposed custom
application metrics if the monitoring was primarily host-level.

## 5. Monitoring Architecture

### 5.1 High-level metrics architecture

``` mermaid
flowchart TB
    subgraph Hosts["Production Virtual Machines"]
        H1["Linux Host 1"]
        H2["Linux Host 2"]
        HN["Linux Host N"]
        H1 --- E1["Node Exporter"]
        H2 --- E2["Node Exporter"]
        HN --- EN["Node Exporter"]
    end

    E1 --> P["Prometheus"]
    E2 --> P
    EN --> P

    B["Blackbox Exporter"] --> P
    P --> G["Grafana Dashboards"]
    P --> A["Alertmanager"]
    A --> N["Email Notifications"]
```

This is a conceptual representation. Replace generic host counts or
exporters with exact deployment details only after checking the real
configuration.

### 5.2 Infrastructure coverage

The monitoring environment covered seven production virtual machines.

The collected host-level signals included:

  -----------------------------------------------------------------------
  Signal                              Operational purpose
  ----------------------------------- -----------------------------------
  CPU utilization                     Identify sustained or unusual
                                      processor usage

  Memory utilization                  Observe memory pressure and
                                      resource consumption

  Disk utilization                    Identify storage capacity concerns

  Network metrics                     Observe host network activity

  Inode utilization                   Detect filesystem inode exhaustion
                                      risk

  Host availability                   Identify unreachable or unavailable
                                      monitored hosts

  SSL certificate expiry              Identify certificates approaching
                                      expiration
  -----------------------------------------------------------------------

The public page should not expose actual server names, addresses,
instance identifiers, or infrastructure topology.

### 5.3 Grafana dashboards

Grafana dashboards provided a centralized view of infrastructure
metrics.

Dashboard topics included:

-   CPU utilization by host.
-   Memory utilization by host.
-   Disk usage and capacity.
-   Network traffic.
-   Inode utilization.
-   Host availability.
-   Endpoint and certificate monitoring signals.

Use sanitized screenshots or recreate dashboards with synthetic data.
Clearly label synthetic dashboard data as illustrative rather than
production measurements.

## 6. Alerting and Notifications

Alertmanager was used to handle notifications for selected
infrastructure conditions.

Alert conditions previously configured included:

-   CPU utilization reaching a configured threshold.
-   Memory utilization reaching a configured threshold.
-   Monitored host becoming unavailable.
-   Inode utilization exceeding 80%.

Email was used as a notification channel.

### Alert lifecycle

``` mermaid
flowchart TD
    M["Prometheus Metrics"] --> R["Alert Rules"]
    R --> C{"Condition Met?"}
    C -->|No| M
    C -->|Yes| A["Alertmanager"]
    A --> G["Grouping and Routing"]
    G --> E["Email Notification"]
    E --> I["Engineer Investigation"]
```

The diagram is conceptual. Document actual evaluation intervals, pending
durations, grouping, inhibition, repeat intervals, and routing only if
verified from the configuration.

### Operational considerations

An alert is a signal for investigation, not proof of an application
incident. Resource thresholds should be interpreted alongside workload
behavior, service health, and other available telemetry.

Do not claim that every alert was actionable or that alerting eliminated
incidents.

## 7. Endpoint and SSL Monitoring

Blackbox Exporter was used for probing endpoints and monitoring SSL
certificate expiry.

The goal was to provide visibility into external or application-facing
endpoint availability and certificate lifecycle conditions.

Potential signals include:

-   Probe success or failure.
-   Endpoint response behavior.
-   Certificate expiration timestamp or remaining validity.

Only describe probe modules, protocols, endpoints, and alert thresholds
that were actually configured. Do not expose real production domains or
certificate details.

## 8. Centralized Logging

### 8.1 Logging architecture

I implemented centralized log collection using Grafana Alloy and Grafana
Loki.

Grafana Alloy collected selected application and Nginx logs and
forwarded them to Loki. Grafana was used to query and investigate the
resulting log streams.

``` mermaid
flowchart LR
    subgraph Sources["Application and Host Log Sources"]
        A["Application Logs"]
        N["Nginx Logs"]
        S["Other Configured Log Sources"]
    end

    A --> L["Grafana Alloy"]
    N --> L
    S --> L
    L --> K["Grafana Loki"]
    K --> G["Grafana Explore / Dashboards"]
    G --> T["Production Investigation"]
```

This is a conceptual representation. Actual collection paths, parsing
stages, relabeling, tenant configuration, and transport settings should
be documented only after review of sanitized configuration.

### 8.2 Promtail to Grafana Alloy migration

The log collection setup was migrated from Promtail to Grafana Alloy.

The migration involved adapting log collection configuration to Alloy's
component-based configuration model and verifying that selected log
sources continued to reach Loki.

The public case study should explain the migration at the level
supported by the actual configuration. Do not claim zero downtime or
lossless migration unless verified.

### 8.3 Log sources and application coverage

The logging work included application-specific collection for systems
such as:

-   WMS.
-   OMS.
-   TMS.
-   FMS.
-   VMS.

Some configurations collected both application and Nginx logs. Coverage
and source types differed by application.

Use generic names such as `application-a`, `application-b`, and
`sample-service` in public diagrams and examples. Do not publish
internal application names if they are confidential.

### 8.4 Log labels

Log streams used labels to provide searchable context. Examples
included:

``` text
env=production
team=IT Development
```

These values should only be shown publicly if approved for disclosure.
Otherwise, use generic labels:

``` text
environment=production
service=sample-service
```

Avoid high-cardinality labels such as request IDs, user IDs, raw URLs
with dynamic values, or other per-event identifiers unless there is a
specific and reviewed reason.

### 8.5 Private Loki endpoint

Some log shippers forwarded data to a private Loki endpoint. The actual
endpoint and network address must never be included in the public case
study.

Describe this as private internal log ingestion, without publishing
private IPs, DNS records, ports, or network topology.

## 9. Metrics and Logs as Complementary Signals

Metrics and logs serve different but complementary investigation needs.

  -----------------------------------------------------------------------
  Signal                              Helps answer
  ----------------------------------- -----------------------------------
  Metrics                             When did resource usage or
                                      availability change?

  Alerts                              Which configured condition needs
                                      attention?

  Logs                                What events or errors were recorded
                                      by the application or service?

  Dashboards                          How did operational signals behave
                                      over a selected period?
  -----------------------------------------------------------------------

A practical investigation may begin with a host or endpoint alert, use
Grafana dashboards to inspect the surrounding time window, and then
query relevant application or Nginx logs in Loki.

This describes an investigation approach. Do not claim automatic trace
correlation or distributed tracing unless it was implemented.

## 10. Engineering Challenges and Lessons

The public case study should use specific, verifiable examples from the
actual work. Relevant themes include:

### Consistent host monitoring

Monitoring multiple production virtual machines requires consistent
exporter configuration, target discovery, labels, and dashboard
conventions.

### Alert quality

Threshold-based alerts need sensible conditions and context. An alert
should help prioritize investigation without treating every resource
spike as a service outage.

### Log collection migration

Moving from Promtail to Grafana Alloy requires adapting collection
configuration and verifying that the expected log streams continue to
arrive in Loki.

### Application-specific log sources

Different applications may write logs to different paths or formats.
Collection rules need to account for the actual application and Nginx
log locations.

### Label design

Labels should provide useful filtering dimensions without introducing
unnecessary cardinality or exposing sensitive values.

### Troubleshooting telemetry pipelines

Observability systems also need operational troubleshooting: checking
exporter availability, Prometheus targets, Alloy collection status, Loki
ingestion, and query behavior.

Replace or expand these topics with specific sanitized incidents, root
causes, decisions, and resolutions that can be substantiated.

## 11. Results and Impact

The work established a centralized monitoring and logging foundation for
production operations.

Verified qualitative outcomes that can be described:

-   Infrastructure metrics were collected across seven production
    virtual machines.
-   Grafana dashboards provided centralized infrastructure visibility.
-   Alertmanager delivered email notifications for selected CPU, memory,
    host availability, and inode conditions.
-   Blackbox Exporter provided endpoint and SSL expiry monitoring
    signals.
-   Grafana Alloy and Loki centralized selected application and Nginx
    logs.
-   Log collection configurations were migrated from Promtail to Grafana
    Alloy.
-   Environment and team labels supported log filtering.
-   Metrics and logs provided complementary information for production
    investigation.

Do not add unsupported numerical claims about MTTR, incident reduction,
uptime, alert precision, or troubleshooting speed.

## 12. Evidence to Include

The case study should include sanitized evidence from the actual
implementation.

  -----------------------------------------------------------------------
  Evidence                What it demonstrates    Publication guidance
  ----------------------- ----------------------- -----------------------
  Grafana infrastructure  Host-level metrics and  Replace hostnames and
  dashboard               dashboard organization  use synthetic data if
                                                  needed.

  Prometheus targets view Exporter and target     Hide internal IPs, DNS
                          collection status       names, and labels.

  Alert rules excerpt     Configured alert        Remove internal labels
                          conditions              and sensitive routing
                                                  details.

  Alertmanager            Email notification      Use a recreated email
  notification example    workflow                with fictional data.

  Blackbox dashboard or   Endpoint and SSL        Use example domains and
  metrics                 monitoring              synthetic certificate
                                                  data.

  Alloy configuration     Log collection and      Remove private
  excerpt                 forwarding pattern      endpoints, file paths,
                                                  and sensitive labels.

  Loki query example      Centralized log         Use synthetic log lines
                          investigation           without customer or
                                                  user data.

  Promtail-to-Alloy       Configuration migration Exclude internal source
  migration excerpt                               paths and endpoints.
  -----------------------------------------------------------------------

If real screenshots cannot be safely sanitized, recreate the evidence in
a separate demonstration environment and label it as a demonstration.

## 13. Confidentiality and Public Disclosure

This case study is based on professional experience in a previous role.
It must not disclose confidential company information.

Before publication, verify that the page and every attached artifact do
not contain:

-   Employer or customer names where disclosure is not authorized.
-   Internal domains, IP addresses, DNS records, or network topology.
-   Private Loki endpoints or monitoring target addresses.
-   Credentials, tokens, API keys, or secret values.
-   Server names, instance identifiers, usernames, or account
    identifiers.
-   Application logs containing personal, customer, employee, or
    business data.
-   Internal alert destinations, email addresses, or operational
    escalation details.
-   Proprietary configuration or procedures that should remain private.

Use generic service names, example domains, and synthetic data.
Sanitization must preserve technical meaning without exposing real
infrastructure details.

## 14. Suggested Public Page Layout

The portfolio page can present this case study in the following order:

1.  **Hero:** Title, summary, role, and technology tags.
2.  **Overview:** Context, responsibility, and engineering goals.
3.  **Architecture:** Metrics and logging architecture diagrams.
4.  **Infrastructure Monitoring:** Seven-VM coverage and collected
    signals.
5.  **Dashboards:** Sanitized Grafana dashboard evidence.
6.  **Alerting:** Prometheus rules, Alertmanager, and email
    notifications.
7.  **Endpoint and SSL Monitoring:** Blackbox Exporter.
8.  **Centralized Logging:** Alloy, Loki, application logs, and Nginx
    logs.
9.  **Promtail Migration:** Migration approach and lessons.
10. **Investigation Workflow:** How metrics, alerts, and logs complement
    each other.
11. **Challenges and Results:** Verifiable engineering lessons and
    qualitative outcomes.
12. **Confidentiality Note:** Clarification that sensitive production
    details have been sanitized.

The page should be written as a first-person engineering case study.
Keep the narrative technical, concise, and evidence-driven. Avoid
generic marketing language and unsupported claims.

------------------------------------------------------------------------

## 15. Content Accuracy Checklist

Before publishing, verify each item against the actual implementation:

-   [ ] The number of monitored production VMs is accurate.
-   [ ] Exporter deployment and Prometheus target configuration are
    described correctly.
-   [ ] Dashboard panels represent metrics that were actually collected.
-   [ ] Alert thresholds, evaluation behavior, and notification routes
    match the configuration.
-   [ ] The inode alert threshold is accurately represented as greater
    than 80%.
-   [ ] Blackbox modules and SSL expiry behavior match the actual setup.
-   [ ] Alloy collection paths and processing stages match the sanitized
    configuration.
-   [ ] Loki endpoint and transport details are not exposed.
-   [ ] Application and Nginx log coverage is accurate per application.
-   [ ] Promtail-to-Alloy migration claims are supported by actual work.
-   [ ] Labels are sanitized and do not expose confidential information.
-   [ ] No trace correlation or application metrics are claimed unless
    implemented.
-   [ ] Screenshots and sample log lines contain no sensitive data.
-   [ ] No unsupported performance, availability, or incident-reduction
    metrics are claimed.

## 16. Notes for the Portfolio Implementer

Use this Markdown document as the content source for the P2 case-study
page.

The page should be responsive and consistent with the existing portfolio
design system. Preserve the existing visual language, typography,
spacing, navigation, and light/dark theme behavior.

Create custom technical illustrations for: - Infrastructure metrics
collection architecture. - Alerting and notification flow. - Centralized
logging architecture. - Promtail-to-Alloy migration concept. -
Metrics-and-logs investigation workflow.

Prefer SVG diagrams or Mermaid rendered as SVG. Diagrams must be
technically accurate, responsive, and readable in both light and dark
themes.

Do not create fake Grafana screenshots or claim synthetic visualizations
are actual production evidence. Clearly label conceptual diagrams and
synthetic examples. Do not invent metrics, screenshots, hostnames,
endpoints, or implementation details.

The page should make the central contribution clear: I established
production monitoring and centralized logging capabilities from the
ground up, providing infrastructure metrics, dashboards, alerts, and
searchable application logs to support operational investigation.
