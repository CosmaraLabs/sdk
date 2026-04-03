async function connectWallet() {
  const provider = window.solana;

  if (provider?.isPhantom) {
    const res = await provider.connect();
    alert("Connected: " + res.publicKey.toString());
  } else {
    alert("Install Phantom Wallet!");
  }
}
