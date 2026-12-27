export const profile = {
  name: 'Rethina Kumar Sukumar',
  shortName: 'Rethina Kumar',
  initials: 'RS',
  role: 'Cloud & Data Platform Architect',
  headline: 'Building resilient cloud platforms, distributed data systems, and local-first infrastructure.',
  location: 'Singapore',
  bio: 'Building RAIOS — a real cloud region on your laptop. I make stateful infrastructure simpler.',
  email: 'rethinakumars@gmail.com',
  links: {
    github: 'https://github.com/rethinasukumar',
    linkedin: 'https://www.linkedin.com/in/rethinasukumar',
    raiosWeb: 'https://www.getraios.io/',
    raiosRepo: 'https://github.com/rethinasukumar/raios',
  },
  stats: [
    { value: '20+', label: 'Years in Cloud, Platform & Data Systems' },
    { value: '~464 MiB', label: 'RAIOS Persistent K8s Cloud Footprint' },
    { value: '0 MiB K8s', label: 'RAIOS Local AI Diagnostic Overhead' },
    { value: '4 Clouds', label: 'AWS · GCP · Azure · OCI' },
  ],
  pillars: [
    {
      title: 'Cloud Architecture & Platform Engineering',
      summary:
        'Designing multi-cloud topologies (AWS, GCP, Azure, OCI), Kubernetes control planes, automated IaC/CI-CD pipelines, and Zero Trust developer platforms like RAIOS.',
      tags: ['Kubernetes', 'AWS / GCP / Azure / OCI', 'Terraform & Ansible', 'Zero Trust Identity', 'Secure Mesh Networking'],
    },
    {
      title: 'Stateful & Distributed Data Systems',
      summary:
        'Solving data gravity, zero-downtime cloud migrations, FinOps licensing optimization, multi-site HA/DR, and S3/Parquet analytics platforms for banking and enterprise environments.',
      tags: ['Aurora PostgreSQL', 'Oracle RAC / ExaCC', 'MongoDB & Cassandra', 'S3 / Athena Lakes'],
    },
    {
      title: 'AI Systems & AIOps Infrastructure',
      summary:
        'Integrating zero-overhead local LLM runtimes for automated Kubernetes & workload incident diagnostics (raios ai / raios diagnose) on compliant, high-throughput data foundations.',
      tags: ['AIOps Diagnostics', 'Local LLM Runtimes', 'Data & Retrieval Backbones', 'MAS TRM Governance'],
    },
  ],
  certifications: [
    { name: 'Google Professional Data Engineer', issuer: 'Google Cloud' },
    { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
    { name: 'OCI Architect Professional & Associate', issuer: 'Oracle Cloud' },
    { name: 'Oracle DBA OCP, RAC, Performance Tuning & Exadata', issuer: 'Oracle' },
    { name: 'VMware VCP-DCV', issuer: 'VMware' },
  ],
  skills: [
    {
      category: 'Cloud Architecture, Kubernetes & Platform Engineering',
      items: [
        'AWS (EC2, RDS, Aurora, DMS, S3, Athena, CloudWatch) · GCP (Dataproc, BigQuery) · Azure & OCI',
        'Kubernetes & Docker Control Planes (RAIOS) · Terraform, Ansible & Liquibase CI/CD',
        'Linux (RHEL, Amazon Linux, Solaris) · VMware vSphere/vSAN · FinOps & License Optimization',
      ],
    },
    {
      category: 'Stateful & Distributed Data Platforms',
      items: [
        'PostgreSQL (Aurora, Citus) · Oracle (RAC, Active Data Guard, Exadata/ExaCC, ZDM)',
        'MySQL (InnoDB Cluster, RDS) · SQL Server (Always On, Replication) · MongoDB, Cassandra & Redis',
        'Multi-Site HA/DR · Zero-Downtime Migrations · Encryption (TDE/TLS) & MAS TRM Governance',
      ],
    },
    {
      category: 'AI Infrastructure, Analytics & Observability',
      items: [
        'Local LLM Runtimes · AIOps Diagnostics (RAIOS)',
        'DuckDB Lakehouse · S3 / Parquet Analytics · Columnar Storage & OLAP Tuning · Kafka, Spark & BigQuery',
        'Prometheus, Grafana, ELK Stack & Production Telemetry',
      ],
    },
  ],
  experience: [
    {
      company: 'CIMB Bank Berhad',
      location: 'Singapore',
      role: 'Senior Specialist, Database Reliability Engineering',
      period: 'Sep 2021 – Present',
      highlights: [
        'Lead high-severity incident response, root cause analysis (RCA), and MTTR reduction across mission-critical distributed data platforms.',
        'Architect and deliver low-downtime cloud modernizations across relational, NoSQL, and serverless analytics platforms on AWS.',
        'Maintain multi-site high availability, disaster recovery (HA/DR), and business continuity readiness aligned with regulatory compliance.',
        'Drive infrastructure automation, version-controlled change pipelines, encryption baselines, and telemetry-driven production operations.',
      ],
    },
    {
      company: 'S & I Systems Pte Ltd',
      location: 'Singapore',
      role: 'Senior Database Consultant, Site Reliability Engineering',
      period: 'Sep 2019 – Sep 2021',
      highlights: [
        'Migrated 60 mission-critical regional Oracle databases from Exadata to Exadata Cloud@Customer (ExaCC) using Oracle Zero Downtime Migration (ZDM) in under two months for an insurance client.',
        'Executed a single-downtime upgrade and migration of a 3-node Materialized View replication Oracle environment spanning 10g, 11g, and 19c for a semiconductor client.',
        'Built and delivered GCP Dataproc (ephemeral Hadoop) and BigQuery real-time/batch ingestion PoCs as a Google Cloud partner.',
        'Architected real-time Oracle Standard Edition replication with Dbvisit and administered production Oracle MiniCluster S7-2 workloads for banking clients.',
        'Hosted and managed an AWS cloud environment (RDS, EC2, security hardening) for an education client.',
      ],
    },
    {
      company: 'NCS Pte Ltd',
      location: 'Singapore',
      role: 'Database Administrator',
      period: 'Apr 2019 – Sep 2019',
      highlights: [
        'Engineered stress-simulation environments and used Oracle Explain Plan and TKPROF to isolate SQL and I/O bottlenecks across distributed workloads.',
        'Monitored SQL Server and Oracle database farms using DBAmon to produce historical trend data and daily operational health dashboards.',
        'Automated Linux and Solaris patching with Ansible and executed backup/restore DR failure simulations.',
      ],
    },
    {
      company: 'VSTECS Pte Ltd',
      location: 'Singapore',
      role: 'Database & Platform Systems Engineer',
      period: 'Jun 2010 – Apr 2019',
      highlights: [
        'Advised 1,000+ channel partners and enterprise customers across Singapore, Brunei, Indonesia, and Taiwan on cloud, streaming, database, and high-availability architectures.',
        'Delivered technical evaluations and PoCs for Oracle Exadata, Oracle Database Appliance (ODA X2–X8), and Hortonworks Data Platform / DataFlow (Hadoop, Spark, Kafka, NiFi), supporting a $1.6M enterprise infrastructure win.',
        'Scaled PostgreSQL with Citus columnar storage as an open-source alternative to Exadata Hybrid Columnar Compression (HCC) for a telecom client.',
        'Implemented single-instance active-passive HA on Oracle Standard Edition using Oracle Grid Infrastructure prior to RAC One Node, and deployed Oracle workloads on Solaris Zones and LDoms (3-tier banking stack).',
        'Built a custom Kickstart ISO automating Oracle VM (OVM) hypervisor deployments with software RAID, and led VMware vSphere/vSAN and Hyper-V/Veeam optimization projects for transport and airline clients.',
      ],
    },
    {
      company: 'Aptech',
      location: 'India',
      role: 'Technical Trainer',
      period: '2007 – 2010',
      highlights: [
        'Trained 500+ engineers in Oracle database technologies through the Oracle Workforce Development Program.',
        'Generated $50k in training revenue by delivering live technical service demos to corporate clients and universities.',
      ],
    },
    {
      company: 'CSIT Pte Ltd',
      location: 'India',
      role: 'System Support Specialist',
      period: '2000 – 2006',
      highlights: [
        'Led the systems engineering team for workstation hardware support, OS deployment, and patching.',
        'Increased customer retention by 35% by piloting and scaling an office-wide IT Concierge Service program.',
      ],
    },
  ],
  enterpriseWork: [
    {
      domain: 'Banking · Stateful Reliability',
      title: 'Low-Downtime Stateful Migration to Cloud',
      summary:
        'Migrated mission-critical stateful database workloads to cloud with multi-site HA/DR, data gravity planning, and minimal-disruption cutovers aligned with MAS TRM governance and audit requirements.',
      outcome: 'Production cloud migration with minimal business disruption and sustained high availability',
      tags: ['Aurora PostgreSQL', 'Oracle RAC / ExaCC', 'DMS', 'Multi-Site HA/DR', 'MAS TRM'],
    },
    {
      domain: 'Telecom & Insurance · Data Platforms',
      title: 'Distributed Analytics Platform Across Multi-Cloud',
      summary:
        'Architected S3/Parquet analytics and columnar data platforms across AWS, GCP, Azure, and OCI — addressing data gravity, commercial licensing cost, and high-throughput enterprise reporting.',
      outcome: 'Lower commercial licensing overhead, faster analytics, and a cloud-agnostic data foundation',
      tags: ['S3 / Athena', 'BigQuery', 'Dataproc', 'Parquet', 'FinOps Optimization'],
    },
    {
      domain: 'Enterprise Operations · Technical Leadership',
      title: 'High-Severity Incident Leadership & APAC Advisory',
      summary:
        'Led high-severity incident bridges for large-scale cloud and data platforms under pressure. Advised 1,000+ channel partners and enterprise teams across APAC on HA/DR architectures, and trained 500+ engineers.',
      outcome: 'Faster recovery, fewer repeat incidents, and engineering teams upskilled on stateful reliability',
      tags: ['Incident Command', 'HA/DR Design', 'APAC Advisory', 'Engineer Enablement'],
    },
  ],
  education: [
    {
      institution: 'Annamalai University',
      degrees: [
        'Master of Science in Information Technology',
        'Postgraduate Diploma in Data Mining',
        'Postgraduate Diploma in Entrepreneurship',
      ],
    },
    {
      institution: 'Bharathidasan University',
      degrees: [
        'Master of Science in Biotechnology',
        'Bachelor of Science in Microbiology',
      ],
    },
  ],
};
