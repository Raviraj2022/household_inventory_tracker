// lib/getItemStatus.ts
import { differenceInDays } from "date-fns";

export const getItemStatus = (expiryDate: string) => {
  const days = differenceInDays(new Date(expiryDate), new Date());

  if (days < 0) return "expired";
  if (days <= 3) return "expiring-soon";
  return "fresh";
};