# Junxiao LIAO

**Email:** junxiao.liao@outlook.com; [**GitHub**/Junxiao-Liao](https://github.com/Junxiao-Liao); [**LinkedIn**/in/junxiao-liao](https://www.linkedin.com/in/junxiao-liao/)

**Work Rights (NZ)**: Post-Study Work Visa (Open), valid 28 May 2026 to 28 May 2029.

**Profile**: Software Engineer (~2 years industry experience) focused on web development, LLM post-training and inference, and embedded Linux.

## Education

### Master's Degree | Auckland, New Zealand: [**University of Auckland**](https://www.auckland.ac.nz) *Mar 2025 - Mar 2026*

**Major: Information Technology (Faculty of Science)**

### Bachelor's Degree in Engineering | Jinan, China: [**Shandong University**](https://www.sdu.edu.cn/) *Sep 2020 - Jun 2024*

**Major: Digital Media Technology (School of Software)**, computer science fundamentals and advanced topics in graphics, machine learning, and image processing.

## Work Experience

### [**Xtracta**](https://xtracta.com/) | Auckland, New Zealand *Nov 2025 - Present*

**Junior Software Engineer** *Aug 2026 - Present*

**Software Engineer Intern** *Nov 2025 - Aug 2026*

1. **Domain LLM Fine-Tuning**: Applied **LoRA SFT** to open-weights LLMs (**Qwen**, **LFM**) on synthetic datasets for structured extraction, a **Jev-like** decision model, and multimodal (**DINOv3**) embedding matching.
1. **Legacy-GPU Inference**: Ported an LLM inference stack built for newer GPU architectures, including speculative decoding, to older-generation GPUs using custom **Triton** kernels (**+37-54%** decode, **1.8x** prefill); operated resumable **Kubernetes**-managed **vLLM** multi-LoRA and **llguidance** grammar-constrained batch inference.
1. **Analytics Reports**: Automated analytics report generation (**FastAPI**, **React**, **PostgreSQL**; **~5x** faster rendering) and rebuilt SQL-based statistics using **TimescaleDB** hypertables and **Polars** (**4+ min to ~1s**).
1. **Platform Modernization**: Migrated a legacy **PHP** (CodeIgniter, Smarty) web application to **React**, **NestJS GraphQL**, and **gRPC**, with security (authentication flow) and performance (**Redis**) improvements.
1. **Online Data Enrichment Agent**: Built a **Prefect**-based headless browser agent using **Lightpanda** and **Patchright** (stealth Playwright).

### Car Innovation Intern | Beijing, China: [**Volkswagen Group, Cariad China**](https://volkswagengroupchina.com.cn/en/brands/cariad) *Oct 2023 - Jun 2024 (8 mo)*

1. **In-Car Voice Control Prototype**: Developed components for an **ARM Cortex-A53** embedded Linux voice-control system, integrating a **microphone array** with real-time **CAN bus** communication.
1. **Vehicle CAN Bus API Integration**: Built a centralized **FastAPI** and **python-can** REST service standardizing vehicle **CAN signal** reads and writes, eliminating redundant per-team hardware setups.

### Full-Stack Developer Intern | Jinan, China: [**Pansoft Co., Limited**](https://www.pansoft.com/contents/en/) *Jul 2023 - Oct 2023 (3 mo)*

1. **ERP Form Classification**: Expanded form classification from 5 to 15 categories and addressed class imbalance using **SMOTE**, increasing minority-class recall from **20% to 80%**.
1. **Report Generation Optimization**: Profiled slow enterprise report generation, implementing **SQL/ORM** query tuning and **connection pooling**.

## Projects

| Project | Description |
|---|---|
| **acpc** ([GitHub](https://github.com/Junxiao-Liao/acpc)) | Multi-harness agent orchestrator over ACP with TUI, Electron desktop, and web remote-control UI. *(Rust, Axum, Electron, React, Podman)* |
| **lh** ([GitHub](https://github.com/Junxiao-Liao/lh)) | Lightweight AI coding agent harness with a Lua extension system and optional Linux microVM sandboxing. *(Rust, Lua, microsandbox, ACP)* |
| **Merge-Images** ([Desktop](https://github.com/Junxiao-Liao/Merge-Images), [Web](https://github.com/Junxiao-Liao/Merge-Images-Web), [Model](https://huggingface.co/jxxxll/scrollstitch-onnx)) | Cross-platform desktop application and web PWA for image merging and scrolling-screenshot stitching using a custom ONNX model. *(PyTorch/ONNX, C#, F#, Avalonia, React)* |
| **r-listener** ([GitHub](https://github.com/Junxiao-Liao/r-listener)) | Multi-tenant serverless music streaming platform with edge storage and a SQL database. *(Cloudflare Workers, Hono, D1/R2, React)* |

## Skills

- **Languages**: Python, TypeScript, Rust, C#, F#, C++, Lua, PHP
- **Web**: FastAPI, NestJS, Axum, ASP.NET, Hono; React, Electron, Avalonia; GraphQL, gRPC, REST
- **AI**: PyTorch, Transformers, PEFT (LoRA), ONNX, scikit-learn; embeddings; Agents (ACP, MCP)
- **GPU Infra**: vLLM (multi-LoRA, speculative decoding), Triton, CUDA, llguidance
- **Storage**: PostgreSQL (ltree, pgvector), TimescaleDB, SQLite, Redis, Polars, Prefect, MinIO
- **DevOps**: Kubernetes, Docker/Podman, Linux (embedded ARM, POSIX, Bash, systemd, CAN bus), CI/CD, Cloudflare Workers
