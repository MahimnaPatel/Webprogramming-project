import { NextResponse } from "next/server";
import connectMongoDB from "../../../../config/mongodb";
import Item from "../../../../models/ItemSchema";

export async function GET(req: Request) {
  await connectMongoDB();

  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (!email) {
    return NextResponse.json({ message: "Missing email" }, { status: 400 });
  }

  try {
    const items = await Item.find({ email });
    return NextResponse.json(items, { status: 200 });
  } catch (err) {
    return NextResponse.json({ message: "Error fetching items" }, { status: 500 });
  }
}
