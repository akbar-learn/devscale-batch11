import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { userRouter } from "./modules/users/user.router";
import { postRouter } from "./modules/posts/post.router";

const app = new Hono().route("/users", userRouter).route("/posts", postRouter);

serve(
  {
    fetch: app.fetch,
    port: 8000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
