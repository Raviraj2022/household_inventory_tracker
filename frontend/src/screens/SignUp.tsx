// pages/SignUp.tsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "@/store/slices/authSlices";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state: any) => state.auth);
  const success = useSelector((state: any) => state.auth.success);


  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });


   useEffect(() => {
    if (success) {
      navigate("/sign-in") // 👈 go to SignIn
    }
  }, [success]);

  

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // console.log(form)
    dispatch(registerUser(form));
    
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <Card className="w-[400px] p-6 rounded-2xl shadow-md">
        <CardContent className="space-y-4">
          <h2 className="text-xl font-semibold text-center">Sign Up</h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              placeholder="Name"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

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
              {loading ? "Creating..." : "Sign Up"}
            </Button>
          </form>
          <p className="text-sm text-gray-600 text-center">
   have an account?{" "}
  <Link
    to="/sign-in"
    className="text-blue-600 font-medium hover:underline hover:text-blue-800 transition"
  >
    Sign In
  </Link>
</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUp;