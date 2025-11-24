import { NextResponse } from "next/server";
import connectMongoDB from "../../../../../config/mongodb";
import Item from "../../../../../models/ItemSchema";

export async function PUT(req: Request) {
  await connectMongoDB();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ message: "Missing id" }, { status: 400 });
  }
  const body = await req.json();
  try {
    const updatedItem = await Item.findByIdAndUpdate(id, body, { new: true });
    if (!updatedItem) {
      return NextResponse.json({ message: "Item not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Item updated", item: updatedItem }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}