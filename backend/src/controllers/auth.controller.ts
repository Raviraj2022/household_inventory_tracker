import bcrypt from "bcryptjs";
import User from "../models/auth.model";
import type {Request, Response} from "express"
import "../models/household.model";
// import { parseJsonSourceFileConfigFileContent } from "typescript";
import { generateToken } from "../util/generateToken";

export const registerUser = async(req: Request, res: Response)=>{
    try {
        
    
     const {name, email, password} = req.body;

     const userExists = await User.findOne({email});
     if(userExists) return res.status(400).json({msg: "User Already Exist"});

     const salt = await bcrypt.genSalt(10);
     const hashedPassword = await bcrypt.hash(password, salt);
     const user =  await User.create({
        name, 
        email,
        password: hashedPassword

     })


     res.json({msg: "User has been Created",
    _id: user._id,
    name: user.name,
    email: user.email,
  });
  } catch (error) {
       console.log("Error on Catch", error); 
    }
}

export const loginUser = async (req: Request, res: Response)=>{
    try {
        
    
    const {email, password}  = req.body;

    const user = await User.findOne({email}).populate("householdId");
    // console.log(user);
    if(user && await bcrypt.compare(password, user.password)){
        res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      household: user.householdId,
      token: generateToken(user._id), 
      msg: "User has been Signed In"
    });
    }else {
    res.status(401).json({ msg: "Invalid credentials" });
  }
  } catch (error) {
        console.log("Error on Catch :", error);
    }
}