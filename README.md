# SOMOS Access Protocol 🔐☀️

> **Technology to connect people, spaces, and possibilities — unlocking real-world spaces through Solana credentials and ESP32 smart locks, executing instant on-chain revenue splits for wellness, hospitality, and real-world assets (RWA).**

[![Solana Devnet](https://shields.io)](https://solscan.io) [![Stack](https://shields.io)](#)


**🌐 Live PWA & Digital Twin:** `[INSERT_VERCEL_LINK]` | **🎥 3-Min Demo & Pitch:** `[INSERT_VIDEO_LINK]`

---

## 🌍 DePIN Summary

**SOMOS Access Protocol** is a Decentralized Physical Infrastructure Network (DePIN) designed to facilitate access, strengthen connections between people and spaces, and support healthier, freer, and more conscious ways of living, caring, learning, and growing.

Born from a neurodivergent founder’s lived experience with sensory friction and rigid check-in bureaucracies in hotels and physical venues, SOMOS turns a user's Solana wallet into a seamless, autonomous physical key.

Through a single on-chain transaction (`unlock_and_split`), our Anchor smart contract verifies the user's pass, executes **atomic revenue splits** across property stakeholders (hosts, therapists, operators, and RWA fractional investors), and emits a cryptographic `ProofOfPresenceEvent` that triggers an **ESP32 smart lock** (and live **Digital Twin**) in real time—with zero centralized HTTP unlock routes.

---

## ⚡ Why Solana vs. Web2?

| Feature | Traditional Web2 Access Control | SOMOS Access Protocol (Solana) |
|---|---|---|
| **Access & Autonomy** | Rigid front desks, manual check-ins, and centralized servers prone to downtime. | **Frictionless & Accessible:** Sub-second wallet verification unlocks doors autonomously—removing sensory and bureaucratic barriers. |
| **Security & Resilience** | Vulnerable centralized HTTP endpoints and static access codes. | **Zero HTTP Unlock Routes:** Direct on-chain `ProofOfPresenceEvent` listener + MQTT with 10s TTL, 20-signature Anti-Replay buffer, and hardware battery fail-safe on ESP32. |
| **Revenue & RWA Splits** | Slow bank settlements (D+15 to D+30) and opaque hotel pool accounting. | **Atomic Revenue Splits:** Instant, auditable on-chain distribution to property hosts, therapists, and fractional RWA shareholders inside the exact unlock transaction. |
| **Cost per Interaction** | High SaaS licensing fees + credit card/OTA intermediary cuts (15%–30%). | **Near-Zero Fees:** Solana transactions cost ~$0.00025, making micro-access (day passes, wellness rooms) economically viable. |
| **Interoperability** | Locked inside proprietary hotel/venue software silos. | **Composable Passes:** Transferable/verifiable on-chain credentials (`mint_pass`, `transfer_pass`) compatible with Solana Mobile Wallet Adapter. |

---

## 🏗️ System Architecture & Flows

### 1. End-to-End On-Chain & IoT Unlock Flow

```mermaid
sequenceDiagram
    autonumber
    participant User as User (Solana Mobile / PWA)
    participant Solana as Solana Program (Anchor)
    participant Relay as Node/TS Relay Worker
    participant Twin as Digital Twin (WebSocket)
    participant ESP as ESP32 Smart Lock (MQTT)

    User->>Solana: Signs unlock_and_split Tx
    Solana->>Solana: Validates Pass + Executes Atomic Split
    Solana-->>Relay: Emits ProofOfPresenceEvent (onLogs)
    Relay-->>Twin: Broadcasts Live State via WebSocket
    Relay->>ESP: Publishes Signed Payload via MQTT (TTL 10s)
    ESP->>ESP: Verifies Anti-Replay Buffer (20 Hashes)
    ESP->>ESP: Actuates Relay / Solenoid Lock for 5s
```

### 2. Monorepo & DePIN Architecture

```mermaid
graph TD
    subgraph Client Layer - Vercel PWA
        A[User Mobile View - MWA]
        B[Admin & Live Digital Twin]
    end

    subgraph On-Chain Layer - Solana Devnet
        C[programs/somos-access]
        D[4 Instructions: create_space, mint_pass, transfer_pass, unlock_and_split]
        E[ProofOfPresenceEvent]
        C --> D
        D --> E
    end

    subgraph Bridge & Cybersecurity Layer
        F[services/relay-worker]
        G[onLogs Listener + WS + MQTT TTL 10s]
        F --> G
    end

    subgraph Physical IoT Layer
        H[firmware/esp32-smartlock]
        I[20-Sig Anti-Replay + 5s Solenoid Pulse + Battery Fail-Safe]
        H --> I
    end

    A -->|Signs Tx| C
    E -->|Event Stream| F
    G -->|WebSocket| B
    G -->|MQTT| H
```

---

## 📂 Monorepo Structure

```text
somos-access-protocol/
├── programs/
│   └── somos-access/          # Rust/Anchor smart contract (PDAs, 4 instructions, ProofOfPresenceEvent)
├── packages/
│   └── shared-idl/            # Shared Anchor IDL & TypeScript types
├── apps/
│   └── somos-app/             # React + Vite + Tailwind PWA (Solana Mobile MWA + Live Digital Twin)
├── services/
│   └── relay-worker/          # Node/TS onLogs listener, WebSocket server & MQTT publisher (TTL 10s)
├── firmware/
│   └── esp32-smartlock/       # C++ ESP32 firmware (Wi-Fi, MQTT, 20-hash Anti-Replay buffer, 5s relay pulse)
└── docs/                      # Timed pitch script & hackathon/accelerator submission docs
```

---

## 🧪 Running Anchor Tests

1. **Install dependencies:**

   ```bash
   yarn install
   ```

2. **Build the Solana program:**

   ```bash
   anchor build
   ```

3. **Run the test suite:**

   ```bash
   anchor test
   ```

---

## 🔗 On-Chain Deployment Proofs (Solana Devnet)

- **Program ID:** `[INSERT_DEVNET_PROGRAM_ID]`
- **Space Creation & Pass Mint Tx:** `[INSERT_SOLSCAN_TX_LINKS]`
- **Unlock & Instant Revenue Split Tx (`ProofOfPresenceEvent`):** `[INSERT_SOLSCAN_TX_LINKS]`

---

## 👥 Team & Leadership

- **Samara Medino — Founder, Product & Vision:** Psychologist, systemic therapist, organizational/administrative manager, and neurodivergent (AuDHD) entrepreneur raised in a family of visionary business builders—connecting human behavior, neuro-inclusive accessibility, and real-world hospitality/wellness operations.
- **Diego Catharin — Software Engineer (On-Chain & Full-Stack):** Architecting the Rust/Anchor smart contracts (`programs/somos-access`), PDAs, IDL integration, and on-chain logic.
- **José Michael — Mechatronics Engineer (IoT & Hardware):** Developing the `esp32-smartlock` firmware, solenoid/relay actuation, and hardware-to-blockchain relay pipeline.
- **Talvanes Kauã dos Santos — Cybersecurity:** Hardening the DePIN bridge with zero-HTTP unlock architecture, 10-second MQTT TTL, and 20-signature circular Anti-Replay protection.

## 🌱 Real-World Pilot: The SOMOS Milagres Project

**SOMOS Milagres** is a planned real-world pilot project in Praia do Toque, São Miguel dos Milagres, Alagoas, Brazil.

Designed as an initial testing environment for SOMOS Access Protocol, the pilot aims to explore the integration of digital access, hospitality, and wellness services.

The pilot will help validate the protocol's real-world use cases, identify opportunities for improvement, and establish a foundation for potential expansion to other venues and communities.

SOMOS Access Protocol is being developed with a long-term vision of connecting people, spaces, and services through accessible and intelligent technology.
