// components/Navbar.tsx
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "@/store/slices/authSlices";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const { userInfo } = useSelector((state: any) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/sign-in");
  };

  const memberCount = userInfo?.household?.members?.length || 0;

  return (
    <nav className="flex justify-between items-center px-6 py-3 shadow-sm bg-white">

      {/* 🔷 Logo */}
      <Link to="/" className="text-xl font-bold">
        ShelfLife
      </Link>

      {/* 🔷 Right Section */}
      <div className="flex items-center gap-4">

        {!userInfo ? (
          <>
            <Link to="/sign-in">
              <Button variant="outline">Login</Button>
            </Link>

            <Link to="/sign-up">
              <Button>Sign Up</Button>
            </Link>
          </>
        ) : (
          <>
            {/* 👤 User Name */}
            <span className="text-sm font-medium">
              Hi, {userInfo.name}
            </span>

            {/* 🏠 Household Members */}
            {userInfo.household && (
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                Members: {memberCount}
              </span>
            )}

            {/* 🚪 Logout */}
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          </>
        )}

      </div>
    </nav>
  );
};

export default Navbar;