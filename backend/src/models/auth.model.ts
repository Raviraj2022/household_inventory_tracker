import mongoose from "mongoose";


// {
//   _id: ObjectId,
//   name: String,           // required, 2-30 chars
//   email: String,          // required, unique
//   password: String,       // hashed, min 6 chars
//   householdId: ObjectId,  // nullable
//   createdAt: Date
// }
const userSchema = new mongoose.Schema({
    name:{type: String, required: true, minlength: 3, maxlength: 30},
    email: {type: String, required: true, unique: true},
    password:{type: String, required: true, minlength: 6},
    role: { type: String, enum: ["member", "admin"], default: "member" },
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household"},
    createdAt: {type: Date, default: Date.now}
},{timestamps: true})

const User = mongoose.model("User", userSchema);
export default User;