import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import {
  createPostSchema,
  updatePostSchema,
  postIdParamSchema,
  postQuerySchema,
} from "./post.schema";
import { postServices } from "./post.services";

export const postRouter = new Hono()
  .post("/", zValidator("json", createPostSchema), async (c) => {
    const body = c.req.valid("json");

    const post = await postServices.create(body);

    return c.json({ data: post }, 201);
  })
  .get("/", zValidator("query", postQuerySchema), async (c) => {
    const { page = "1", limit = "10" } = c.req.valid("query");

    const posts = await postServices.getAll(Number(page), Number(limit));

    return c.json({ data: posts });
  })
  .get("/:id", zValidator("param", postIdParamSchema), async (c) => {
    const { id } = c.req.valid("param");

    const post = await postServices.getById(id);

    if (!post) {
      return c.json({ message: "Post tidak ditemukan" }, 404);
    }

    return c.json({ data: post });
  })
  .patch(
    "/:id",
    zValidator("param", postIdParamSchema),
    zValidator("json", updatePostSchema),
    async (c) => {
      const { id } = c.req.valid("param");
      const body = c.req.valid("json");

      const updated = await postServices.update(id, body);

      return c.json({ data: updated });
    },
  )
  .delete("/:id", zValidator("param", postIdParamSchema), async (c) => {
    const { id } = c.req.valid("param");

    await postServices.softDelete(id);

    return c.json({ message: "Post berhasil dihapus (soft delete)" });
  });
