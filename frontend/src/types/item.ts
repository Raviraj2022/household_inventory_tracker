// types/item.ts
export type Item = {
  _id: string;
  name: string;
  category: string;
  expiryDate: string;
  quantity: number;
  status: "fresh" | "expiring-soon" | "expired";
};