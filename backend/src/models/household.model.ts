import mongoose from "mongoose";

const houseHoldSchema = new mongoose.Schema({
name: {type : String, required: true, minlength:3, maxlength: 30},
inviteCode: {type: String, unique: true, uppercase: true, minlength: 6, maxlength: 6},
members: [{type: mongoose.Schema.Types.ObjectId, ref: "User"}],
wasteScore : {type : Number, default: 0, min: 0, max: 100}
},{timestamps: true})

const Household = mongoose.model("Household", houseHoldSchema);
export default Household;