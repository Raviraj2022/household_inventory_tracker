// components/StatusBadges.tsx
import { useSelector } from "react-redux";

const StatusBadges = () => {
  const items = useSelector((state: any) => state.items.items);

  const counts = {
    fresh: items.filter(i => i.status === "fresh").length,
    expiring: items.filter(i => i.status === "expiring-soon").length,
    expired: items.filter(i => i.status === "expired").length
  };

  return (
    <div className="flex gap-3">
      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
        Fresh: {counts.fresh}
      </span>
      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full">
        Expiring: {counts.expiring}
      </span>
      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full">
        Expired: {counts.expired}
      </span>
    </div>
  );
};

export default StatusBadges;