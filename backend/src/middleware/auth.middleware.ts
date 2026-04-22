// middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/auth.model";
import type {Request, Response, NextFunction } from "express";

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }
//   console.log(token);

  if (!token) return res.status(401).json({ msg: "Not authorized" });

  try {
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
   
    req.user = await User.findById(decoded.id);
    console.log(req.user);
    next();
  } catch (error) {
    res.status(401).json({ msg: "Token failed" });
  }
};