// components/AddItemModal.tsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createItem } from "@/store/slices/itemSlice";
import { getItemStatus } from "../lib/getItemStatus";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select";

// const categories = [
//   "dairy",
//   "fruits",
//   "vegetables",
//   "meat",
//   "beverages",
//   "grains"
// ];

const categories = ["produce", "dairy", "meat", "pantry", "frozen", "other"]
const AddItemModal = () => {
  const dispatch = useDispatch<any>();

  const [form, setForm] = useState({
    name: "",
    category: "",
    expiryDate: "",
    quantity: 1
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();

    // 🧠 Auto status
    const status = getItemStatus(form.expiryDate);

    dispatch(
      createItem({
        ...form,
        status
      })
    );

    // reset form
    setForm({
      name: "",
      category: "",
      expiryDate: "",
      quantity: 1
    });
  };

  return (
    <div className="p-4 border rounded-xl">
      <h2 className="text-lg font-semibold mb-3">Add Item</h2>

      <form onSubmit={handleSubmit} className="space-y-3">

        <Input
          placeholder="Item Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
<Select
  value={form.category}
  onValueChange={(value) =>
    setForm({ ...form, category: value })
  }
>
  <SelectTrigger>
    <SelectValue placeholder="Select Category" />
  </SelectTrigger>
        <SelectContent>
  {categories.map((cat) => (
    <SelectItem key={cat} value={cat}>
      {cat}
    </SelectItem>
  ))}
</SelectContent>
</Select>

        <Input
          type="date"
          value={form.expiryDate}
          onChange={(e) =>
            setForm({ ...form, expiryDate: e.target.value })
          }
        />

        <Input
          type="number"
          min={1}
          value={form.quantity}
          onChange={(e) =>
            setForm({ ...form, quantity: Number(e.target.value) })
          }
        />

        <Button type="submit" className="w-full">
          Add Item
        </Button>
      </form>
    </div>
  );
};

export default AddItemModal;