// components/HouseholdDetails.tsx
import { useSelector, useDispatch } from "react-redux";
import { leaveHousehold } from "../store/slices/householdSlice";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const HouseholdDetails = () => {
  const { userInfo } = useSelector((state: any) => state.auth);
//   console.log(userInfo)
  const household = userInfo?.household;
  console.log(household)
const navigate = useNavigate();
  const dispatch = useDispatch<any>();

  return (
    <div className="p-4 border rounded-xl space-y-4">
      <h2 className="text-xl font-semibold">{household.name}</h2>

      <p>
        Invite Code:
        <span className="ml-2 font-bold">
          {household.inviteCode}
        </span>
      </p>

      <div>
        <h3 className="font-medium mb-2">Members</h3>
        <ul className="space-y-1">
          {household.members.map((m: any) => (
            <li key={m._id} className="text-sm">
              {m} 
            </li>
          ))}
        </ul>
      </div>

      <Button
        variant="destructive"
        onClick={() => dispatch(leaveHousehold())}
      >
        Leave Household
      </Button>
      <Button onClick={() => navigate("/shelf")}>
  Go to Inventory
</Button>
    </div>
  );
};

export default HouseholdDetails;