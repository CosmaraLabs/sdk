import {
  Connection,
  Keypair,
  clusterApiUrl
} from "@solana/web3.js";

import {
  createMint,
  getOrCreateAssociatedTokenAccount,
  mintTo
} from "@solana/spl-token";

import dotenv from "dotenv";
dotenv.config();

const secret = Uint8Array.from(JSON.parse(process.env.PRIVATE_KEY));
const payer = Keypair.fromSecretKey(secret);

const connection = new Connection(process.env.RPC_URL || clusterApiUrl("devnet"));

(async () => {
  console.log("🚀 Creating Cosmara Token...");

  const mint = await createMint(
    connection,
    payer,
    payer.publicKey,
    null,
    9
  );

  console.log("✅ Token Mint Address:", mint.toBase58());

  const tokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    payer,
    mint,
    payer.publicKey
  );

  await mintTo(
    connection,
    payer,
    mint,
    tokenAccount.address,
    payer.publicKey,
    1000000000 * 10 ** 9
  );

  console.log("🔥 Supply minted to wallet!");
})();
