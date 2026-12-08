<div align="center">

<a href="https://github.com/TheVicky1/Safai_OS">
  <img src="https://raw.githubusercontent.com/TheVicky1/Safai_OS/main/assets/safai-logo.png" alt="SafaiOS - Civic Waste Intelligence & Municipal Operating System" width="420" />
</a>

<h1>SafaiOS Official Wiki</h1>

**The Intelligence Behind Cleaner Cities**  
*Detect. Act. Verify.*

<br />

[![CI](https://img.shields.io/github/actions/workflow/status/TheVicky1/Safai_OS/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/TheVicky1/Safai_OS/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-00c853.svg?style=for-the-badge)](https://github.com/TheVicky1/Safai_OS/blob/main/LICENSE)
[![Python 3.11](https://img.shields.io/badge/Python-3.11-3776AB.svg?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688.svg?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React 19](https://img.shields.io/badge/React-19-20232A.svg?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![YOLO11s](https://img.shields.io/badge/YOLO-11s-00599C.svg?style=for-the-badge&logo=ultralytics&logoColor=white)](https://github.com/ultralytics/ultralytics)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_17-3ECF8E.svg?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Contributions Welcome](https://img.shields.io/badge/Contributions-Welcome-0e8a16.svg?style=for-the-badge)](Contributor-Guide-and-Good-First-Issues)

</div>

---

## 🌟 What is SafaiOS?

**SafaiOS** is an open-source **Civic Waste Intelligence & Municipal Operating System** for **smart city sanitation**, **AI waste detection**, and **verifiable urban cleanup accountability**. It connects citizens, municipal sanitation fleets, and city administrators through a full-stack platform combining **YOLO11s computer vision**, a **FastAPI REST backend**, **React 19 + TypeScript portals**, and a **zero-trust Supabase PostgreSQL / PostGIS database**.

Traditional civic complaint portals fail because reports vanish into administrative voids or get closed as **ghost cleanups** without visual proof. SafaiOS solves this with **end-to-end proof-of-work verification**:

- **Real-Time AI Waste Detection**: Automated street-litter localization and 5-class material categorization powered by **Ultralytics YOLO11s** (`768px` inference pipeline trained on `10,000+` curated images).
- **Three Role-Based Web Portals**: Dedicated **Citizen**, **Driver**, and **Admin** React 19 + TypeScript applications sharing a unified design system (`Application/Shared`).
- **Deterministic Fleet Dispatch**: Single-active-assignment enforcement and geospatial duplicate clustering via FastAPI and PostGIS.
- **Dual-Actor Visual Verification**: Before-and-after cleanup evidence verified by the reporting citizen, backed by a 7-day administrative escalation window and strict anti-self-verification guards.
- **Immutable Civic Rewards**: Idempotent **Safai Coins** ledger rewarding verified civic participation without double-spend risk.

---

## 🧭 Wiki Table of Contents

### 🏛️ Architecture & Core Platform
| Page | Focus & Key Topics |
| :--- | :--- |
| 1. [**Vision & Civic Impact**](Vision-and-Civic-Impact) | Urban sanitation bottlenecks, smart city accountability, UN SDGs, Swachh Bharat alignment |
| 2. [**System Architecture**](System-Architecture) | React 19 portals, FastAPI backend, YOLO11s inference service, Supabase PostgreSQL/PostGIS |
| 3. [**Computer Vision & YOLO11s**](Computer-Vision-and-YOLO11s) | `E001`-`E004` model evolution, `768px` preprocessing, 5-class taxonomy, `SafaiOS_Dataset_v10k` |
| 4. [**Database & Security Foundation**](Database-and-Security-Foundation) | 16 relational tables, 100% Row-Level Security (RLS), private storage buckets, RBAC |
| 5. [**Incident Lifecycle & Verification**](Incident-Lifecycle-and-Verification) | State machine transitions, proof-of-work evidence, anti-self-verification, 7-day escalation |
| 6. [**Safai Coins & Civic Ledger**](Safai-Coins-and-Civic-Ledger) | Idempotent reward ledger, double-spend prevention, municipal utility redemption |

### 🛠️ Developer & Contributor Hub
| Page | Focus & Key Topics |
| :--- | :--- |
| 7. [**Contributor Guide & Good First Issues**](Contributor-Guide-and-Good-First-Issues) | Start here: `good first issue`, `up-for-grabs`, `hacktoberfest`, branching, PR checklist |
| 8. [**Local Development & Environment Setup**](Local-Development-and-Environment-Setup) | Windows (WSL 2), macOS, and Linux setup for Python, FastAPI, React/Vite, and Supabase |
| 9. [**Testing & Quality Gates**](Testing-and-Quality-Gates) | Pytest ML & Backend suites, pgTAP database tests, Vitest UI tests, secret-scan & link-check |
| 10. [**Troubleshooting & FAQ**](Troubleshooting-and-FAQ) | Docker, WSL 2, Python `.venv`, PyTorch, FastAPI, and Supabase migration fixes |

---

## 🚀 Why Contribute to SafaiOS?

SafaiOS is engineered to be welcoming for first-time contributors and seasoned open-source maintainers alike:

- ⚡ **Zero-Database Local Testing**: Run the Python ML and FastAPI tests immediately in `.venv` without provisioning cloud services or local Docker containers.
- 🎯 **Well-Scoped Issues**: Browse curated [`good first issue`](https://github.com/TheVicky1/Safai_OS/labels/good%20first%20issue), [`up-for-grabs`](https://github.com/TheVicky1/Safai_OS/labels/up-for-grabs), and [`hacktoberfest`](https://github.com/TheVicky1/Safai_OS/labels/hacktoberfest) tasks across Python, FastAPI, React, TypeScript, Computer Vision, PostgreSQL, and CI/CD.
- 🛡️ **Automated Quality Gates**: Fast feedback from Pytest, Vitest, Flake8/Black, secret scanning, and markdown link validation on every pull request.
- 🌍 **Real-World Civic Impact**: Every merged PR strengthens open-source municipal infrastructure for cleaner cities.

👉 **Ready to make your first PR?** Start with the [**Contributor Guide & Good First Issues**](Contributor-Guide-and-Good-First-Issues) or jump straight into [open issues](https://github.com/TheVicky1/Safai_OS/issues).

---

## 🔍 Platform Specifications

| Attribute | Specification |
| :--- | :--- |
| **Repository** | [`TheVicky1/Safai_OS`](https://github.com/TheVicky1/Safai_OS) |
| **Backend API** | FastAPI (Python 3.11) with bearer auth, RBAC, rate limiting, and structured logging |
| **Frontend Portals** | React 19 + TypeScript + Vite (`Citizen`, `Driver`, `Admin`, and `Shared` design system) |
| **Vision Model** | Ultralytics YOLO11s (`768px`, confidence `0.25`, NMS IoU `0.60`, `E002` production checkpoint) |
| **Dataset Scale** | `SafaiOS_Dataset_v10k` (`10,000+` audited street-waste images) |
| **Waste Classes** | Plastic Bottle, Plastic Wrapper / Bag, Paper / Cardboard, Glass Bottle / Container, Metal Can |
| **Database Engine** | PostgreSQL 17 + PostGIS (Supabase local & cloud stack) |
| **Security Model** | Row-Level Security (RLS) on 100% of tables, private media buckets, secret-scan CI |
| **License** | MIT License |

---

<div align="center">

**SafaiOS - The Intelligence Behind Cleaner Cities.**  
[GitHub Repository](https://github.com/TheVicky1/Safai_OS) · [Good First Issues](https://github.com/TheVicky1/Safai_OS/labels/good%20first%20issue) · [Up for Grabs](https://github.com/TheVicky1/Safai_OS/labels/up-for-grabs) · [Discussions](https://github.com/TheVicky1/Safai_OS/discussions)

</div>
