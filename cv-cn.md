# 廖俊霄

**邮箱：** junxiao.liao@outlook.com；[**GitHub**/Junxiao-Liao](https://github.com/Junxiao-Liao)；[**LinkedIn**/in/junxiao-liao](https://www.linkedin.com/in/junxiao-liao/)

## 教育经历

### 硕士学位 | 新西兰奥克兰：[**奥克兰大学**](https://www.auckland.ac.nz) *2025年3月 - 2026年3月*

**专业：信息技术（理学院）**

### 工学学士学位 | 中国济南：[**山东大学**](https://www.sdu.edu.cn/) *2020年9月 - 2024年6月*

**专业：数字媒体技术（软件学院）**，计算机科学基础与计算机图形学、机器学习、图像处理等进阶课程。

## 工作经历

### [**Xtracta**](https://xtracta.com/) | 奥克兰，新西兰 *2025年11月 至今*

**初级软件工程师** *2026年8月 至今*

**软件工程实习生** *2025年11月 - 2026年8月*

1. **AI 训练**：基于合成数据对开源权重 LLM（**Qwen**、**LFM**）进行 **LoRA SFT**，用于结构化提取、类 Jev 决策及多模态商品匹配等下游任务。
1. **GPU 推理基础设施**：通过自定义 **Triton** 算子将面向新一代 GPU 架构的 LLM（含投机解码）移植至旧一代 GPU（解码吞吐 **+37–54%**，预填充最高 **1.8x**）；基于 **Kubernetes** 编排运行可断点续传的 **vLLM** 多 LoRA 与 **llguidance** 语法约束批量推理。
1. **后端，数据处理**：实现分析报告自动生成（**FastAPI**、**React**、**PostgreSQL**，渲染提速约 **5 倍**）；基于 **TimescaleDB** 与 **Polars** 重构慢 SQL 统计聚合（**4 分钟以上优化至约 1 秒**）。
1. **Web 自动化**：构建基于无头浏览器自动化的数据补全 Agent。
1. **全栈开发**：将页面从遗留 **PHP**（CodeIgniter、Smarty）迁移至 **React**、**NestJS GraphQL** 与 **gRPC**。

### 汽车创新实习生 | 中国北京：[**大众汽车集团，Cariad China**](https://volkswagengroupchina.com.cn/en/brands/cariad) *2023年10月 - 2024年6月（8个月）*

1. **嵌入式 Linux**：为 **ARM Cortex-A53** 嵌入式 Linux 语音控制系统开发组件，集成**麦克风阵列**与 **CAN 总线**通信。
1. **后端，硬件 API**：使用 **FastAPI** 与 **python-can** 开发集中式 REST 服务，标准化车辆 **CAN 信号**读写，替代各团队冗余硬件部署。

### 全栈开发实习生 | 中国济南：[**普联软件股份有限公司**](https://www.pansoft.com) *2023年7月 - 2023年10月（3个月）*

1. **机器学习**：将表单分类从 5 类扩展至 15 类，并通过 **SMOTE** 解决类别不平衡问题，将少数类召回率由 **20% 提升至 80%**。
1. **后端性能**：分析慢报表生成瓶颈，实施 **SQL/ORM** 与**连接池**优化。

## 项目经历

| 项目 | 链接 | 简介 | 技术栈 |
|---|---|---|---|
| acpc | [GitHub](https://github.com/Junxiao-Liao/acpc) | 基于 ACP 的多 Harness Agent 编排器，提供类 Harness TUI、Electron 桌面端及 Web 对话与远程控制 | Rust, Ratatui, Axum, Turso, Electron, React, TypeScript, Podman |
| lh | [GitHub](https://github.com/Junxiao-Liao/lh) | 轻量级 AI 编程 Agent Harness，支持 Lua 扩展系统与可选 Linux microVM 沙箱隔离 | Rust, Ratatui, Lua (mlua), Turso, Toasty, microsandbox, ACP |
| Merge-Images | [桌面端](https://github.com/Junxiao-Liao/Merge-Images)、[Web](https://github.com/Junxiao-Liao/Merge-Images-Web)、[模型](https://huggingface.co/jxxxll/scrollstitch-onnx) | 跨平台桌面应用与 Web PWA，支持图片拼接及基于自研 ONNX 模型的长截图缝合 | PyTorch, C#, F#, .NET, Avalonia, React, Web Workers |
| r-listener | [GitHub](https://github.com/Junxiao-Liao/r-listener) | 基于 Cloudflare Workers 的多租户无服务器音乐流媒体 | Hono, Drizzle ORM, D1, R2, React, MUI, TanStack Query, Zustand |

## 技能

- **编程语言**：Python、TypeScript、Rust、C#、F#、C++、Lua、PHP
- **Web**：NestJS、FastAPI、Axum、ASP.NET、Hono；React、Electron、Avalonia；GraphQL、gRPC、REST
- **AI**：PyTorch、Transformers、PEFT（LoRA）、ONNX、scikit-learn；嵌入向量；Agent（ACP、MCP）
- **推理与 GPU 基础设施**：vLLM（多 LoRA、投机解码）、Triton、CUDA、llguidance
- **数据与存储**：PostgreSQL（ltree、pgvector）、TimescaleDB、SQLite、Redis、Polars、Prefect、MinIO
- **DevOps**：Kubernetes、Docker/Podman、Linux（嵌入式 ARM、POSIX、Bash、systemd、CAN 总线）、CI/CD、Cloudflare Workers
