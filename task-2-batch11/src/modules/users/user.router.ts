import { Hono } from "hono";
import { userServices } from "./user.services";
import { createUserSchema, updateUserSchema, userParams } from "./user.schema";
import { zValidator } from "@hono/zod-validator";

export const userRouter = new Hono()
  .post("/", zValidator("json", createUserSchema), async (c) => {
    try {
      const body = c.req.valid("json");
      const result = await userServices.register(body);
      return c.json(
        {
          message: "User sudah berhasil dibuat",
          data: result,
        },
        201,
      );
    } catch (error: any) {
      return c.json({ error: error.message }, 400);
    }
  })
  .get("/", async (c) => {
    const users = await userServices.getAll();
    return c.json({ message: "Users berhasil di ambil", data: users });
  })
  .get("/:id", zValidator("param", userParams), async (c) => {
    const { id } = c.req.valid("param");
    const user = await userServices.getById(id);

    if (!user) {
      return c.json({ message: "User tidak ditemukan" }, 404);
    }

    return c.json({ message: "User berhasil di ambil", data: user });
  })
  .patch(
    "/:id",
    zValidator("param", userParams),
    zValidator("json", updateUserSchema),
    async (c) => {
      try {
        const { id } = c.req.valid("param");
        const body = c.req.valid("json");

        const updated = await userServices.updateDataUser(id, body);

        return c.json({
          message: "data berhasil diubah",
          data: updated,
        });
      } catch (error: any) {
        return c.json({ error: error.message }, 400);
      }
    },
  )
  .delete("/:id", zValidator("param", userParams), async (c) => {
    try {
      const { id } = c.req.valid("param");
      await userServices.delete(id);
      return c.json({ message: "User berhasil di hapus" });
    } catch (error: any) {
      return c.json({ error: error.message }, 400);
    }
  });
