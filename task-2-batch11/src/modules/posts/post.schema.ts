import { z } from "zod";

export const createPostSchema = z.object({
  title: z.string().min(3),
  userId: z.string().uuid(),
});

export const updatePostSchema = z.object({
  title: z.string().min(3).optional(),
});

export const postIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const postQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
export type PostQueryInput = z.infer<typeof postQuerySchema>;
