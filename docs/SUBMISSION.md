SOMOS Access Protocol
SHORT DESCRIPTION (TAGLINE / ELEVATOR PITCH)
SOMOS Access Protocol unlocks real-world spaces through Solana on-chain credentials and ESP32 smart locks, executing instant 70/25/5% atomic revenue splits for wellness and hospitality.
LIVE LINKS & ON-CHAIN VERIFICATION (SOLANA DEVNET)
Live dApp (Production PWA): https://somos-protocol.vercel.app
Solana Devnet Program ID: (coloque aqui o link do deploy)
Verified unlock_and_split Transaction (Solscan Devnet): https://solscan.io/tx/V49Ah8Cd7kqfk7SzjfEkugwL7YJnxqSHf6h6k7Ck7x1BxsGtERnQ33LAo9hkbpaac2uHiHLKM9gjDL25qb6Eucr?cluster=devnet
GitHub Repository: https://github.com/josemichaelsilva-web/somos-protocol
LONG DESCRIPTION (FULL OVERVIEW)
The Vision & Problem
SOMOS is built to connect people, spaces, and possibilities—removing operational friction so physical environments support healthier, freer, and more autonomous ways of living and caring.
Today, physical access and financial settlement in hospitality and wellness are broken on both sides:
Marcador For Guests & Patients: Rigid front-desk check-ins, manual keys, and waiting lines create unnecessary friction—and become an acute sensory and accessibility barrier for neurodivergent individuals seeking autonomy.
Marcador For Hosts & Practitioners: Property owners, therapists, and local wellness providers lose 15%–30% to intermediaries and wait days or weeks for payouts and manual reconciliation.
Our Solution (On-Chain First DePIN)
SOMOS Access Protocol bridges physical infrastructure (DePIN) with high-speed Solana smart contracts and hardened IoT security—with zero critical authorization or financial logic in Web2 backends.
Using a Solana wallet as an autonomous key, a user executes a single unlock_and_split transaction on-chain that:
1. Validates On-Chain Credentials (programs/somos-access): Verifies space configuration (SpaceConfig PDA), pass ownership (AccessPass PDA), single-use state (is_used), and access time windows directly against the Solana Clock Sysvar (create_space, mint_pass, transfer_pass, unlock_and_split).
2. Executes Instant Atomic Splits (10,000 bps): Distributes payment in the same transaction across the practitioner (70%), space owner (25%), and protocol treasury (5%) via CPI—eliminating escrow delays and accounting friction.
3. Triggers Hardened DePIN Hardware (relay-worker + esp32-smartlock): Emits an immutable ProofOfPresenceEvent monitored directly via Solana RPC onLogs (zero HTTP unlock endpoints), updating a live Hardware Digital Twin (ESP32-MILAGRES-01) and dispatching MQTT commands to an ESP32 relay/solenoid smart lock (5-second pulse, protected by a 10-second TTL and a 20-signature circular Anti-Replay RAM buffer).
Real-World Pilot: SOMOS Milagres
SOMOS Access Protocol is being built for a planned real-world pilot at SOMOS Milagres (Alagoas, Brazil), integrating autonomous room access with local wellness and hospitality services.
Rather than starting as an abstract protocol, SOMOS Milagres serves as our Design Partner #1—allowing us to validate end-to-end UX, ESP32 hardware reliability, and on-chain split settlement in a live physical venue before scaling to partner clinics, coworking spaces, and boutique hospitality operators.
Founder Story & Accelerator Readiness (Solo Submission)
I am Samara Medino, solo founder and submitter of SOMOS Access Protocol—a postgraduate student, psychologist, systemic therapist, organizational manager, and autistic & ADHD (AuDHD) entrepreneur raised in a family of business builders.
Navigating hotels, clinics, and public spaces as a neurodivergent person meant experiencing firsthand how rigid check-in bureaucracies and sensory barriers strip away human autonomy. Over the years, I turned my neurodivergence—pattern recognition, hyperfocus, and systemic empathy—into my core leadership advantage.
With technical collaboration from external non-student contributors José Michael (Mechatronics Engineering) and Talvanes Kauã dos Santos (Cybersecurity), SOMOS combines human-centered governance with production-grade Solana, IoT, and security engineering.
I am actively applying for the accelerator program to:
1. Complete a security audit of the somos-access Rust/Anchor smart contract.
2. Industrialize and field-test the ESP32 smart lock hardware kit.
3. Launch our first live pilot at SOMOS Milagres and onboard our initial cohort of venues and practitioners onto Solana Mainnet.
TECH STACK
Marcador Blockchain & Smart Contracts: Solana (Devnet), Rust, Anchor Framework (PDAs, CPI, Clock Sysvar), pure @solana/web3.js client with manual Borsh serialization
Marcador Frontend & Digital Twin: React, Vite, TypeScript, Tailwind CSS, Mobile-First PWA, @solana/wallet-adapter-react (Phantom / Solflare), Vercel
Marcador DePIN Bridge & Cybersecurity: Node.js, TypeScript, Stateless Solana onLogs Listener, WebSockets, MQTT (10s TTL), 20-Signature Circular Anti-Replay Buffer
Marcador Hardware / IoT: ESP32 Microcontroller, C++ Firmware, Relay & Solenoid Smart Lock, Live Hardware Digital Twin
PRIZE TRACKS (BOUNTIES)
Marcador Main Track / Overall Prize
Marcador Solana Mobile Track (Mobile-first PWA designed for frictionless smartphone-to-door unlocking via Solana wallets)
