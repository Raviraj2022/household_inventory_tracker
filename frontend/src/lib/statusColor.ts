// utils/statusColor.ts
export const getStatusColor = (status: string) => {
  switch (status) {
    case "fresh":
      return "bg-green-100 text-green-700";
    case "expiring-soon":
      return "bg-yellow-100 text-yellow-700";
    case "expired":
      return "bg-red-100 text-red-700";
    default:
      return "";
  }
};