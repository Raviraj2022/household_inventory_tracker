// components/JoinHousehold.tsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { joinHousehold } from "../store/slices/householdSlice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const JoinHousehold = () => {
  const [code, setCode] = useState("");
  const dispatch = useDispatch<any>();
  const navigate = useNavigate()
const handleJoinHousehold = async () => {
  if (!code) return alert("Enter code");

  try {
    await dispatch(joinHousehold({inviteCode: code })).unwrap(); // ✅ wait for success
    navigate("/"); // 👈 redirect AFTER success
  } catch (err) {
    console.log(err);
  }
};
  return (
    <div className="p-4 border rounded-xl">
      <h2 className="font-semibold mb-2">Join Household</h2>
      <Input
        placeholder="Enter Invite Code"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
      />
      <Button
        onClick={handleJoinHousehold}
        className="mt-2 w-full"
      >
        Join
      </Button>
    </div>
  );
};

export default JoinHousehold;