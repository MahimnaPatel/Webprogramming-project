import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  email: { type: String, required: true },   // USE EMAIL HERE
  title: { type: String, required: true },
  company: { type: String, required: true },
  description: String,
  status: { type: String, enum: ["applied", "accepted", "rejected"], default: "" },
  image: String,
});

const Item = mongoose.models.Item || mongoose.model("Item", itemSchema);

export default Item;
