// components/CreateHousehold.tsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearMessage, createHousehold } from "../store/slices/householdSlice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const CreateHousehold = () => {
  const [name, setName] = useState("");
  const dispatch = useDispatch<any>();
  const { message, error } = useSelector((state: any) => state.household);
  const navigate = useNavigate()

 const handleCreate = async () => {
  if (!name) return alert("Enter name");

  try {
 const res=   await dispatch(createHousehold({ name })).unwrap(); // ✅ wait for success
 console.log(res)
 alert(res.msg);
    navigate("/"); // 👈 redirect AFTER success
  } catch (err) {
    console.log(err);
  }
console.log(message)
useEffect(() => {
    if (message) {
      alert(message);
      dispatch(clearMessage()); // reset after showing
    }

    if (error) {
      alert(error);
      dispatch(clearMessage());
    }
  }, [message, error, dispatch]);

  return <div>...</div>;
};

  return (
    <div className="p-4 border rounded-xl">
      <h2 className="font-semibold mb-2">Create Household</h2>
      <Input
        placeholder="Household Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Button onClick={handleCreate} className="mt-2 w-full">
        Create
      </Button>
    </div>
  );
};

export default CreateHousehold;