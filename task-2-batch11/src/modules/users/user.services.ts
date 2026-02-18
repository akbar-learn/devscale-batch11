import { prisma } from "../../utils/prisma";
import bcrypt from "bcrypt";
import type { CreateUserInput, UpdateUserInput } from "./user.schema";

const publicUserSelect = {
  id: true,
  username: true,
  email: true,
  posts: {
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
  },
} as const;

export const userServices = {
  async getAll() {
    return prisma.user.findMany({
      select: publicUserSelect,
    });
  },

  async register(data: CreateUserInput) {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existing) {
      throw new Error("Email sudah di register..");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    return prisma.user.create({
      data: {
        email: data.email,
        username: data.username,
        password: hashedPassword,
      },
      select: publicUserSelect,
    });
  },

  async getById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: publicUserSelect,
    });
  },

  async updateDataUser(id: string, data: UpdateUserInput) {
    return prisma.user.update({
      where: { id },
      data,
      select: publicUserSelect,
    });
  },

  async delete(id: string) {
    return prisma.user.delete({
      where: { id },
    });
  },

  async softDeletePosts(postId: string) {
    return prisma.post.update({
      where: { id: postId },
      data: {
        deletedAt: new Date(),
      },
    });
  },
};
