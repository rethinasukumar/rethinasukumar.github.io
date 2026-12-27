---
title: "What a High-Severity Incident Bridge Actually Needs"
description: "Field notes from two decades operating stateful systems in banking, telecom, and insurance — why running the room matters as much as the database."
pubDate: 2026-12-27
tags: ["Incident Command", "Stateful Systems", "Reliability", "Leadership"]
readingTime: "4 min read"
---

In most Sev-1 incidents involving a core database, the technical fix is rarely the hardest part. Running the incident bridge is.

When forty people join a call, monitoring tools disagree, and leadership is asking for an ETA, a single rushed command can turn a temporary outage into data loss. Over the years, I've noticed that high-severity bridges usually go smoothly or spiral based on a few simple habits.

## Mitigate before you diagnose

During the first fifteen minutes, finding the exact root cause is secondary to restoring service. Rolling back a recent change, failing over to a healthy standby, shedding non-critical traffic, or isolating a degraded node should come first. Deep root-cause analysis belongs in the post-incident review with full logs and a clear head.

With stateful systems, keeping a failing primary online just to inspect it often makes things worse: replication falls further behind, logs pile up, and recovery takes longer. Stabilize the workload first, then investigate.

## Clear roles on the call

A productive bridge relies on clear separation of responsibilities:

- **Incident Lead:** makes the call on next steps and stays off the keyboard.
- **Scribe:** records actions, decisions, and timestamps in one place.
- **Operator:** the single person executing commands in production.
- **Support engineers:** inspect read-only diagnostics and prepare the next step without running changes independently.

Things break down quickly when several engineers run fixes in parallel. Nobody can tell which action helped, which made things worse, or how to cleanly reverse course.

## Check the database state first

When CPU spikes or latency jumps, application dashboards and network graphs only show symptoms. Before making a failover or recovery decision, I check the underlying state directly:

- Current primary and standby role status
- Replication lag and redo/WAL apply rate
- Last committed transaction or LSN/SCN position
- Any risk of split-brain if we promote a standby

Stateless services can be recycled and forgotten. Stateful systems hold financial records, orders, and customer data. Losing track of state turns an availability incident into a much harder data reconciliation problem.

## Communicate what you don't know

Long stretches of silence on a bridge create side chats and conflicting assumptions. Saying *"we haven't confirmed failover safety yet, we're checking replication lag now, next update in five minutes"* keeps everyone aligned and gives stakeholders something concrete to work with. Regular, factual updates every few minutes do more to calm a bridge than working silently for half an hour.

## Be careful with restarts

Restarting a stateless service is routine. Restarting a database or stateful storage node should always be a deliberate decision. An unplanned restart can clear diagnostic memory, interrupt crash recovery, or extend downtime significantly.

Before restarting a stateful service, the team should be able to answer two questions clearly: what in-flight state could be affected, and how long will recovery take once it comes back up?

## Practicing recovery locally

Mocked cloud APIs don't behave like real production systems—they don't build up replication lag, hit storage bottlenecks, or punish a hasty restart. Part of the reason I built [RAIOS](https://www.getraios.io/) is to have a real, persistent Kubernetes region with PostgreSQL, storage, and multi-machine failover that can be broken and recovered safely on local hardware before dealing with the real thing in production.
