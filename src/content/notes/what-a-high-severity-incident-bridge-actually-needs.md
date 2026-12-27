---
title: "What a High-Severity Incident Bridge Actually Needs"
description: "Lessons from 20 years operating stateful systems in banking, telecom, and insurance — why most sev-1 incidents escalate in the room, not in the database."
pubDate: 2026-12-27
tags: ["Incident Command", "Stateful Systems", "Reliability", "Leadership"]
readingTime: "4 min read"
---

The database is not the hardest part of a Sev-1.

**The bridge is.**

Forty people on a call. Three dashboards showing different truths. Executives asking for an ETA. And one wrong command can turn downtime into data loss.

I've led enough of these bridges to know: most incidents don't get worse because of technology. They get worse because of how we run the room.

## 1. First, stop the bleeding. Don't find root cause.

In the first 15 minutes, root cause does not matter. **Mitigation matters.**

Roll back. Fail over. Shed load. Isolate the bad node. Get the business running again, even in a degraded state. Root cause is for tomorrow — with logs, sleep, and no audience.

In stateful systems, curiosity can kill data. I've seen engineers keep a failing primary alive just to "understand it," while replication fell further behind and recovery got harder.

Stabilize first. Learn second.

## 2. One voice, one scribe, one pair of hands

A good bridge has clear roles:
- **Incident Lead** decides — and does not type.
- **Scribe** writes down every action, with timestamps.
- **Operator** is the only person touching production.
- **Everyone else** observes, prepares the next step, and waits.

A bad bridge has five smart engineers running five fixes at the same time. Nobody knows which change helped, which made it worse, or how to undo it. Smart people, no structure, longer outage.

## 3. State is the truth. Dashboards lie.

CPU is high. Memory looks fine. The app team says it's the network. The network team says it's the database.

I always ask the same questions first:
- What is the actual database state?
- What is the replication lag?
- What was the last committed transaction?
- Are we at risk of split-brain?

Dashboards show symptoms. **State shows truth.** For stateless apps, you can kill a pod and move on. For stateful systems, state *is* the business — money, orders, customer records. If you lose track of state, you don't have an outage; you have a reconciliation problem.

## 4. Say what you don't know, out loud

The most calming sentence on a bridge is not "we fixed it." It's this:

> *"I don't know if failover is safe yet. We are checking replication now. Next update in five minutes."*

Silence creates panic. Panic creates side chats. Side chats create conflicting instructions. A boring update every five minutes calms executives more than a brilliant engineer working silently for 30 minutes. Leadership on a bridge is mostly communication discipline.

## 5. The most dangerous sentence: "Just restart it"

For a stateless service, restart is a reflex. **For a stateful system, restart is a decision.**

Restart can destroy evidence, interrupt crash recovery, or turn a slow system into a corrupted one. Sometimes restart is right — but it should never be casual. Before anyone restarts anything, I want one answer: *what state will we lose, and can we get it back?* If nobody can answer, nobody touches it.

## Why I still practice this locally

You cannot learn any of this from mocked cloud APIs. Mocks don't have replication lag. Mocks don't split-brain. Mocks don't punish a bad restart.

That's part of why I built **[RAIOS](https://www.getraios.io/)** — a real, persistent Kubernetes region on a laptop, with real PostgreSQL, real storage, and real failover across machines, so you can break state safely, practice recovery, and learn what actually happens.

**Don't Mock the Cloud. Run It.** Then break it safely, before production breaks it for you.
