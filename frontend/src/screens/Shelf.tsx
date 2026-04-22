// pages/Shelf.tsx
import { useDispatch, useSelector } from "react-redux";
import ItemCard from "@/components/ItemCard";
import Filters from "@/components/Filters";
import StatusBadges from "@/components/StatusBadges";
import { useEffect } from "react";
import { fetchItems } from "@/store/slices/itemSlice";
import AddItemModal from "../components/AddItemModal";

export const Shelf = () => {
    const dispatch = useDispatch<any>();
  const { loading } = useSelector((state: any) => state.items);
  const { items, filter, sort } = useSelector((state: any) => state.items);

  useEffect(() => {
    dispatch(fetchItems()); // 👈 API CALL TRIGGER
  }, []);
  // console.log("items : ", items)
  let filtered = [...items];
  // Filter
  if (filter !== "all") {
    filtered = filtered.filter(i => i.status === filter);
  }

  // Sort
  if (sort === "expiry") {
    filtered.sort(
      (a, b) =>
        new Date(a.expiryDate).getTime() -
        new Date(b.expiryDate).getTime()
    );
  }

  if (sort === "category") {
    filtered.sort((a, b) => a.category.localeCompare(b.category));
  }
  // console.log(filtered);
if (loading) return <p>Loading...</p>;
  return (
    <div className="p-6 space-y-4">
      <StatusBadges />
      <Filters />
      <AddItemModal/>
      <div className="grid md:grid-cols-3 gap-4">
        {filtered.map(item => (
          <ItemCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
};

// export Home;