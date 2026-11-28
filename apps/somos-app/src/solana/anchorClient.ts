import { AnchorProvider, BN, Program, type Idl } from '@coral-xyz/anchor';
import { Connection, PublicKey, SystemProgram } from '@solana/web3.js';
import type { AnchorWallet } from '@solana/wallet-adapter-react';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const env = (import.meta as unknown as { env: Record<string, string | undefined> }).env;

export const USE_MOCK = env.VITE_USE_MOCK !== 'false';
export const PROGRAM_ID = new PublicKey(
  env.VITE_PROGRAM_ID || '11111111111111111111111111111111'
);

export const supabase: SupabaseClient | null =
  env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY
    ? createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY)
    : null;

export interface SplitConfig {
  providerBps: number;
  ownerBps: number;
  treasuryBps: number;
}

export interface AccessLogEvent {
  id: string;
  device_id: string;
  space_name: string;
  holder: string;
  tx_sig: string;
  solscan_url: string;
  amount_sol: number;
  split: {
    provider: number;
    owner: number;
    treasury: number;
  };
  pulse_seconds: number;
  timestamp: number;
}

export const getSolscanUrl = (txSig: string): string =>
  `https://solscan.io/tx/${txSig}?cluster=devnet`;

const generateMockSig = (): string => {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < 64; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const emitLocalUnlockEvent = (payload: AccessLogEvent): void => {
  window.dispatchEvent(new CustomEvent<AccessLogEvent>('somos:lock-opened', { detail: payload }));
};

export async function unlockAndSplitOnChain(params: {
  connection: Connection;
  wallet: AnchorWallet | undefined;
  idl?: Idl;
  spacePda?: PublicKey;
  passPda?: PublicKey;
  providerPubkey?: PublicKey;
  ownerPubkey?: PublicKey;
  treasuryPubkey?: PublicKey;
  deviceId: string;
  spaceName: string;
  amountSol: number;
  split: SplitConfig;
}): Promise<AccessLogEvent> {
  const {
    connection,
    wallet,
    idl,
    spacePda,
    passPda,
    providerPubkey,
    ownerPubkey,
    treasuryPubkey,
    deviceId,
    spaceName,
    amountSol,
    split,
  } = params;

  const holderStr = wallet?.publicKey.toBase58() || '7xK9mP4vQ2nR8sT1wY5zB3cF6hJ9kL2mN4pQ8rS3fA2';
  const providerAmount = Number(((amountSol * split.providerBps) / 10000).toFixed(4));
  const ownerAmount = Number(((amountSol * split.ownerBps) / 10000).toFixed(4));
  const treasuryAmount = Number((amountSol - providerAmount - ownerAmount).toFixed(4));

  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    const txSig = generateMockSig();
    const event: AccessLogEvent = {
      id: crypto.randomUUID(),
      device_id: deviceId,
      space_name: spaceName,
      holder: holderStr,
      tx_sig: txSig,
      solscan_url: getSolscanUrl(txSig),
      amount_sol: amountSol,
      split: {
        provider: providerAmount,
        owner: ownerAmount,
        treasury: treasuryAmount,
      },
      pulse_seconds: 5,
      timestamp: Math.floor(Date.now() / 1000),
    };
    emitLocalUnlockEvent(event);
    return event;
  }

  if (!wallet) {
    throw new Error('Connect a Solana wallet on Devnet first.');
  }
  if (!idl || !spacePda || !passPda || !providerPubkey || !ownerPubkey || !treasuryPubkey) {
    throw new Error('Missing Anchor IDL or Space/Pass PDAs. Update packages/shared-idl first.');
  }

  const provider = new AnchorProvider(connection, wallet, { commitment: 'confirmed' });
  const program = new Program(idl, provider);

  const txSig: string = await program.methods
    .unlockAndSplit()
    .accounts({
      holder: wallet.publicKey,
      spaceConfig: spacePda,
      accessPass: passPda,
      providerWallet: providerPubkey,
      ownerWallet: ownerPubkey,
      treasuryWallet: treasuryPubkey,
      systemProgram: SystemProgram.programId,
    })
    .rpc();

  const event: AccessLogEvent = {
    id: txSig,
    device_id: deviceId,
    space_name: spaceName,
    holder: wallet.publicKey.toBase58(),
    tx_sig: txSig,
    solscan_url: getSolscanUrl(txSig),
    amount_sol: amountSol,
    split: {
      provider: providerAmount,
      owner: ownerAmount,
      treasury: treasuryAmount,
    },
    pulse_seconds: 5,
    timestamp: Math.floor(Date.now() / 1000),
  };

  emitLocalUnlockEvent(event);
  return event;
}

export async function createSpaceOnChain(params: {
  connection: Connection;
  wallet: AnchorWallet | undefined;
  idl?: Idl;
  spaceId: string;
  deviceId: string;
  priceSol: number;
  providerPubkey: string;
  treasuryPubkey: string;
  split: SplitConfig;
}): Promise<{ txSig: string; solscanUrl: string }> {
  const { connection, wallet, idl, spaceId, deviceId, priceSol, providerPubkey, treasuryPubkey, split } = params;

  if (split.providerBps + split.ownerBps + split.treasuryBps !== 10000) {
    throw new Error('Split must equal exactly 10,000 basis points (100%).');
  }

  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const txSig = generateMockSig();
    return { txSig, solscanUrl: getSolscanUrl(txSig) };
  }

  if (!wallet || !idl) {
    throw new Error('Connect wallet and load Anchor IDL to create space on Devnet.');
  }

  const provider = new AnchorProvider(connection, wallet, { commitment: 'confirmed' });
  const program = new Program(idl, provider);
  const priceLamports = new BN(Math.round(priceSol * 1_000_000_000));

  const [spacePda] = PublicKey.findProgramAddressSync(
    [Buffer.from('space'), wallet.publicKey.toBuffer(), Buffer.from(spaceId)],
    PROGRAM_ID
  );

  const txSig: string = await program.methods
    .createSpace(spaceId, deviceId, priceLamports, split.providerBps, split.ownerBps, split.treasuryBps)
    .accounts({
      owner: wallet.publicKey,
      spaceConfig: spacePda,
      providerWallet: new PublicKey(providerPubkey),
      treasuryWallet: new PublicKey(treasuryPubkey),
      systemProgram: SystemProgram.programId,
    })
    .rpc();

  return { txSig, solscanUrl: getSolscanUrl(txSig) };
}