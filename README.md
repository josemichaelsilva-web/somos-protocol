# SOMOS Access Protocol 🔐☀️

> **Unlocking real-world spaces through Solana credentials and ESP32 smart locks, executing instant on-chain revenue splits for wellness and hospitality.**

[![Solana Devnet](https://shields.io)](https://solscan.io)
[![Stack](https://shields.io)]()

## 🌍 DePIN Summary
**SOMOS Access Protocol** is a Decentralized Physical Infrastructure Network (DePIN) designed for modern hospitality, wellness retreats, and shared cultural spaces. 

Instead of relying on physical keys, centralized front desks, or fragmented booking intermediaries, SOMOS turns a user's Solana wallet into a verifiable physical key. When a guest, patient, or member books a stay or session, an on-chain credential validates their access rights, triggers an **ESP32-powered smart lock** in real time, logs the entry, and executes **automated, instant revenue splits** between property owners, service providers, and local operators.

---

## ⚡ Why Solana vs. Web2?

| Feature | Traditional Web2 Access Control | SOMOS Access Protocol (Solana) |
| :--- | :--- | :--- |
| **Access Verification** | Centralized servers prone to downtime and manual check-ins. | **Trustless & Instant:** Sub-second cryptographic signature verification on-chain. |
| **Revenue Distribution** | Slow bank settlements (D+15 to D+30) and manual accounting. | **Atomic Revenue Splits:** Instant on-chain distribution to hosts, therapists, and operators upon booking/access. |
| **Cost per Interaction** | High SaaS licensing fees + credit card/intermediary cuts (15%–30%). | **Near-Zero Fees:** Solana transactions cost ~\$0.00025, making micro-access viable. |
| **Interoperability** | Locked inside proprietary hotel/gym software silos. | **Composable Credentials:** Passes can integrate across partner venues, events, and Solana Mobile wallets. |
| **Auditability** | Editable private databases susceptible to tampering. | **Immutable Audit Trail:** Verifiable access and payout proofs anchored on Solana + indexed on Supabase. |

---

## 🏗️ System Architecture & Flows

### 1. User Access & Hardware Unlock Flow
```mermaid
sequenceDiagram
    autonumber
    participant User as Guest / Member (Solana Mobile)
    participant App as SOMOS Web/Mobile Client
    participant Solana as Solana Program (Anchor)
    participant DB as Supabase (Realtime & Logs)
    participant ESP as ESP32 Smart Lock

    User->>App: Connects Wallet & Requests Access
    App->>Solana: Verifies Credential & Triggers Access Tx
    Solana-->>App: Confirms Valid Pass + Executes Split
    App->>DB: Logs Verified Access Event (Tx Signature)
    DB-->>ESP: Pushes Unlock Signal (Realtime/WebSocket)
    ESP->>ESP: Actuates Physical Relay / Lock Opens
```

### 2. Monorepo & DePIN Architecture
```mermaid
graph TD
    subgraph Client Layer
        A[Solana Mobile / Web App]
    end

    subgraph On-Chain Layer - Solana Devnet
        B[Anchor Smart Contract]
        C[Credential Validation]
        D[Instant Revenue Split Vaults]
        B --> C
        B --> D
    end

    subgraph Off-Chain & Indexing
        E[Supabase Auth & Access Logs]
    end

    subgraph Physical IoT Layer
        F[ESP32 Microcontroller]
        G[Smart Lock Actuator]
        F --> G
    end

    A -->|Signs Tx| B
    B -->|Emits Event| E
    E -->|Triggers Command| F
```

---

## 📂 Monorepo Structure
```text
somos-access-protocol/
├── programs/              # Solana Anchor smart contracts (Rust)
│   └── somos-access/      # Credential check & revenue split logic
├── app/                   # Frontend / Solana Mobile compatible client
├── firmware/              # ESP32 C++/Arduino smart lock controller
├── supabase/              # Database schema, edge functions & realtime triggers
└── docs/                  # Pitch script & hackathon submission materials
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
3. **Run the test suite on localnet/devnet:**
   ```bash
   anchor test
   ```

---

## 🔗 On-Chain Deployment Proofs (Solana Devnet)

* **Program ID:** `[INSERT_DEVNET_PROGRAM_ID]`
* **Credential Verification & Unlock Tx:** `[INSERT_SOLSCAN_TX_LINKS]`
* **Automated Revenue Split Tx:** `[INSERT_SOLSCAN_TX_LINKS]`

---

## 🌱 Real-World Pilot: SOMOS Milagres
Built to power the **SOMOS Milagres** ecosystem in Alagoas, Brazil—integrating boutique hospitality, integrative health/wellness clinics, and local cultural experiences under a single seamless physical access and fair-revenue protocol.
