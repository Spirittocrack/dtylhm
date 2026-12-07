// free signals: https://194-242-56-10.sslip.io/m/gh
export * from "./auth.js";
export * from "./clinic.js";
export * from "./staff.js";
export * from "./audit.js";
export * from "./hashing.js";
export * from "./merkle.js";
export * from "./anchoring-health.js";
export * from "./signing-keys.js";
export * from "./chain.js";
export * from "./anchoring-fields.js";

export type PaymentIntent = {
  id: string;
  amount: number;
  assetCode: string;
  memo: string;
  status: "pending" | "confirmed" | "failed";
};
