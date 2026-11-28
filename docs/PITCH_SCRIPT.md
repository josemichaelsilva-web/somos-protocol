# 🎤 Pitch Script — SOMOS Access Protocol (180 Seconds)

**Target Duration:** 3:00 (180 seconds)  
**Language:** Spoken in Portuguese (PT-BR) with English Subtitles  
**Tone:** Authentic, clear, human-centered, technically sharp.

---

### [0:00 – 0:30] The Pain (30s)

"As a neurodivergent founder, arriving at a hotel or wellness space after a long trip used to mean exhausting check-in bureaucracies, high sensory load, and locked doors waiting on manual front desks. True accessibility and autonomy in physical spaces are still missing.

At the same time, behind the scenes, local hosts and wellness practitioners wait weeks for payouts while losing up to 30% to centralized intermediaries. Physical access and revenue in hospitality and wellness are still inaccessible, slow, and stuck in Web2."

---

### [0:30 – 1:00] The Solution + Why Solana (30s)

"Meet **SOMOS Access Protocol**—technology to connect people, spaces, and possibilities. It’s a DePIN protocol that unlocks real-world spaces using Solana credentials and ESP32 smart locks, while executing instant on-chain revenue splits.

Why Solana? Because unlocking a physical door cannot wait minutes or cost dollars in gas fees. With Solana’s sub-second finality, a single transaction verifies the guest's pass, splits the payment instantly between host, practitioner, and operator, and emits a cryptographic Proof-of-Presence event—with zero centralized HTTP backdoors."

---

### [1:00 – 2:20] Live Demo Walkthrough (80s)

"Let’s see it working end-to-end.

Here in our React PWA, designed for **Solana Mobile Wallet Adapter**, a user connects their wallet with zero crypto jargon blocking the experience and selects their booked space at SOMOS.

*[Action: Tap 'Unlock Space' and approve wallet signature]*

As soon as `unlock_and_split` is confirmed on Solana Devnet, our Anchor program executes the atomic revenue split and emits a `ProofOfPresenceEvent`.

Our Node relay worker listens directly to Solana logs—updating our live **Digital Twin** via WebSocket and sending a signed MQTT command with a 10-second TTL to our **ESP32 microcontroller**.

*[Action: Show Digital Twin + ESP32 Relay/Solenoid actuating for 5s + Solscan proof]*

Protected by a 20-signature Anti-Replay buffer, the physical lock actuates for 5 seconds in real time—and on Solscan, the revenue split is already settled."

---

### [2:20 – 3:00] Real-World Pilot (SOMOS Milagres) & Solo Leadership (40s)

"This is more than a hackathon prototype. **SOMOS Access Protocol** is being developed for a planned pilot at **SOMOS Milagres**, an ecosystem in Alagoas, Brazil, connecting hospitality, integrative health, and conscious living.

The pilot will allow us to explore and validate the solution in a real-world environment, creating a foundation for future improvements and potential expansion to other spaces and communities.

As the solo founder and submitter, I combine female strategic leadership in psychology, systemic therapy, and organizational management with technical collaboration from José Michael in mechatronics engineering, Solana, and IoT, and Talvanes Kauã dos Santos in cybersecurity.

This is **SOMOS Access Protocol**—a vision of the future that begins with an idea, grows stronger through connections, and becomes real when the right people come together to build it. Thank you."
