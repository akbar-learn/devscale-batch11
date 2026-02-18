import { prisma } from "../../utils/prisma";
import type { CreatePostInput, UpdatePostInput } from "./post.schema";

const publicPostSelect = {
  id: true,
  title: true,
  createdAt: true,
  user: {
    select: {
      id: true,
      username: true,
      email: true,
    },
  },
};

export const postServices = {
  async create(data: CreatePostInput) {
    return prisma.post.create({
      data,
      select: publicPostSelect,
    });
  },

  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    return prisma.post.findMany({
      where: { deletedAt: null },
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      select: publicPostSelect,
    });
  },

  async getById(id: string) {
    return prisma.post.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      select: publicPostSelect,
    });
  },

  async update(id: string, data: UpdatePostInput) {
    return prisma.post.update({
      where: { id },
      data,
      select: publicPostSelect,
    });
  },

  async softDelete(id: string) {
    return prisma.post.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  },
};
