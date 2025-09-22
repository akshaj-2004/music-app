import NextAuth, { NextAuthOptions } from "next-auth";

import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/db";

export const authOptions: NextAuthOptions = {
    
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST}