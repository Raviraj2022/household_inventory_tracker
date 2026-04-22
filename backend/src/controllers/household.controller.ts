import User from "../models/auth.model";
import Household from "../models/household.model";
// import householdModel from "../models/household.model";
import { generateInviteCode } from "../util/generateInviteCode";
import type {Request, Response} from "express"



export const createHouseHold = async(req:Request, res: Response)=>{
    try {
        const {name} = req.body;
        const userId = req.user._id;

        let inviteCode;
        let exist: boolean = true;

        while(exist){
            inviteCode = generateInviteCode();
            exist = await Household.findOne({inviteCode})
        }

        const household = await Household.create({
      name,
      inviteCode,
      members: [userId]
    });

    await User.findByIdAndUpdate(userId, {
      householdId: household._id
    });
    res.json({household, msg:"Household has been created..."})
    } catch (error) {
         console.log(error);
    res.status(500).json({ msg: "Error creating household.." });
    }
}


export const joinHousehold = async (req: Request, res: Response) => {
  try {
    const { inviteCode } = req.body;
    const userId = req.user._id;

    const household = await Household.findOne({ inviteCode });

    if (!household) {
      return res.status(404).json({ msg: "Invalid invite code" });
    }

    // prevent duplicate join
    if (household.members.includes(userId)) {
      return res.status(400).json({ msg: "Already a member" });
    }

    household.members.push(userId);
    await household.save();

    await User.findByIdAndUpdate(userId, {
      householdId: household._id
    });

    res.json({ msg: "Joined household", household });

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error joining household" });
  }
};

export const getHouseholdMembers = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user.householdId) {
      return res.status(400).json({ msg: "User not in household" });
    }

    const household = await Household.findById(user.householdId)
      .populate("members", "name email");

    res.json(household);

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error fetching members" });
  }
};

export const leaveHousehold = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId);

    if (!user.householdId) {
      return res.status(400).json({ msg: "Not in household" });
    }

    const household = await Household.findById(user.householdId);

    // remove user from members
    household.members = household.members.filter(
      (member) => member.toString() !== userId.toString()
    );

    await household.save();

    // remove household from user
    user.householdId = null;
    await user.save();

    res.json({ msg: "Left household" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error leaving household" });
  }
};