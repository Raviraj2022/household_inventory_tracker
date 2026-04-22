import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APITester } from "./APITester";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignIn from "./screens/SignIn";
import SignUp from "./screens/SignUp";
import ProtectedRoute from "./components/ProtectedRoute";
import { Shelf } from "./screens/Shelf";
import Household from "./screens/Household";
import Navbar from "./components/Navbar";
import { Toaster } from "sonner";

export function App() {
  return (
  <>
   <Toaster richColors position="top-right" />
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />

         <Route
    path="/"
    element={
      <ProtectedRoute>
        {/* <Home /> */}

        <Household/>
      </ProtectedRoute>
    }
  />
    <Route
    path="/shelf"
    element={
      <ProtectedRoute>
        {/* <Home /> */}

        <Shelf/>
      </ProtectedRoute>
    }
  />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
