import { NextResponse } from "next/server";
import connectMongoDB from "../../../../../config/mongodb";
import Item from "../../../../../models/ItemSchema";


export async function DELETE(request: Request, { params }: { params: { id: string }}) {
  await connectMongoDB();

  const id = params.id;
  console.log("DELETE id:", id);

  try {
    const deletedItem = await Item.findByIdAndDelete(id);

    if (!deletedItem) {
      return NextResponse.json({ message: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Item deleted" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

