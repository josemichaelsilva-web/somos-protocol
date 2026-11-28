# 🚀 Hackathon & Accelerator Submission — SOMOS Access Protocol

## 📌 Project Title

SOMOS Access Protocol

---

## 📝 Short Description (Tagline / Elevator Pitch)

SOMOS Access Protocol unlocks real-world spaces through Solana credentials and ESP32 smart locks, executing instant on-chain revenue splits for wellness and hospitality.

---

## 📖 Long Description (Full Overview)

### The Vision & Problem

**SOMOS** is technology built to connect people, spaces, and possibilities—facilitating access, strengthening human connection, and supporting healthier, freer, and more conscious ways of living, caring, and learning.

Today, physical access and financial settlement in hospitality and wellness are broken. Guests—especially neurodivergent individuals and travelers seeking seamless autonomy—face sensory overload, rigid check-in lines, and manual front-desk friction. Meanwhile, property owners, therapists, and local practitioners lose 15%–30% to intermediaries and wait weeks for payouts.

### Our Solution

**SOMOS Access Protocol** bridges physical infrastructure (DePIN) with high-speed Solana smart contracts and hardened IoT security.

Using a Solana wallet as an autonomous key, users execute a single `unlock_and_split` instruction that:

1. **Validates On-Chain Credentials (`programs/somos-access`):** Verifies space ownership and access passes (`create_space`, `mint_pass`, `transfer_pass`) via Anchor PDAs.

2. **Executes Atomic Revenue Splits:** Distributes funds instantly on-chain across property hosts, wellness practitioners, and operators.

3. **Triggers Hardened DePIN Hardware (`relay-worker` + `esp32-smartlock`):** Emits a `ProofOfPresenceEvent` listened to directly via Solana `onLogs` (zero HTTP unlock endpoints), updating a live **Digital Twin** via WebSocket and triggering an **ESP32 solenoid lock** for 5 seconds via MQTT (protected by a 10-second TTL and a 20-signature circular Anti-Replay buffer).

### Real-World Pilot: SOMOS Milagres

SOMOS Access Protocol is being developed for a planned real-world pilot at **SOMOS Milagres**, in Alagoas, Brazil.

The pilot is intended to explore the integration of digital access, hospitality, and local wellness services in a real-world environment.

It will serve as an initial testing and validation phase, helping us evaluate the solution, identify opportunities for improvement, and establish a foundation for potential expansion to other venues and communities.

### 👩‍💼 Founder Story & Accelerator Readiness (Solo Submission)

**SOMOS Access Protocol** is founded, led, and submitted solo by **Samara Medino**—a postgraduate student, psychologist, systemic therapist, organizational/administrative manager, and autistic & ADHD (AuDHD) female entrepreneur raised in a family of visionary business builders.

Navigating hotels and public spaces as a neurodivergent person meant experiencing firsthand how rigid check-in bureaucracies and sensory barriers limit human autonomy. Over the years, Samara transformed her neurodivergence—pattern recognition, hyperfocus, and systemic empathy—into her core strategic leadership strength.

With technical collaboration from **José Michael** (Mechatronics Engineering) and **Talvanes Kauã dos Santos** (Cybersecurity) as external non-student contributors, the project combines human-centered organizational governance with full-stack Solana, IoT, and security engineering.

**I am actively applying for the accelerator program** to audit our smart contracts, scale our ESP32 hardware kit, and prepare the planned pilot at **SOMOS Milagres**. My goal is to validate the solution in a real-world environment and, subject to further development and deployment readiness, onboard our first venue and practitioners on Solana Mainnet.

---

## 🛠️ Tech Stack

- **Blockchain & Smart Contracts:** Solana (Devnet), Rust, Anchor Framework, `@solana/web3.js`
- **Frontend & Digital Twin:** React, Vite, Tailwind CSS, PWA, Solana Mobile Wallet Adapter (MWA), Vercel
- **DePIN Bridge & Cybersecurity:** Node.js, TypeScript, Solana `onLogs` Listener, WebSockets, MQTT (10s TTL), 20-Signature Circular Anti-Replay Buffer
- **Hardware / IoT:** ESP32 Microcontroller, C++ Firmware, Relay & Solenoid Smart Lock

---

## 🏆 Prize Tracks (Bounties)

- [x] **Main Track / Overall Prize**
- [x] **Solana Mobile Track** (Mobile-first PWA with Solana Mobile Wallet Adapter for frictionless physical unlocking)

---

## ✅ Final Submission Checklist (Sprint 4 — Sun 29/11, 11:00 AM)

- [ ] `.gitignore` verified (no `.env`, `node_modules/`, `target/`, `config.h`, or `*.json` keypairs exposed)
- [ ] `README.md` updated with final `[INSERT_DEVNET_PROGRAM_ID]` and `[INSERT_SOLSCAN_TX_LINKS]`
- [ ] Public GitHub repository link added to submission form
- [ ] 3-minute Demo & Pitch Video uploaded (unlisted YouTube / Loom / MP4) showing wallet unlock + Digital Twin + ESP32 solenoid actuation + Solscan proof
- [ ] Selected Bounties checked: **Overall**, **Solana Mobile** *(+ any additional sponsor track confirmed on platform)*
- [ ] Accelerator / Incubation interest marked **"Yes"** on the submission form
- [ ] Solo submission confirmed under **Samara Medino's** verified student account (with external technical collaborators credited in GitHub)
