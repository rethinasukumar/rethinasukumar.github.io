---
title: "Data Gravity Is Why Cloud Migrations Stall"
description: "Moving compute to the cloud is straightforward; moving live stateful data comes down to network bandwidth, replication lag, and query behavior."
pubDate: 2026-12-25
tags: ["Data Gravity", "Cloud Migration", "Stateful Systems", "Architecture"]
readingTime: "4 min read"
---

Most cloud migration plans treat the database like just another component on an architecture diagram. Containers and infrastructure-as-code make moving application servers straightforward, so teams often assume the database cutover will follow the same schedule.

In practice, stateful data behaves very differently from compute. Moving terabytes of active transactional data while keeping downtime bounded comes down to a few practical constraints.

## Physical limits of moving state

Stateless services can be redeployed in seconds. A busy database accepting continuous writes cannot. Every large migration runs into three physical constraints:

- **Network throughput** between on-premises data centers and cloud VPCs.
- **Storage IOPS and write amplification** during bulk loads and secondary index builds.
- **Write velocity:** if the source generates redo or WAL faster than the replication or CDC pipeline can apply it, the cutover window never shrinks to an acceptable size.

Measuring these numbers against realistic data early in the project saves a lot of pain later.

## Application latency and coupling

Data gravity also affects everything connected to the database. If an application tier moves to the cloud while its primary database stays on-premises, a service that previously ran dozens of sub-millisecond queries per request suddenly pays tens of milliseconds of network round-trip latency on every call. Even when CPU utilization looks low, end-to-end response times degrade quickly.

Tightly coupled applications and databases usually need to move together, or the access pattern has to be adjusted before splitting them across networks.

## Benchmarking before scaling up

When a logical restore or CDC stream runs slowly during testing, the tempting fix is to provision much larger instances or oversized clusters. Often, the real bottleneck is default tool concurrency, EBS/disk throughput ceilings, or inline index creation competing for I/O.

Benchmarking restore parallelism, batch sizes, and storage settings on standard compute regularly cuts migration time substantially without unnecessary infrastructure spend.

## Cutover gates and rollback

A solid migration runbook spends as much time on verification and rollback criteria as on the forward steps:

- **Data parity checks:** automated row counts and checksums completed before switching traffic.
- **Query plan testing:** representative production queries replayed against the target engine ahead of time so execution-plan regressions don't surface on Monday morning.
- **Clear rollback boundaries:** a defined freeze window or reverse-sync path so the team can fall back cleanly if unexpected latency or data issues appear right after cutover.

## Testing with real state locally

Teams often underestimate stateful behavior because local development environments rarely include persistent databases, object storage, or failover topologies. Building [RAIOS](https://www.getraios.io/) around real persistent Kubernetes StatefulSets—PostgreSQL, FerretDB, Redis, and S3 across local machines—came directly from wanting to test real state and failover early instead of discovering surprises on cutover weekend.
