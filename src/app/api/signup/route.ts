import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import connectMongoDB from "../../../../config/mongodb";
import User from "../../../../models/UserSchema";

export const POST = async (request: Request) => {
  const { username, email, password } = await request.json();

  if (!username || !email || !password) {
    return NextResponse.json({ message: "Missing fields" }, { status: 400 });
  }

  await connectMongoDB();

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return NextResponse.json({ message: "User already exists" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    username,
    email,
    password: hashedPassword,
  });

  return NextResponse.json({ message: "User created" }, { status: 201 });
};
