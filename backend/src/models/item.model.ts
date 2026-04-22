import mongoose, { mongo } from "mongoose";

const itemSchema = new mongoose.Schema({
    householdId : {type: mongoose.Schema.Types.ObjectId, ref: "Household", required: true },
    addedBy:  {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    name: {type: String, required: true},
    category:{type: String, enum: ["produce", "dairy", "meat", "pantry", "frozen", "other"]},
    quantity: {type: Number, default: 1},
    expiryDate: {
        type: Date,
        required: true
    },
    status:{
        type: String,
        enum: ["fresh", "expiring-soon", "expired", "used", "wasted"],
        default: "fresh"
    }

},{timestamps: true})

// 🔁 Auto-calculate status before save
itemSchema.pre("save", function (next) {
 const now = new Date().getTime(); // Convert to timestamp
  const expiry = this.expiryDate.getTime(); // Convert to timestamp

  const diffDays = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) this.status = "expired";
  else if (diffDays <= 3) this.status = "expiring-soon";
  else this.status = "fresh";

//   next();
});

export default mongoose.model("Item", itemSchema);