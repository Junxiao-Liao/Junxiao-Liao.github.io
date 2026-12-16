# Junxiao LIAO

**Email:** junxiao.liao@outlook.com; [**GitHub**/Junxiao-Liao](https://github.com/Junxiao-Liao); [**LinkedIn**/in/junxiao-liao](https://www.linkedin.com/in/junxiao-liao/)

**Work Rights (NZ)**: Post-Study Work Visa (Open), valid 28 May 2026 to 28 May 2029.

## Education

### Master's Degree | Auckland, New Zealand: [**University of Auckland**](https://www.auckland.ac.nz) *Mar 2025 - Mar 2026*

**Major: Information Technology (Faculty of Science)**

### Bachelor's Degree in Engineering | Jinan, China: [**Shandong University**](https://www.sdu.edu.cn/) *Sep 2020 - Jun 2024*

**Major: Digital Media Technology (School of Software)**, computer science fundamentals and advanced topics in graphics, machine learning, and image processing.

## Work Experience

### [**Xtracta**](https://xtracta.com/) | Auckland, New Zealand *Nov 2025 - Present*

**Junior Software Engineer** *Aug 2026 - Present*

**Software Engineer Intern** *Nov 2025 - Aug 2026*

1. **AI Training**: Applied **LoRA SFT** to open-weights LLMs (**Qwen**, **LFM**) on synthetic data for downstream tasks, including structured extraction, Jev-like decision-making, and multimodal item matching.
1. **GPU Inference Infra**: Ported an LLM inference built for newer GPU architectures, including speculative decoding, to older-generation GPUs using custom **Triton** kernels (**+37–54%** decode, up to **1.8x** prefill); ran resumable **Kubernetes**-managed **vLLM** multi-LoRA and **llguidance** grammar-constrained batch inference.
1. **Backend, Data Processing**: Automated analytics report generation (**FastAPI**, **React**, **PostgreSQL**, and **~5x** faster rendering); rebuilt slow SQL statistics aggregation with **TimescaleDB** and **Polars** (**4+ min to ~1s**).
1. **Web Automation**: Built a headless browser-automation enrichment agent.
1. **Full-Stack Development**: Migrated pages from legacy **PHP** (CodeIgniter, Smarty) to **React**, **NestJS GraphQL**, and **gRPC**.

### Car Innovation Intern | Beijing, China: [**Volkswagen Group, Cariad China**](https://volkswagengroupchina.com.cn/en/brands/cariad) *Oct 2023 - Jun 2024 (8 mo)*

1. **Embedded Linux**: Developed components for an **ARM Cortex-A53** embedded Linux voice-control system, integrating a **microphone array** with **CAN bus** communication.
1. **Backend, Hardware API**: Built a centralized **FastAPI** and **python-can** REST service standardizing vehicle **CAN signal** reads and writes, replacing redundant per-team hardware setups.

### Full-Stack Developer Intern | Jinan, China: [**Pansoft Co., Limited**](https://www.pansoft.com/contents/en/) *Jul 2023 - Oct 2023 (3 mo)*

1. **ML**: Expanded form classification from 5 to 15 categories and resolved class imbalance via **SMOTE**, raising minority-class recall from **20% to 80%**.
1. **Backend Performance**: Profiled slow report generation and implemented **SQL/ORM** and **connection-pooling** optimizations.

## Projects

| Project | Link | Description | Tech Stack |
|---|---|---|---|
| acpc | [GitHub](https://github.com/Junxiao-Liao/acpc) | Multi-harness agent orchestrator via ACP. Harness-like TUI, Electron desktop, and web chat/remote control | Rust, Ratatui, Axum, Turso, Electron, React, TypeScript, Podman |
| lh | [GitHub](https://github.com/Junxiao-Liao/lh) | Lightweight AI coding agent harness with a Lua extension system and optional Linux microVM sandboxing | Rust, Ratatui, Lua (mlua), Turso, Toasty, microsandbox, ACP |
| Merge-Images | [Desktop](https://github.com/Junxiao-Liao/Merge-Images), [Web](https://github.com/Junxiao-Liao/Merge-Images-Web), [Model](https://huggingface.co/jxxxll/scrollstitch-onnx) | Cross-platform desktop app and Web PWA for image merging and scrolling-screenshot stitching using a custom ONNX model | PyTorch, C#, F#, .NET, Avalonia, React, Web Workers |
| r-listener | [GitHub](https://github.com/Junxiao-Liao/r-listener) | Multi-tenant serverless music streaming on Cloudflare Workers | Hono, Drizzle ORM, D1, R2, React, MUI, TanStack Query, Zustand |

## Skills

- **Languages**: Python, TypeScript, Rust, C#, F#, C++, Lua, PHP
- **Web**: NestJS, FastAPI, Axum, ASP.NET, Hono; React, Electron, Avalonia; GraphQL, gRPC, REST
- **AI**: PyTorch, Transformers, PEFT (LoRA), ONNX, scikit-learn; embeddings; Agents (ACP, MCP)
- **Inference & GPU Infra**: vLLM (multi-LoRA, speculative decoding), Triton, CUDA, llguidance
- **Data & Storage**: PostgreSQL (ltree, pgvector), TimescaleDB, SQLite, Redis, Polars, Prefect, MinIO
- **DevOps**: Kubernetes, Docker/Podman, Linux (embedded ARM, POSIX, Bash, systemd, CAN bus), CI/CD, Cloudflare Workers
