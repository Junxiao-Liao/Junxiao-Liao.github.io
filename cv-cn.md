# 廖俊霄

**邮箱：** junxiao.liao@outlook.com；[**GitHub**/Junxiao-Liao](https://github.com/Junxiao-Liao)；[**LinkedIn**/in/junxiao-liao](https://www.linkedin.com/in/junxiao-liao/)

**个人简介**：软件工程师（约 2 年行业经验），专注于 Web 开发、LLM 后训练与推理以及嵌入式 Linux。

## 教育经历

### 硕士学位 | 新西兰奥克兰：[**奥克兰大学**](https://www.auckland.ac.nz) *2025年3月 - 2026年3月*

**专业：信息技术（理学院）**

### 工学学士学位 | 中国济南：[**山东大学**](https://www.sdu.edu.cn/) *2020年9月 - 2024年6月*

**专业：数字媒体技术（软件学院）**，计算机科学基础与计算机图形学、机器学习、图像处理等进阶课程。

## 工作经历

### [**Xtracta**](https://xtracta.com/) | 奥克兰，新西兰 *2025年11月 至今*

**初级软件工程师** *2026年8月 至今*

**软件工程实习生** *2025年11月 - 2026年8月*

1. **领域 LLM 微调**：基于合成数据对开源权重 LLM（**Qwen**、**LFM**）进行 **LoRA SFT**，用于结构化提取、类 **Jev** 决策模型及多模态（**DINOv3**）嵌入匹配。
1. **旧代 GPU 推理移植**：通过自定义 **Triton** 算子将面向新一代 GPU 架构的 LLM 推理栈（含投机解码）移植至旧一代 GPU（解码吞吐 **+37-54%**，预填充 **1.8x**）；运维基于 **Kubernetes** 编排的可断点续传 **vLLM** 多 LoRA 与 **llguidance** 语法约束批量推理。
1. **分析报表系统**：实现分析报告自动生成（**FastAPI**、**React**、**PostgreSQL**；渲染提速约 **5 倍**），并使用 **TimescaleDB** 超表与 **Polars** 重构 SQL 统计查询（**4 分钟以上优化至约 1 秒**）。
1. **平台现代化改造**：将遗留 **PHP**（CodeIgniter、Smarty）Web 应用迁移至 **React**、**NestJS GraphQL** 与 **gRPC**，并完成安全性（认证授权流程）与性能（**Redis**）改进。
1. **在线数据补全 Agent**：基于 **Prefect**、**Lightpanda** 与 **Patchright**（隐匿版 Playwright）构建无头浏览器数据补全 Agent。

### 汽车创新实习生 | 中国北京：[**大众汽车集团，Cariad China**](https://volkswagengroupchina.com.cn/en/brands/cariad) *2023年10月 - 2024年6月（8个月）*

1. **车载语音控制原型**：为 **ARM Cortex-A53** 嵌入式 Linux 语音控制系统开发组件，集成**麦克风阵列**与实时 **CAN 总线**通信。
1. **车辆 CAN 总线 API 集成**：使用 **FastAPI** 与 **python-can** 开发集中式 REST 服务，标准化车辆 **CAN 信号**读写，消除各团队冗余硬件部署。

### 全栈开发实习生 | 中国济南：[**普联软件股份有限公司**](https://www.pansoft.com) *2023年7月 - 2023年10月（3个月）*

1. **ERP 表单分类**：将表单分类从 5 类扩展至 15 类，并通过 **SMOTE** 解决类别不平衡问题，将少数类召回率由 **20% 提升至 80%**。
1. **报表生成性能优化**：分析慢速企业报表生成瓶颈，实施 **SQL/ORM** 查询调优与**连接池**优化。

## 项目经历

| 项目 | 简介 |
|---|---|
| **acpc**（[GitHub](https://github.com/Junxiao-Liao/acpc)） | 基于 ACP 的多 Harness Agent 编排器，提供 TUI、Electron 桌面端及 Web 远程控制界面。*（Rust、Axum、Electron、React、Podman）* |
| **lh**（[GitHub](https://github.com/Junxiao-Liao/lh)） | 轻量级 AI 编程 Agent Harness，支持 Lua 扩展系统与可选 Linux microVM 沙箱隔离。*（Rust、Lua、microsandbox、ACP）* |
| **Merge-Images**（[桌面端](https://github.com/Junxiao-Liao/Merge-Images)、[Web](https://github.com/Junxiao-Liao/Merge-Images-Web)、[模型](https://huggingface.co/jxxxll/scrollstitch-onnx)） | 跨平台桌面应用与 Web PWA，支持图片拼接及基于自研 ONNX 模型的长截图缝合。*（PyTorch/ONNX、C#、F#、Avalonia、React）* |
| **r-listener**（[GitHub](https://github.com/Junxiao-Liao/r-listener)） | 多租户无服务器音乐流媒体平台，配备边缘存储与 SQL 数据库。*（Cloudflare Workers、Hono、D1/R2、React）* |

## 技能

- **编程语言**：Python、TypeScript、Rust、C#、F#、C++、Lua、PHP
- **Web**：FastAPI、NestJS、Axum、ASP.NET、Hono；React、Electron、Avalonia；GraphQL、gRPC、REST
- **AI**：PyTorch、Transformers、PEFT（LoRA）、ONNX、scikit-learn；嵌入向量；Agent（ACP、MCP）
- **GPU 基础设施**：vLLM（多 LoRA、投机解码）、Triton、CUDA、llguidance
- **存储**：PostgreSQL（ltree、pgvector）、TimescaleDB、SQLite、Redis、Polars、Prefect、MinIO
- **DevOps**：Kubernetes、Docker/Podman、Linux（嵌入式 ARM、POSIX、Bash、systemd、CAN 总线）、CI/CD、Cloudflare Workers
