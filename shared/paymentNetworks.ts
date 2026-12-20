export const GM_PAY_NETWORKS = ["tron", "ethereum", "bsc", "polygon", "solana", "aptos", "plasma"] as const;
export type GmPayNetwork = (typeof GM_PAY_NETWORKS)[number];

export const GM_PAY_NETWORK_LABELS: Record<GmPayNetwork, string> = {
  tron: "TRON（TRC20）",
  ethereum: "Ethereum（ERC20）",
  bsc: "BNB Smart Chain（BEP20）",
  polygon: "Polygon",
  solana: "Solana",
  aptos: "Aptos",
  plasma: "Plasma",
};

/** Short chain names used in payment method dropdowns, e.g. "USDT (TRON)". */
export const GM_PAY_NETWORK_SHORT_LABELS: Record<GmPayNetwork, string> = {
  tron: "TRON",
  ethereum: "Ethereum",
  bsc: "BSC",
  polygon: "Polygon",
  solana: "Solana",
  aptos: "Aptos",
  plasma: "Plasma",
};
