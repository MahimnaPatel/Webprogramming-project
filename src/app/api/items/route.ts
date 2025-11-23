import { NextResponse } from "next/server";
import connectMongoDB from "../../../../config/mongodb";
import Item from "../../../../models/ItemSchema";

export async function GET(req: Request) {
  await connectMongoDB();

  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (!email) {
    return NextResponse.json({ message: "Enter Email" }, { status: 400 });
  }

  const items = await Item.find({ email });
  return NextResponse.json(items, { status: 200 });
}

export async function POST(req: Request) {
  await connectMongoDB();

  const body = await req.json();
  const { email, title, company, description, status, image } = body;

  if (!email || !title || !company) {
    return NextResponse.json(
      { message: "Missing Something" },
      { status: 400 }
    );
  }

  const newItem = await Item.create({
    email,
    title,
    company,
    description,
    status,
    image,
  });

  return NextResponse.json(newItem, { status: 201 });
}
