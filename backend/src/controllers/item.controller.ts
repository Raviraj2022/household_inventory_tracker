import Item from "../models/item.model"
import User from "../models/auth.model"
import type {Request, Response} from "express"

export const createItem = async(req: Request, res: Response)=>{
    try {
        const {name, category, expiryDate, quantity} = req.body;

        const user = await User.findById(req.user._id);
        if(!user?.householdId){
            return res.status(400).json({msg: "Join a Household first"})
        }

        const item = await Item.create({
            name,
      category,
      expiryDate,
      quantity,
      addedBy: user._id,
      householdId: user.householdId
        })
        res.json({item, msg: "Item has been created..."});
    } catch (error) {
         console.log(error);
    res.status(500).json({ msg: "Error creating item" });
    }
}

export const getItems = async (req: Request, res: Response) => {
  const user = await User.findById(req.user._id);
  console.log("getItem", user) 

  const items = await Item.find({ householdId: user.householdId })
    .populate("addedBy", "name");
console.log("Item",items)
  res.json(items);
};


export const updateItem = async(req: Request, res: Response)=>{
    try {
    const item = await Item.findById(req.params.id);
    const user = await User.findById(req.user._id);

    if (!item) return res.status(404).json({ msg: "Item not found" });

    const isOwner = item.addedBy.toString() === user._id.toString();
  const isAdmin = user.role === "admin";

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ msg: "Not authorized" });
  }

  Object.assign(item, req.body);
  await item.save(); // 🔁 triggers status recalculation

  res.json(item);

    } catch (error) {
        console.log(err);
    res.status(500).json({ msg: "Error creating item" });
    }
}


export const deleteItem = async(req: Request, res: Respone)=>{
    try {
        const item = await Item.findById(req.params.id);
  const user = await User.findById(req.user._id);

  if (!item) return res.status(404).json({ msg: "Item not found" });

  const isOwner = item.addedBy.toString() === user._id.toString();
  const isAdmin = user.role === "admin";

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ msg: "Not authorized" });
    } 
    await item.deleteOne();

  res.json({ msg: "Item deleted" });
}
catch (error) {
        
    }
}
