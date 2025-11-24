import { NextResponse } from "next/server";
import connectMongoDB from "../../../../../config/mongodb";
import Item from "../../../../../models/ItemSchema";

export async function DELETE(req: Request) {
  await connectMongoDB();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  console.log("DELETE id:", id);

  if (!id) {
    return NextResponse.json({ message: "Missing id" }, { status: 400 });
  }
  try {
    const deletedItem = await Item.findByIdAndDelete(id);

    if (!deletedItem) {
      return NextResponse.json({ message: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Item deleted" }, { status: 200 });
  } catch (err) {
    console.error("Delete error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}