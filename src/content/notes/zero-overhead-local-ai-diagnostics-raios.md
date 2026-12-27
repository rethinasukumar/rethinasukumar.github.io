---
title: "Zero-Overhead Local AI Diagnostics in RAIOS (AIOps Without Cluster Bloat)"
description: "How RAIOS integrates Docker Desktop's native Model Runner to power automated Kubernetes and workload diagnostics (raios ai / raios diagnose) with 0 MiB of RAM consumed inside the cluster."
pubDate: 2026-12-27
tags: ["AI Systems", "AIOps", "RAIOS", "Kubernetes", "Local LLM"]
readingTime: "4 min read"
---

When teams talk about **AI Systems Engineering** for infrastructure, the first instinct is often to deploy heavy inference pods directly inside Kubernetes or pipe sensitive cluster telemetry out to third-party hosted APIs.

In regulated environments — and on resource-constrained developer machines — both approaches break down:
- **In-cluster LLM pods** consume gigabytes of RAM and compete directly with stateful workloads (PostgreSQL, Redis, S3, FerretDB) for memory and I/O.
- **External SaaS LLM APIs** raise data-governance and compliance hurdles whenever logs, schemas, or incident traces leave the local boundary.

## Separating the Control Plane from the Inference Runtime

In **[RAIOS](https://www.getraios.io/)**, the entire persistent multi-cloud Kubernetes region (PostgreSQL, FerretDB, Redis, Silo S3, OCI Registry, ZTrust, and Fiber) is engineered to run in **~464 MiB of RAM**. Adding an in-cluster inference container would destroy that footprint.

Instead, `raios ai` and `raios diagnose` integrate directly with **Docker Desktop's native Model Runner** outside the Kubernetes cluster:
- **0 MiB RAM overhead inside Kubernetes**: Stateful pods keep their predictable memory and I/O envelope.
- **Local-first privacy**: Cluster state, pod events, and diagnostic context stay on the host machine — aligned with how regulated banking and enterprise teams think about data boundaries.
- **Actionable AIOps workflow**: Operators can inspect failing StatefulSets, PVC bindings, or service logs through a single CLI diagnostic loop rather than manually stitching together `kubectl describe` outputs.

## Why Stateful Reliability & AI Systems Belong Together

Production AI systems don't run in a vacuum. Whether you are building an internal AIOps assistant or an enterprise RAG/agent platform, the hard engineering problems are **platform engineering problems**:
1. Deterministic state persistence and backup/restore boundaries.
2. Predictable memory, latency, and cost envelopes.
3. Security, encryption, and Zero Trust isolation by default.

Explore the implementation on [github.com/rethinasukumar/raios](https://github.com/rethinasukumar/raios).
