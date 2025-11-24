import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import connectMongoDB from "../config/mongodb";
import { authConfig } from "./auth.config";
import User from "../models/UserSchema";

const handler = NextAuth({
  ...authConfig,
  providers: [
    CredentialsProvider({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        await connectMongoDB();
        const user = await (User as any).findOne({ email: credentials.email }) as any;  // not sure why this was giving errors until i added that user as any thing
        if (!user) return null;

        const isMatch = await bcrypt.compare(credentials.password, user.password);
        if (!isMatch) return null;

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.username,
        };
      },
    }),
  ],
});

export { handler as GET, handler as POST };
