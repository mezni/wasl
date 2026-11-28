# Event Delivery and Transactional Outbox

## 1. Purpose

Define how `llm-gateway` persists, publishes, consumes, retries, and deduplicates integration events.

The primary reliability objective is to prevent committed business changes from losing their corresponding integration events.

## 2. The Dual-Write Problem

Consider an inference attempt that fails.

The system needs to:
1. Persist the failed attempt.
2. Publish an event so Routing and Observability can react.

Without a transactional outbox, these operations can fail independently.

| Database write | Event publish | Result |
|---|---|---|
| Success | Success | Consistent |
| Success | Failure | Event is missing |
| Failure | Success | Event describes uncommitted state |
| Failure | Failure | No committed change |

## 3. Transactional Outbox

Write the aggregate change and its outbox record in the same database transaction.

```text
BEGIN TRANSACTION

1. Update ProviderAttempt.
2. Insert integration event into outbox.

COMMIT
```

A background publisher reads pending outbox records and publishes them.

The outbox is a reliability mechanism, not a replacement for domain events.

## 4. Outbox Record

Suggested fields:

| Field | Purpose |
|---|---|
| `id` | Unique outbox record ID |
| `event_id` | Stable integration event ID |
| `event_type` | Event name |
| `event_version` | Contract version |
| `producer` | Producing context |
| `payload` | Serialized integration event |
| `occurred_at` | Business occurrence time |
| `created_at` | Outbox insertion time |
| `published_at` | Successful publication time |
| `attempt_count` | Number of publishing attempts |
| `next_attempt_at` | Earliest retry time |
| `last_error_code` | Sanitized failure category |

Do not store raw secrets or unnecessary sensitive inference content in the outbox.

## 5. Publisher Workflow

1. Find unpublished records eligible for delivery.
2. Claim a bounded batch safely.
3. Publish each event.
4. Wait for the transport's required acknowledgment.
5. Mark acknowledged records as published.
6. On failure, increment the attempt count and schedule a retry.
7. Alert on events that remain pending for too long.
8. Retain or archive published records according to the retention policy.

The publisher must handle multiple workers safely. Use database locking or an explicit lease/claim strategy so workers do not continuously process the same records.

## 6. Delivery Guarantee

The initial design assumes at-least-once delivery.

This means:
- An event may be delivered more than once.
- Consumers must be idempotent.
- A publisher may retry after uncertain delivery outcomes.
- Exactly-once effects must not be assumed across a database and an external broker.

## 7. Consumer Inbox and Idempotency

Suggested inbox fields:

| Field | Purpose |
|---|---|
| `event_id` | Incoming event identifier |
| `consumer_name` | Consumer identity |
| `received_at` | First receipt time |
| `processed_at` | Successful processing time |
| `status` | Processing state |

Use a unique constraint on `(event_id, consumer_name)`.

For a consumer whose effect is a database update, record the deduplication marker and update the consumer's data in the same transaction.

For external side effects, use downstream idempotency support or a separate durable workflow.

## 8. Retry and Poison Events

Use bounded retries with backoff and jitter.

Classify failures:
- Transient transport failure.
- Consumer temporarily unavailable.
- Invalid payload.
- Unsupported event version.
- Permanent business rejection.

Do not retry permanent failures indefinitely.

Move repeatedly failing events to a dead-letter or quarantine workflow with:
- Event identity.
- Failure category.
- Attempt history.
- Timestamp.
- Safe diagnostic details.
- An operator-controlled replay procedure.

Replay must preserve the original `event_id` if it represents the same business occurrence. Consumers should remain idempotent.

## 9. Event Ordering

Do not assume global event ordering.

Where ordering matters:
- Include aggregate identity and aggregate version.
- Partition by aggregate identity where supported by the transport.
- Reject or defer stale versions when appropriate.
- Design consumers to tolerate delayed events.

For example, a consumer receiving provider configuration version 8 should not overwrite its current version 9 with stale version 7.

## 10. Observability

Monitor:
- Number of pending outbox records.
- Age of the oldest pending record.
- Publish success and failure rates.
- Retry counts.
- Dead-letter event counts.
- Consumer processing latency.
- Duplicate event counts.
- Event lag by consumer.

Alert on sustained publishing failures and excessive outbox age.

## 11. Initial Architecture Decision

Start with:
- PostgreSQL-backed outbox.
- Background publisher.
- In-process integration event dispatch where suitable.
- Idempotent consumers.
- No dedicated broker until justified by throughput, isolation, or operational needs.

A broker can be introduced later without changing the domain event model if the event contracts and application ports are designed properly.

## 12. Important Consistency Exception: Budget Enforcement

A `BudgetExceeded` event is useful for notifications, analytics, and asynchronous reporting.

It must not be the only mechanism preventing additional spending when hard budget enforcement is required.

Hard budget enforcement needs a synchronous admission, reservation, or quota decision using sufficiently current state. An asynchronously delivered event may arrive too late to prevent additional requests.

## 13. Future Decisions

The following are intentionally deferred:

- Broker selection.
- Outbox polling versus change-data capture.
- Event serialization format.
- Partitioning strategy.
- Event retention duration.
- Dead-letter replay tooling.
- Schema registry.
- Multi-region event delivery.

These choices belong in infrastructure and deployment design.
