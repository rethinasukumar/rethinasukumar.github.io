---
title: "RAIOS — Your Personal Distributed Cloud"
summary: "Don't Mock the Cloud. Run It. A persistent Kubernetes cloud region on a laptop — PostgreSQL, FerretDB, Redis, S3, and OCI Registry across Windows, macOS, and Linux."
category: "Core Platform"
featured: true
order: 1
period: "Active Open-Source Project"
impact: "~464 MiB RAM for stateful services · 0 MiB cluster overhead for local AI diagnostics"
tags: ["Kubernetes", "PostgreSQL", "FerretDB", "Redis", "S3", "OCI Registry", "AWS/GCP/Azure APIs"]
liveUrl: "https://www.getraios.io/"
repoUrl: "https://github.com/rethinasukumar/raios"
---

## Overview

**RAIOS** turns a single developer workstation (Windows, macOS, or Linux) into a persistent, multi-cloud Kubernetes region. Instead of mocking cloud APIs or burning cloud budgets during local development and architecture testing, RAIOS runs real, persistent infrastructure services backed by Kubernetes StatefulSets and Persistent Volume Claims (PVCs) — all within **~464 MiB of RAM**.

## Architecture & Core Services

- **Multi-Cloud API Gateway**: Exposes familiar AWS, GCP, and Azure control-plane patterns locally. Running standard CLI commands like `aws rds create-db-instance` provisions real persistent Kubernetes PostgreSQL StatefulSets with PVCs.
- **Persistent Data Plane**: Includes **PostgreSQL**, **FerretDB v2** (MongoDB-compatible API), **Redis**, **Silo S3** object storage, an **OCI Container Registry**, **ZTrust**, and **Fiber** networking — surviving restarts and cluster reboots.
- **Visual Control Plane**: `raios region deploy` launches a live web console (`localhost:8080/console`) with resource telemetry, live logs, and synthetic workload deployment.
- **Zero-Overhead Local AI Diagnostics**: Integrates with Docker Desktop's native Model Runner (`raios ai` / `raios diagnose`) for local incident diagnostics with 0 MiB of RAM consumed inside the Kubernetes cluster.

## Quickstart

```bash
git clone https://github.com/rethinasukumar/raios.git && cd raios
pip install -e ".[controlplane]"
raios region init && raios region deploy
```

*Status: Personal open-source project for local development and learning. Not affiliated with my employer; not intended for production use.*
