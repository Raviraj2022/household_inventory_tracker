// components/Filters.tsx
import { useDispatch } from "react-redux";
import { setFilter, setSort } from "@/store/slices/itemSlice";

const Filters = () => {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-4 mb-4">

      <select
        onChange={(e) => dispatch(setFilter(e.target.value))}
        className="border p-2 rounded"
      >
        <option value="all">All</option>
        <option value="fresh">Fresh</option>
        <option value="expiring-soon">Expiring Soon</option>
        <option value="expired">Expired</option>
      </select>

      <select
        onChange={(e) => dispatch(setSort(e.target.value))}
        className="border p-2 rounded"
      >
        <option value="expiry">Sort by Expiry</option>
        <option value="category">Sort by Category</option>
      </select>

    </div>
  );
};

export default Filters;