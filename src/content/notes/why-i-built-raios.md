---
title: "Why I Built RAIOS: Running a Persistent Multi-Cloud K8s Region in ~464 MiB RAM"
description: "Lessons from 20+ years in enterprise database & cloud reliability that led to building a real, persistent local Kubernetes cloud instead of mocking APIs."
pubDate: 2026-04-10
tags: ["RAIOS", "Kubernetes", "Cloud", "Databases", "Open Source"]
readingTime: "4 min read"
---

After two decades of operating production databases and distributed platforms across AWS, GCP, Azure, OCI, and on-premises Exadata, one recurring friction kept showing up in every team I worked with: **local development rarely looks like production.**

Teams either:
1. Mock cloud APIs with shallow stubs that hide real persistence, networking, and failure modes, or
2. Spin up expensive dev/staging cloud accounts where every experiment incurs latency, IAM friction, and monthly bills.

## Don't Mock the Cloud. Run It.

That frustration is why I built **[RAIOS](https://www.getraios.io/)** ([GitHub](https://github.com/rethinasukumar/raios)) — a personal distributed cloud that runs directly on top of Kubernetes on Windows, macOS, and Linux in roughly **464 MiB of RAM**.

When you run a standard cloud CLI command against the RAIOS gateway — for example, provisioning a managed database — it doesn't return a fake JSON response. It provisions a real, persistent Kubernetes **StatefulSet** backed by a **Persistent Volume Claim (PVC)** that survives restarts.

## What's Inside the ~464 MiB Footprint

- **PostgreSQL** & **FerretDB v2** (MongoDB-compatible wire protocol backed by Postgres)
- **Redis** for caching and pub/sub workloads
- **Silo S3** for S3-compatible object storage
- **OCI Registry**, **ZTrust**, and **Fiber** networking
- **Visual Control Plane** at `localhost:8080/console` for live logs and resource inspection
- **Local AI Diagnostics** (`raios ai` / `raios diagnose`) via Docker Desktop's Model Runner with zero extra RAM overhead inside the K8s cluster

## Why This Matters for Reliability Engineers

When you can spin up a persistent multi-service region on your own laptop in seconds, you can rehearse migrations, test failure modes, validate backup/restore scripts, and prototype multi-cloud architectures before touching a shared environment.

Try it out and share feedback on [github.com/rethinasukumar/raios](https://github.com/rethinasukumar/raios).
