# Integration Events

## 1. Purpose

Define the event contracts used to communicate between `llm-gateway` bounded contexts.

Integration events communicate business facts across context boundaries. They must not expose internal aggregate implementations or infrastructure types.

## 2. Design Principles

- The producing bounded context owns the meaning of an event.
- Events describe completed occurrences, not commands.
- Published contracts must be versioned.
- Events should contain only the information consumers need.
- Consumers must tolerate duplicate delivery.
- Events must not contain secrets or unnecessary sensitive inference content.
- Consumers should not depend on the producer's internal domain types.

## 3. Initial Integration Event Catalog

| Event | Producer | Candidate consumers |
|---|---|---|
| `InferenceRequestStarted` | Inference | Observability, Usage |
| `ProviderAttemptStarted` | Inference | Observability |
| `ProviderAttemptSucceeded` | Inference | Usage, Observability |
| `ProviderAttemptFailed` | Inference | Routing, Observability |
| `InferenceRequestCompleted` | Inference | Usage, Analytics |
| `InferenceRequestFailed` | Inference | Usage, Analytics |
| `RoutingPolicyUpdated` | Routing | Routing cache, Audit |
| `ProviderDisabled` | Provider Management | Routing |
| `ProviderHealthChanged` | Provider Management | Routing, Observability |
| `UsageRecorded` | Usage & Billing | Analytics |
| `CostCalculated` | Usage & Billing | Budget Management, Analytics |
| `BudgetExceeded` | Usage & Billing | Notifications, Inference admission workflow |

This is a candidate catalog. A context should publish an event only when another context has a real need for it.

## 4. Event Envelope

Every integration event should include:

| Field | Description |
|---|---|
| `event_id` | Globally unique event identifier |
| `event_type` | Stable event name |
| `event_version` | Schema version |
| `occurred_at` | Business occurrence timestamp |
| `producer` | Producing bounded context |
| `correlation_id` | Identifier connecting related operations |
| `causation_id` | Identifier of the triggering command or event, when available |
| `tenant_id` | Organization scope, when applicable |
| `payload` | Event-specific data |

Use a consistent identifier format and timestamp representation across event contracts.

## 5. Example Contract: ProviderAttemptFailed

Event type:

`inference.provider_attempt_failed`

Version: `1`

Example payload:

```json
{
  "logical_request_id": "req_123",
  "provider_attempt_id": "attempt_001",
  "provider_id": "provider_openai",
  "failure_category": "rate_limited",
  "retryable": true
}
```

The payload deliberately excludes:
- Provider API keys.
- Authorization headers.
- Raw provider error bodies.
- Full prompts and responses.
- Internal database records.

Consumers should use the stable provider and request identifiers to retrieve authorized details when necessary.

## 6. Example Contract: ProviderDisabled

Event type:

`provider_management.provider_disabled`

Version: `1`

Example payload:

```json
{
  "provider_id": "provider_openai",
  "reason_code": "administrator_disabled"
}
```

The Routing context can consume this event to refresh its provider eligibility view.

The event does not instruct Routing to change provider configuration. Provider Management remains the owner of that configuration.

## 7. Example Contract: UsageRecorded

Event type:

`usage.usage_recorded`

Version: `1`

Example payload:

```json
{
  "logical_request_id": "req_123",
  "provider_attempt_id": "attempt_002",
  "project_id": "project_123",
  "provider_id": "provider_anthropic",
  "model_id": "model_456",
  "input_tokens": 120,
  "output_tokens": 340,
  "usage_source": "provider_reported"
}
```

Usage ownership and token semantics must be documented. Distinguish provider-reported values from estimates.

## 8. Versioning Strategy

- Every event contract has an explicit version.
- Additive optional fields are preferred.
- Do not change the semantic meaning of an existing field.
- Incompatible changes require a new event version or a new event type.
- Consumers should have a documented compatibility policy.
- Retain old schema support for as long as old events may be replayed.

## 9. Ownership Rules

- Inference owns request and provider-attempt lifecycle events.
- Routing owns routing-policy and routing-decision events.
- Provider Management owns provider configuration and health events.
- Usage & Billing owns usage and cost events.
- Budget Management owns budget threshold and budget state events.
- Observability consumes telemetry; it does not become the owner of business facts.

## 10. Security and Privacy

- Never publish raw gateway or provider credentials.
- Avoid sending prompts and model responses through general-purpose event streams.
- Include tenant identifiers for tenant-scoped events.
- Enforce authorization at consumer access boundaries.
- Apply retention and access controls to event storage.
- Avoid exposing sensitive internal provider errors to unrelated consumers.

## 11. Initial Implementation Strategy

Begin with in-process event mapping inside the modular monolith.

Introduce a durable outbox for events that must survive process restarts and be delivered asynchronously.

A dedicated message broker is an infrastructure decision, not a domain requirement.
