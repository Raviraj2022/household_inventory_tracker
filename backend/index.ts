// console.log("Hello via Bun!");
import express from "express"
import dotenv from "dotenv";
import connectDB from "./src/util/db";
import userRoutes from "./src/routes/auth.routes"
import houseHoldRoutes from "./src/routes/household.routes"
import itemRoutes from "./src/routes/item.routes"
import cors from "cors"
dotenv.config();
const app = express();
// const app. = express();
app.use(cors())
app.use(express.json());

connectDB();
app.use("/api/auth", userRoutes);
app.use("/api/house-hold", houseHoldRoutes)
app.use("/api/items", itemRoutes)


app.listen(5000, () => {
  console.log("Server running on port 5000");
});