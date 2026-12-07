// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export type PublicRuntimeConfig = {
  apiBaseUrl: string;
};

export const getPublicRuntimeConfig = (): PublicRuntimeConfig => ({
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "http://localhost:4000",
});
