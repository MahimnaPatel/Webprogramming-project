import { NextAuthOptions } from "next-auth";

export const authConfig: NextAuthOptions = {
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
  providers: [],
  pages: { signIn: "/login" },
};
