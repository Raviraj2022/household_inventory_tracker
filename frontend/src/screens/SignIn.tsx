// pages/SignIn.tsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/store/slices/authSlices";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";


const SignIn = () => {
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state: any) => state.auth);
  const { userInfo } = useSelector((state: any) => state.auth);

  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const res = dispatch(loginUser(form));
    alert(res)
  };

  useEffect(() => {
    if (userInfo?.token) {
      navigate("/"); // 👈 go to Home
    }
  }, [userInfo]);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <Card className="w-[400px] p-6 rounded-2xl shadow-md">
        <CardContent className="space-y-4">
          <h2 className="text-xl font-semibold text-center">Sign In</h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              placeholder="Email"
              type="email"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <Input
              placeholder="Password"
              type="password"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <Button className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          <p className="text-sm text-gray-600 text-center">
  Don't have an account?{" "}
  <Link
    to="/sign-up"
    className="text-blue-600 font-medium hover:underline hover:text-blue-800 transition"
  >
    Sign up
  </Link>
</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignIn;