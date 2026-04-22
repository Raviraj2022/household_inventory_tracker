// jobs/expiryJob.js
import cron from "node-cron";
import Item from "../models/item.model";

cron.schedule("0 0 * * *", async () => {
  const items = await Item.find();

  for (let item of items) {
    const now = new Date();
    const diffDays = Math.ceil((item.expiryDate - now) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) item.status = "expired";
    else if (diffDays <= 3) item.status = "expiring-soon";
    else item.status = "fresh";

    await item.save();
  }

  console.log("Item statuses updated");
});