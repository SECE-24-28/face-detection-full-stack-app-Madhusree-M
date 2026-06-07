import bcrypt from "bcryptjs";
import { prisma } from "./prisma.js";
import { createToken } from "./jwt.js";

export const authResolvers = {
  Query: {
    me: async (_: any, __: any, context: any) => {
      if (!context.userId) {
        return null;
      }
      return prisma.user.findUnique({
        where: { id: context.userId }
      });
    }
  },

  Mutation: {

    signup: async (_: any, args: any) => {

      const hashedPassword =
        await bcrypt.hash(args.password, 10);

      const user =
        await prisma.user.create({
          data: {
            name: args.name,
            email: args.email,
            password: hashedPassword
          }
        });

      const token =
        createToken(user.id);

      return {
        token,
        user
      };
    },

    login: async (_: any, args: any) => {

      const user =
        await prisma.user.findUnique({
          where: {
            email: args.email
          }
        });

      if (!user)
        throw new Error("User not found");

      const valid =
        await bcrypt.compare(
          args.password,
          user.password
        );

      if (!valid)
        throw new Error("Wrong password");

      const token =
        createToken(user.id);

      return {
        token,
        user
      };
    }
  }
};