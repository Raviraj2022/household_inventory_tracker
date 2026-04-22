// pages/Household.tsx
import { useSelector } from "react-redux";
import CreateHousehold from "@/components/CreateHousehold";
import JoinHousehold from "@/components/JoinHousehold";
import HouseholdDetails from "../components/HouseholdDetails";
import { Button } from "@/components/ui/button";
// import { useNavigate } from "react-router-dom";

const Household = () => {
  const { userInfo } = useSelector((state: any) => state.auth);
   console.log(userInfo); 

  return (
    <div className="p-6">
      {!userInfo?.household ? (
        <div className="space-y-6">
          <CreateHousehold />
          <JoinHousehold />
        </div>
      ) : (
        <HouseholdDetails />
      )}
      
    </div>
  );
};

export default Household;